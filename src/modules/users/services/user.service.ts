import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { UpdateUserDto } from '../dto/update-user.dto';
import { PaginationDto, PaginatedResponse } from '../../../common/dto/pagination.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(userData: Partial<User>): Promise<User> {
    // بررسی تکراری بودن email
    if (userData.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: userData.email },
      });
      if (existingUser) {
        throw new ConflictException('کاربری با این ایمیل قبلاً ثبت شده است');
      }
    }

    // بررسی تکراری بودن phone
    if (userData.phone) {
      const existingUser = await this.userRepository.findOne({
        where: { phone: userData.phone },
      });
      if (existingUser) {
        throw new ConflictException('کاربری با این شماره موبایل قبلاً ثبت شده است');
      }
    }

    // Hash کردن password
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }

    const user = this.userRepository.create(userData);
    return await this.userRepository.save(user);
  }

  async findAll(paginationDto?: PaginationDto): Promise<User[] | PaginatedResponse<User>> {
    const page = paginationDto?.page || 1;
    const limit = paginationDto?.limit || 10;
    const search = paginationDto?.search;

    const queryBuilder = this.userRepository.createQueryBuilder('user')
      .orderBy('user.createdAt', 'DESC');

    // اعمال فیلتر جستجو
    if (search) {
      queryBuilder.where(
        '(user.firstName LIKE :search OR user.lastName LIKE :search OR user.email LIKE :search OR user.phone LIKE :search)',
        { search: `%${search}%` }
      );
    }

    // اگر pagination درخواست شده باشد
    if (paginationDto) {
      const skip = (page - 1) * limit;
      queryBuilder.skip(skip).take(limit);

      const [data, total] = await queryBuilder.getManyAndCount();
      const totalPages = Math.ceil(total / limit);

      return {
        data,
        meta: {
          total,
          page,
          limit,
          totalPages,
          hasNextPage: page < totalPages,
          hasPreviousPage: page > 1,
        },
      };
    }

    // اگر pagination درخواست نشده باشد، همه رکوردها را برمی‌گرداند
    return await queryBuilder.getMany();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`کاربر با شناسه ${id} یافت نشد`);
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({
      where: { email },
    });
  }

  async findByPhone(phone: string): Promise<User | null> {
    return await this.userRepository.findOne({
      where: { phone },
    });
  }

  async findByIdentifier(identifier: string): Promise<User | null> {
    // تشخیص email یا phone
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmail = emailRegex.test(identifier);

    if (isEmail) {
      return await this.findByEmail(identifier);
    } else {
      return await this.findByPhone(identifier);
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    // بررسی تکراری بودن email
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.findByEmail(updateUserDto.email);
      if (existingUser) {
        throw new ConflictException('کاربری با این ایمیل قبلاً ثبت شده است');
      }
    }

    // بررسی تکراری بودن phone
    if (updateUserDto.phone && updateUserDto.phone !== user.phone) {
      const existingUser = await this.findByPhone(updateUserDto.phone);
      if (existingUser) {
        throw new ConflictException('کاربری با این شماره موبایل قبلاً ثبت شده است');
      }
    }

    Object.assign(user, updateUserDto);
    return await this.userRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
  }

  async verifyPassword(user: User, password: string): Promise<boolean> {
    if (!user.password) {
      return false;
    }
    return await bcrypt.compare(password, user.password);
  }
}

