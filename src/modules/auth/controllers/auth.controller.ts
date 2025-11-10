import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import { AuthService } from '../services/auth.service';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import { SendOTPDto } from '../dto/send-otp.dto';
import { VerifyOTPDto } from '../dto/verify-otp.dto';
import { AuthResponse } from '../services/auth.service';
import { Public } from '../decorators/public.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'ثبت نام کاربر جدید', description: 'یک کاربر جدید در سیستم ثبت می‌کند' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({ status: 201, description: 'کاربر با موفقیت ثبت شد', type: Object })
  @ApiResponse({ status: 400, description: 'داده‌های ارسالی نامعتبر است' })
  @ApiResponse({ status: 409, description: 'کاربری با این ایمیل یا شماره موبایل قبلاً ثبت شده است' })
  async register(@Body() registerDto: RegisterDto): Promise<AuthResponse> {
    return this.authService.register(registerDto);
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'ورود با ایمیل یا شماره موبایل', description: 'ورود به سیستم با استفاده از ایمیل یا شماره موبایل و رمز عبور' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 200, description: 'ورود با موفقیت انجام شد', type: Object })
  @ApiResponse({ status: 401, description: 'ایمیل یا شماره موبایل یا رمز عبور اشتباه است' })
  async login(@Body() loginDto: LoginDto): Promise<AuthResponse> {
    return this.authService.login(loginDto);
  }

  @Public()
  @Post('send-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'ارسال کد OTP', description: 'ارسال کد تایید به ایمیل یا شماره موبایل' })
  @ApiBody({ type: SendOTPDto })
  @ApiResponse({ status: 200, description: 'کد OTP با موفقیت ارسال شد' })
  async sendOTP(@Body() sendOTPDto: SendOTPDto) {
    return this.authService.sendOTP(sendOTPDto);
  }

  @Public()
  @Post('login-with-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'ورود با کد OTP', description: 'ورود به سیستم با استفاده از کد OTP' })
  @ApiBody({ type: VerifyOTPDto })
  @ApiResponse({ status: 200, description: 'ورود با موفقیت انجام شد', type: Object })
  @ApiResponse({ status: 401, description: 'کد OTP نامعتبر است' })
  async loginWithOTP(@Body() verifyOTPDto: VerifyOTPDto): Promise<AuthResponse> {
    return this.authService.loginWithOTP(verifyOTPDto);
  }
}

