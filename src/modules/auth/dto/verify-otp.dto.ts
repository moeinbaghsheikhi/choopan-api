import { IsString, IsNotEmpty, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VerifyOTPDto {
  @ApiProperty({ description: 'ایمیل یا شماره موبایل', example: 'user@example.com یا 09123456789' })
  @IsNotEmpty({ message: 'ایمیل یا شماره موبایل الزامی است' })
  @IsString({ message: 'ایمیل یا شماره موبایل باید یک رشته متنی باشد' })
  identifier: string;

  @ApiProperty({ description: 'کد OTP', example: '123456', minLength: 4, maxLength: 10 })
  @IsNotEmpty({ message: 'کد OTP الزامی است' })
  @IsString({ message: 'کد OTP باید یک رشته متنی باشد' })
  @Length(4, 10, { message: 'کد OTP باید بین ۴ تا ۱۰ کاراکتر باشد' })
  code: string;
}

