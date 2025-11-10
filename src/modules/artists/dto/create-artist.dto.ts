import {
  IsString,
  IsOptional,
  IsArray,
  IsUrl,
  MaxLength,
  IsNotEmpty,
  Matches,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateArtistDto {
  @ApiProperty({ description: 'نام هنرمند یا گروه', example: 'ابی', maxLength: 255 })
  @IsNotEmpty({ message: 'نام هنرمند الزامی است' })
  @IsString({ message: 'نام هنرمند باید یک رشته متنی باشد' })
  @MaxLength(255, { message: 'نام هنرمند نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد' })
  name: string;

  @ApiPropertyOptional({ description: 'بیوگرافی هنرمند', example: 'ابی خواننده پاپ ایرانی' })
  @IsOptional()
  @IsString({ message: 'بیوگرافی باید یک رشته متنی باشد' })
  bio?: string;

  @ApiPropertyOptional({ description: 'آدرس URL تصویر هنرمند', example: 'https://example.com/photo.jpg', maxLength: 500 })
  @IsOptional()
  @IsUrl({}, { message: 'آدرس تصویر باید یک URL معتبر باشد' })
  @MaxLength(500, { message: 'آدرس تصویر نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد' })
  photoUrl?: string;

  @ApiPropertyOptional({ description: 'لیست سبک‌های موسیقی', example: ['پاپ', 'راک'], type: [String] })
  @IsOptional()
  @IsArray({ message: 'سبک‌های موسیقی باید به صورت آرایه ارسال شوند' })
  @IsString({ each: true, message: 'هر سبک موسیقی باید یک رشته متنی باشد' })
  genres?: string[];

  @ApiPropertyOptional({ description: 'کشور هنرمند', example: 'ایران', maxLength: 100 })
  @IsOptional()
  @IsString({ message: 'کشور باید یک رشته متنی باشد' })
  @MaxLength(100, { message: 'نام کشور نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد' })
  country?: string;

  @ApiProperty({ description: 'نامک (slug) برای URL', example: 'ebi', maxLength: 255 })
  @IsNotEmpty({ message: 'نامک (slug) الزامی است' })
  @IsString({ message: 'نامک باید یک رشته متنی باشد' })
  @MaxLength(255, { message: 'نامک نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد' })
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'نامک باید فقط شامل حروف کوچک انگلیسی، اعداد و خط تیره باشد (مثال: ebi, googoosh-2024)',
  })
  slug: string;
}

