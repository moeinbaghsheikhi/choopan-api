import { IsString, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ description: 'ایمیل یا شماره موبایل', example: 'user@example.com یا 09123456789' })
  @IsNotEmpty({ message: 'ایمیل یا شماره موبایل الزامی است' })
  @IsString({ message: 'ایمیل یا شماره موبایل باید یک رشته متنی باشد' })
  identifier: string;

  @ApiProperty({ description: 'رمز عبور', example: 'Password123!' })
  @IsNotEmpty({ message: 'رمز عبور الزامی است' })
  @IsString({ message: 'رمز عبور باید یک رشته متنی باشد' })
  @MinLength(6, { message: 'رمز عبور باید حداقل ۶ کاراکتر باشد' })
  password: string;
}

