import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderDto } from './create-order.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateOrderDto extends PartialType(CreateOrderDto) {
  @ApiProperty({
    description: 'شماره پیگیری',
    example: 'TR123456789',
    required: false,
    maxLength: 100,
  })
  @IsString({ message: 'شماره پیگیری باید یک رشته متنی باشد' })
  @IsOptional()
  @MaxLength(100, { message: 'شماره پیگیری نمی‌تواند بیشتر از 100 کاراکتر باشد' })
  trackingNumber?: string;
}

