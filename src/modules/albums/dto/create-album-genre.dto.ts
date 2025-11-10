import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAlbumGenreDto {
  @ApiProperty({ description: 'نام سبک موسیقی', example: 'پاپ', maxLength: 100 })
  @IsNotEmpty({ message: 'نام سبک موسیقی الزامی است' })
  @IsString({ message: 'نام سبک موسیقی باید یک رشته متنی باشد' })
  @MaxLength(100, { message: 'نام سبک موسیقی نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد' })
  name: string;
}

