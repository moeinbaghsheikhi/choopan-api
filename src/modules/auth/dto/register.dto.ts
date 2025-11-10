import {
  IsString,
  IsOptional,
  IsEmail,
  IsNotEmpty,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterDto {
  @ApiPropertyOptional({ description: 'ایمیل کاربر', example: 'user@example.com' })
  @IsOptional()
  @IsEmail({}, { message: 'ایمیل باید یک آدرس ایمیل معتبر باشد' })
  email?: string;

  @ApiPropertyOptional({ description: 'شماره موبایل', example: '09123456789' })
  @IsOptional()
  @Matches(/^09\d{9}$/, { message: 'شماره موبایل باید با 09 شروع شود و 11 رقم باشد' })
  phone?: string;

  @ApiProperty({ description: 'رمز عبور', example: 'Password123!', minLength: 6 })
  @IsNotEmpty({ message: 'رمز عبور الزامی است' })
  @IsString({ message: 'رمز عبور باید یک رشته متنی باشد' })
  @MinLength(6, { message: 'رمز عبور باید حداقل ۶ کاراکتر باشد' })
  password: string;

  @ApiPropertyOptional({ description: 'نام', example: 'علی', maxLength: 100 })
  @IsOptional()
  @IsString({ message: 'نام باید یک رشته متنی باشد' })
  @MaxLength(100, { message: 'نام نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد' })
  firstName?: string;

  @ApiPropertyOptional({ description: 'نام خانوادگی', example: 'احمدی', maxLength: 100 })
  @IsOptional()
  @IsString({ message: 'نام خانوادگی باید یک رشته متنی باشد' })
  @MaxLength(100, { message: 'نام خانوادگی نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد' })
  lastName?: string;
}

