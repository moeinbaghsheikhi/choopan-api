import {
  IsString,
  IsOptional,
  IsEmail,
  MaxLength,
  Matches,
  IsBoolean,
  IsEnum,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole } from '../entities/user.entity';

export class UpdateUserDto {
  @ApiPropertyOptional({ description: 'ایمیل کاربر', example: 'user@example.com' })
  @IsOptional()
  @IsEmail({}, { message: 'ایمیل باید یک آدرس ایمیل معتبر باشد' })
  email?: string;

  @ApiPropertyOptional({ description: 'شماره موبایل', example: '09123456789' })
  @IsOptional()
  @Matches(/^09\d{9}$/, { message: 'شماره موبایل باید با 09 شروع شود و 11 رقم باشد' })
  phone?: string;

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

  @ApiPropertyOptional({ description: 'نقش کاربر', enum: UserRole })
  @IsOptional()
  @IsEnum(UserRole, { message: 'نقش کاربر نامعتبر است' })
  role?: UserRole;

  @ApiPropertyOptional({ description: 'وضعیت فعال بودن', example: true })
  @IsOptional()
  @IsBoolean({ message: 'وضعیت فعال بودن باید true یا false باشد' })
  isActive?: boolean;
}

