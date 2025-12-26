import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { CreateOrderDto } from '../dto/create-order.dto';
import { UpdateOrderDto } from '../dto/update-order.dto';
import { PaginationDto, PaginatedResponse } from '../../../common/dto/pagination.dto';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order | null> {
    // بررسی وجود کاربر
    const user = await this.userRepository.findOne({
      where: { id: createOrderDto.userId },
    });

    if (!user) {
      throw new NotFoundException('کاربر یافت نشد');
    }

    // بررسی اینکه حداقل یک آیتم وجود داشته باشد
    if (!createOrderDto.items || createOrderDto.items.length === 0) {
      throw new BadRequestException('حداقل یک آیتم سفارش الزامی است');
    }

    // محاسبه مجموع قیمت
    const totalAmount = createOrderDto.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );

    // ایجاد سفارش
    const order = this.orderRepository.create({
      userId: createOrderDto.userId,
      totalAmount,
      status: createOrderDto.status || OrderStatus.PENDING,
      shippingAddress: createOrderDto.shippingAddress,
      shippingCity: createOrderDto.shippingCity,
      shippingPostalCode: createOrderDto.shippingPostalCode,
      shippingPhone: createOrderDto.shippingPhone,
      notes: createOrderDto.notes,
    });

    const savedOrder = await this.orderRepository.save(order);

    // ایجاد آیتم‌های سفارش
    const orderItems = createOrderDto.items.map((item) =>
      this.orderItemRepository.create({
        orderId: savedOrder.id,
        albumId: item.albumId,
        productName: item.productName,
        productSlug: item.productSlug,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.unitPrice * item.quantity,
      }),
    );

    await this.orderItemRepository.save(orderItems);

    // بارگذاری مجدد سفارش با آیتم‌ها
    return await this.orderRepository.findOne({
      where: { id: savedOrder.id },
      relations: ['items', 'user'],
    });
  }

  async findAll(
    paginationDto?: PaginationDto,
    userId?: number,
  ): Promise<Order[] | PaginatedResponse<Order>> {
    const page = paginationDto?.page || 1;
    const limit = paginationDto?.limit || 10;
    const search = paginationDto?.search;

    const queryBuilder = this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.items', 'items')
      .leftJoinAndSelect('order.user', 'user')
      .orderBy('order.createdAt', 'DESC');

    // فیلتر بر اساس کاربر
    if (userId) {
      queryBuilder.where('order.userId = :userId', { userId });
    }

    // اعمال فیلتر جستجو
    if (search) {
      if (userId) {
        queryBuilder.andWhere(
          '(order.trackingNumber LIKE :search OR order.status LIKE :search OR order.shippingCity LIKE :search)',
          { search: `%${search}%` },
        );
      } else {
        queryBuilder.where(
          '(order.trackingNumber LIKE :search OR order.status LIKE :search OR order.shippingCity LIKE :search OR user.firstName LIKE :search OR user.lastName LIKE :search)',
          { search: `%${search}%` },
        );
      }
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

  async findOne(id: number, userId?: number): Promise<Order> {
    const where: any = { id };
    if (userId) {
      where.userId = userId;
    }

    const order = await this.orderRepository.findOne({
      where,
      relations: ['items', 'user'],
    });

    if (!order) {
      throw new NotFoundException(`سفارش با شناسه ${id} یافت نشد`);
    }

    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.findOne(id);

    // بررسی تغییر userId
    if (updateOrderDto.userId && updateOrderDto.userId !== order.userId) {
      const user = await this.userRepository.findOne({
        where: { id: updateOrderDto.userId },
      });

      if (!user) {
        throw new NotFoundException('کاربر یافت نشد');
      }
    }

    Object.assign(order, updateOrderDto);
    return await this.orderRepository.save(order);
  }

  async remove(id: number): Promise<void> {
    const order = await this.findOne(id);
    await this.orderRepository.remove(order);
  }
}

