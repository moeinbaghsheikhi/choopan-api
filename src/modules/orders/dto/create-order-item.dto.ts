import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  Min,
} from 'class-validator';

export class CreateOrderItemDto {
  @ApiProperty({
    description: 'شناسه آلبوم',
    example: 1,
    required: false,
  })
  @IsInt({ message: 'شناسه آلبوم باید یک عدد صحیح باشد' })
  @IsOptional()
  albumId?: number;

  @ApiProperty({
    description: 'نام محصول',
    example: 'آلبوم شب ترانه',
    maxLength: 255,
  })
  @IsString({ message: 'نام محصول باید یک رشته متنی باشد' })
  @IsNotEmpty({ message: 'نام محصول الزامی است' })
  productName: string;

  @ApiProperty({
    description: 'نامک محصول',
    example: 'shab-e-taraneh',
    required: false,
    maxLength: 255,
  })
  @IsString({ message: 'نامک محصول باید یک رشته متنی باشد' })
  @IsOptional()
  productSlug?: string;

  @ApiProperty({
    description: 'تعداد',
    example: 1,
    minimum: 1,
  })
  @IsInt({ message: 'تعداد باید یک عدد صحیح باشد' })
  @IsNotEmpty({ message: 'تعداد الزامی است' })
  @Min(1, { message: 'تعداد باید حداقل 1 باشد' })
  quantity: number;

  @ApiProperty({
    description: 'قیمت واحد',
    example: 50000,
    minimum: 0,
  })
  @IsNumber({}, { message: 'قیمت واحد باید یک عدد باشد' })
  @IsNotEmpty({ message: 'قیمت واحد الزامی است' })
  @Min(0, { message: 'قیمت واحد نمی‌تواند منفی باشد' })
  unitPrice: number;
}

