import {
  IsString,
  IsOptional,
  IsUrl,
  IsInt,
  Min,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAlbumCoverGalleryDto {
  @ApiProperty({ description: 'آدرس URL تصویر', example: 'https://example.com/image.jpg', maxLength: 500 })
  @IsNotEmpty({ message: 'آدرس تصویر الزامی است' })
  @IsUrl({}, { message: 'آدرس تصویر باید یک URL معتبر باشد' })
  @MaxLength(500, { message: 'آدرس تصویر نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد' })
  imageUrl: string;

  @ApiPropertyOptional({ description: 'عنوان تصویر', example: 'پشت جلد', maxLength: 255 })
  @IsOptional()
  @IsString({ message: 'عنوان تصویر باید یک رشته متنی باشد' })
  @MaxLength(255, { message: 'عنوان تصویر نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد' })
  title?: string;

  @ApiPropertyOptional({ description: 'توضیحات تصویر', example: 'تصویر پشت جلد آلبوم' })
  @IsOptional()
  @IsString({ message: 'توضیحات تصویر باید یک رشته متنی باشد' })
  description?: string;

  @ApiPropertyOptional({ description: 'ترتیب نمایش تصویر', example: 0, minimum: 0 })
  @IsOptional()
  @IsInt({ message: 'ترتیب باید یک عدد صحیح باشد' })
  @Min(0, { message: 'ترتیب نمی‌تواند منفی باشد' })
  order?: number;
}

