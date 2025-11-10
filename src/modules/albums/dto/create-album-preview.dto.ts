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

export class CreateAlbumPreviewDto {
  @ApiProperty({ description: 'عنوان ترک', example: 'ترک ۱', maxLength: 255 })
  @IsNotEmpty({ message: 'عنوان ترک الزامی است' })
  @IsString({ message: 'عنوان ترک باید یک رشته متنی باشد' })
  @MaxLength(255, { message: 'عنوان ترک نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد' })
  title: string;

  @ApiProperty({ description: 'آدرس URL فایل ترک', example: 'https://example.com/track1.mp3', maxLength: 500 })
  @IsNotEmpty({ message: 'آدرس فایل ترک الزامی است' })
  @IsUrl({}, { message: 'آدرس فایل ترک باید یک URL معتبر باشد' })
  @MaxLength(500, { message: 'آدرس فایل ترک نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد' })
  trackUrl: string;

  @ApiPropertyOptional({ description: 'ترتیب نمایش ترک', example: 0, minimum: 0 })
  @IsOptional()
  @IsInt({ message: 'ترتیب باید یک عدد صحیح باشد' })
  @Min(0, { message: 'ترتیب نمی‌تواند منفی باشد' })
  order?: number;
}

