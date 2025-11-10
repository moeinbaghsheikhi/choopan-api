import { IsString, IsNotEmpty, IsEmail, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SendOTPDto {
  @ApiProperty({ description: 'ایمیل یا شماره موبایل', example: 'user@example.com یا 09123456789' })
  @IsNotEmpty({ message: 'ایمیل یا شماره موبایل الزامی است' })
  @IsString({ message: 'ایمیل یا شماره موبایل باید یک رشته متنی باشد' })
  identifier: string;
}

