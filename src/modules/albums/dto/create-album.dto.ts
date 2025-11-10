import {
  IsString,
  IsOptional,
  IsArray,
  IsUrl,
  MaxLength,
  IsNotEmpty,
  Matches,
  IsUUID,
  IsDateString,
  IsNumber,
  Min,
  IsInt,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAlbumDto {
  @ApiProperty({ description: 'شناسه هنرمند', example: 'uuid-here' })
  @IsNotEmpty({ message: 'شناسه هنرمند الزامی است' })
  @IsUUID('4', { message: 'شناسه هنرمند باید یک UUID معتبر باشد' })
  artistId: string;

  @ApiPropertyOptional({ description: 'آدرس URL تصویر کاور اصلی', example: 'https://example.com/cover.jpg', maxLength: 500 })
  @IsOptional()
  @IsUrl({}, { message: 'آدرس تصویر کاور باید یک URL معتبر باشد' })
  @MaxLength(500, { message: 'آدرس تصویر کاور نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد' })
  coverMain?: string;

  @ApiProperty({ description: 'عنوان آلبوم', example: 'شب ترانه', maxLength: 255 })
  @IsNotEmpty({ message: 'عنوان آلبوم الزامی است' })
  @IsString({ message: 'عنوان آلبوم باید یک رشته متنی باشد' })
  @MaxLength(255, { message: 'عنوان آلبوم نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد' })
  title: string;

  @ApiPropertyOptional({ description: 'لیست آهنگ‌سازان', example: ['احمد شاملو'], type: [String] })
  @IsOptional()
  @IsArray({ message: 'آهنگ‌سازان باید به صورت آرایه ارسال شوند' })
  @IsString({ each: true, message: 'هر آهنگ‌ساز باید یک رشته متنی باشد' })
  composers?: string[];

  @ApiPropertyOptional({ description: 'لیست ترانه‌سرایان', example: ['احمد شاملو'], type: [String] })
  @IsOptional()
  @IsArray({ message: 'ترانه‌سرایان باید به صورت آرایه ارسال شوند' })
  @IsString({ each: true, message: 'هر ترانه‌سرا باید یک رشته متنی باشد' })
  lyricists?: string[];

  @ApiPropertyOptional({ description: 'لیست تنظیم‌کنندگان', example: ['فرهاد فخرالدینی'], type: [String] })
  @IsOptional()
  @IsArray({ message: 'تنظیم‌کنندگان باید به صورت آرایه ارسال شوند' })
  @IsString({ each: true, message: 'هر تنظیم‌کننده باید یک رشته متنی باشد' })
  arrangers?: string[];

  @ApiPropertyOptional({ description: 'تاریخ انتشار آلبوم', example: '2024-01-15' })
  @IsOptional()
  @IsDateString({}, { message: 'تاریخ انتشار باید یک تاریخ معتبر باشد' })
  releaseDate?: string;

  @ApiPropertyOptional({ description: 'ناشر آلبوم', example: 'ماهور', maxLength: 255 })
  @IsOptional()
  @IsString({ message: 'ناشر باید یک رشته متنی باشد' })
  @MaxLength(255, { message: 'نام ناشر نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد' })
  publisher?: string;

  @ApiPropertyOptional({ description: 'لیست زبان‌های آلبوم', example: ['فارسی', 'انگلیسی'], type: [String] })
  @IsOptional()
  @IsArray({ message: 'زبان‌ها باید به صورت آرایه ارسال شوند' })
  @IsString({ each: true, message: 'هر زبان باید یک رشته متنی باشد' })
  language?: string[];

  @ApiPropertyOptional({ description: 'فرمت انتشار', example: 'CD', maxLength: 50 })
  @IsOptional()
  @IsString({ message: 'فرمت باید یک رشته متنی باشد' })
  @MaxLength(50, { message: 'فرمت نمی‌تواند بیشتر از ۵۰ کاراکتر باشد' })
  format?: string;

  @ApiPropertyOptional({ description: 'توضیحات آلبوم', example: 'آلبوم معروف ابی' })
  @IsOptional()
  @IsString({ message: 'توضیحات باید یک رشته متنی باشد' })
  description?: string;

  @ApiProperty({ description: 'نامک (slug) آلبوم', example: 'shab-e-taraneh', maxLength: 255 })
  @IsNotEmpty({ message: 'نامک (slug) الزامی است' })
  @IsString({ message: 'نامک باید یک رشته متنی باشد' })
  @MaxLength(255, { message: 'نامک نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد' })
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'نامک باید فقط شامل حروف کوچک انگلیسی، اعداد و خط تیره باشد',
  })
  albumSlug: string;

  @ApiPropertyOptional({ description: 'قیمت آلبوم', example: 50000, minimum: 0 })
  @IsOptional()
  @IsNumber({}, { message: 'قیمت باید یک عدد باشد' })
  @Min(0, { message: 'قیمت نمی‌تواند منفی باشد' })
  price?: number;

  @ApiPropertyOptional({ description: 'آدرس URL فایل آلبوم', example: 'https://example.com/album.zip', maxLength: 500 })
  @IsOptional()
  @IsUrl({}, { message: 'آدرس فایل باید یک URL معتبر باشد' })
  @MaxLength(500, { message: 'آدرس فایل نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد' })
  fileUrl?: string;

  @ApiPropertyOptional({ description: 'حجم فایل به بایت', example: 1048576, minimum: 0 })
  @IsOptional()
  @IsInt({ message: 'حجم فایل باید یک عدد صحیح باشد' })
  @Min(0, { message: 'حجم فایل نمی‌تواند منفی باشد' })
  fileSize?: number;
}

