import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../../users/services/user.service';
import { OTPService } from './otp.service';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import { SendOTPDto } from '../dto/send-otp.dto';
import { VerifyOTPDto } from '../dto/verify-otp.dto';
import { User } from '../../users/entities/user.entity';

export interface JwtPayload {
  sub: number;
  email?: string;
  phone?: string;
  role: string;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: number;
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    role: string;
  };
}

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly otpService: OTPService,
    private readonly jwtService: JwtService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponse> {
    // بررسی اینکه حداقل email یا phone وجود داشته باشد
    if (!registerDto.email && !registerDto.phone) {
      throw new BadRequestException('حداقل یکی از ایمیل یا شماره موبایل الزامی است');
    }

    const user = await this.userService.create({
      email: registerDto.email,
      phone: registerDto.phone,
      password: registerDto.password,
      firstName: registerDto.firstName,
      lastName: registerDto.lastName,
      emailVerified: !!registerDto.email,
      phoneVerified: !!registerDto.phone,
    });

    return this.generateAuthResponse(user);
  }

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const user = await this.userService.findByIdentifier(loginDto.identifier);

    if (!user) {
      throw new UnauthorizedException('ایمیل یا شماره موبایل یا رمز عبور اشتباه است');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('حساب کاربری شما غیرفعال است');
    }

    const isPasswordValid = await this.userService.verifyPassword(
      user,
      loginDto.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('ایمیل یا شماره موبایل یا رمز عبور اشتباه است');
    }

    return this.generateAuthResponse(user);
  }

  async sendOTP(sendOTPDto: SendOTPDto): Promise<{ message: string }> {
    const type = this.otpService.detectOTPType(sendOTPDto.identifier);
    await this.otpService.createOTP(sendOTPDto.identifier);

    return {
      message: type === 'email'
        ? 'کد تایید به ایمیل شما ارسال شد'
        : 'کد تایید به شماره موبایل شما ارسال شد',
    };
  }

  async loginWithOTP(verifyOTPDto: VerifyOTPDto): Promise<AuthResponse> {
    const isValid = await this.otpService.verifyOTP(
      verifyOTPDto.identifier,
      verifyOTPDto.code,
    );

    if (!isValid) {
      throw new UnauthorizedException('کد OTP نامعتبر است');
    }

    // پیدا کردن یا ایجاد کاربر
    let user = await this.userService.findByIdentifier(verifyOTPDto.identifier);

    if (!user) {
      // اگر کاربر وجود نداشت، ایجاد می‌کنیم
      const type = this.otpService.detectOTPType(verifyOTPDto.identifier);
      user = await this.userService.create({
        [type === 'email' ? 'email' : 'phone']: verifyOTPDto.identifier,
        [type === 'email' ? 'emailVerified' : 'phoneVerified']: true,
      });
    } else {
      // اگر کاربر وجود داشت، verified را true می‌کنیم
      const type = this.otpService.detectOTPType(verifyOTPDto.identifier);
      if (type === 'email') {
        user.emailVerified = true;
      } else {
        user.phoneVerified = true;
      }
      await this.userRepository.save(user);
    }

    if (!user.isActive) {
      throw new UnauthorizedException('حساب کاربری شما غیرفعال است');
    }

    return this.generateAuthResponse(user);
  }

  private generateAuthResponse(user: User): AuthResponse {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    };
  }

  async validateUser(payload: JwtPayload): Promise<User> {
    const user = await this.userService.findOne(payload.sub);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('کاربر یافت نشد یا غیرفعال است');
    }
    return user;
  }
}

