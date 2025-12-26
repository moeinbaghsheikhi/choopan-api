import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsArray,
  IsDateString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { BlogPostStatus } from '../entities/blog-post.entity';

export class CreateBlogPostDto {
  @ApiProperty({
    description: 'عنوان پست',
    example: 'راهنمای کامل خرید آلبوم موسیقی',
    maxLength: 255,
  })
  @IsString({ message: 'عنوان باید یک رشته متنی باشد' })
  @IsNotEmpty({ message: 'عنوان الزامی است' })
  @MaxLength(255, { message: 'عنوان نمی‌تواند بیشتر از 255 کاراکتر باشد' })
  title: string;

  @ApiProperty({
    description: 'نامک (Slug) پست - آدرس سئویی',
    example: 'rahnama-ye-kamel-kharid-album-mosighi',
    maxLength: 255,
  })
  @IsString({ message: 'نامک باید یک رشته متنی باشد' })
  @IsNotEmpty({ message: 'نامک الزامی است' })
  @MaxLength(255, { message: 'نامک نمی‌تواند بیشتر از 255 کاراکتر باشد' })
  slug: string;

  @ApiProperty({
    description: 'محتوای کامل پست',
    example: '<p>این محتوای کامل پست وبلاگ است...</p>',
  })
  @IsString({ message: 'محتوا باید یک رشته متنی باشد' })
  @IsNotEmpty({ message: 'محتوا الزامی است' })
  content: string;

  @ApiProperty({
    description: 'خلاصه پست',
    example: 'در این پست راهنمای کامل خرید آلبوم موسیقی را بررسی می‌کنیم...',
    required: false,
  })
  @IsString({ message: 'خلاصه باید یک رشته متنی باشد' })
  @IsOptional()
  excerpt?: string;

  @ApiProperty({
    description: 'تصویر شاخص پست',
    example: 'https://example.com/images/featured.jpg',
    required: false,
    maxLength: 500,
  })
  @IsString({ message: 'آدرس تصویر باید یک رشته متنی باشد' })
  @IsOptional()
  @MaxLength(500, { message: 'آدرس تصویر نمی‌تواند بیشتر از 500 کاراکتر باشد' })
  featuredImage?: string;

  @ApiProperty({
    description: 'شناسه نویسنده',
    example: 1,
  })
  @IsNotEmpty({ message: 'شناسه نویسنده الزامی است' })
  authorId: number;

  @ApiProperty({
    description: 'وضعیت پست',
    enum: BlogPostStatus,
    example: BlogPostStatus.PUBLISHED,
    default: BlogPostStatus.DRAFT,
  })
  @IsEnum(BlogPostStatus, { message: 'وضعیت پست نامعتبر است' })
  @IsOptional()
  status?: BlogPostStatus;

  @ApiProperty({
    description: 'تاریخ انتشار',
    example: '2024-01-15T10:00:00Z',
    required: false,
  })
  @IsDateString({}, { message: 'تاریخ انتشار باید یک تاریخ معتبر باشد' })
  @IsOptional()
  publishedAt?: string;

  @ApiProperty({
    description: 'تگ‌های پست',
    example: ['موسیقی', 'خرید', 'راهنما'],
    type: [String],
    required: false,
  })
  @IsArray({ message: 'تگ‌ها باید یک آرایه باشند' })
  @IsString({ each: true, message: 'هر تگ باید یک رشته متنی باشد' })
  @IsOptional()
  tags?: string[];
}

