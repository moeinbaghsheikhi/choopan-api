import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  ValidateNested,
  IsEnum,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateOrderItemDto } from './create-order-item.dto';
import { OrderStatus } from '../entities/order.entity';

export class CreateOrderDto {
  @ApiProperty({
    description: 'شناسه کاربر',
    example: 1,
  })
  @IsInt({ message: 'شناسه کاربر باید یک عدد صحیح باشد' })
  @IsNotEmpty({ message: 'شناسه کاربر الزامی است' })
  userId: number;

  @ApiProperty({
    description: 'آیتم‌های سفارش',
    type: [CreateOrderItemDto],
  })
  @IsArray({ message: 'آیتم‌های سفارش باید یک آرایه باشند' })
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  @IsNotEmpty({ message: 'حداقل یک آیتم سفارش الزامی است' })
  items: CreateOrderItemDto[];

  @ApiProperty({
    description: 'آدرس ارسال',
    example: 'تهران، خیابان ولیعصر، پلاک 123',
    required: false,
  })
  @IsString({ message: 'آدرس ارسال باید یک رشته متنی باشد' })
  @IsOptional()
  shippingAddress?: string;

  @ApiProperty({
    description: 'شهر ارسال',
    example: 'تهران',
    required: false,
    maxLength: 100,
  })
  @IsString({ message: 'شهر ارسال باید یک رشته متنی باشد' })
  @IsOptional()
  @MaxLength(100, { message: 'شهر ارسال نمی‌تواند بیشتر از 100 کاراکتر باشد' })
  shippingCity?: string;

  @ApiProperty({
    description: 'کد پستی',
    example: '1234567890',
    required: false,
    maxLength: 20,
  })
  @IsString({ message: 'کد پستی باید یک رشته متنی باشد' })
  @IsOptional()
  @MaxLength(20, { message: 'کد پستی نمی‌تواند بیشتر از 20 کاراکتر باشد' })
  shippingPostalCode?: string;

  @ApiProperty({
    description: 'شماره تماس برای ارسال',
    example: '09123456789',
    required: false,
    maxLength: 20,
  })
  @IsString({ message: 'شماره تماس باید یک رشته متنی باشد' })
  @IsOptional()
  @MaxLength(20, { message: 'شماره تماس نمی‌تواند بیشتر از 20 کاراکتر باشد' })
  shippingPhone?: string;

  @ApiProperty({
    description: 'وضعیت سفارش',
    enum: OrderStatus,
    example: OrderStatus.PENDING,
    default: OrderStatus.PENDING,
  })
  @IsEnum(OrderStatus, { message: 'وضعیت سفارش نامعتبر است' })
  @IsOptional()
  status?: OrderStatus;

  @ApiProperty({
    description: 'یادداشت‌ها',
    example: 'لطفاً در ساعت 10 صبح تحویل داده شود',
    required: false,
  })
  @IsString({ message: 'یادداشت‌ها باید یک رشته متنی باشد' })
  @IsOptional()
  notes?: string;
}

