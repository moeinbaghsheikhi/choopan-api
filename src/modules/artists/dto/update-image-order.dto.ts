import { IsInt, IsNotEmpty, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateImageOrderDto {
  @ApiProperty({ description: 'ترتیب جدید تصویر', example: 1, minimum: 0 })
  @IsNotEmpty({ message: 'ترتیب تصویر الزامی است' })
  @IsInt({ message: 'ترتیب باید یک عدد صحیح باشد' })
  @Min(0, { message: 'ترتیب نمی‌تواند منفی باشد' })
  order: number;
}

