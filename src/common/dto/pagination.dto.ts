import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, IsInt, Min, Max } from 'class-validator';

export class PaginationDto {
  @ApiProperty({
    description: 'شماره صفحه',
    example: 1,
    required: false,
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'شماره صفحه باید یک عدد صحیح باشد' })
  @Min(1, { message: 'شماره صفحه باید حداقل 1 باشد' })
  page?: number = 1;

  @ApiProperty({
    description: 'تعداد آیتم در هر صفحه',
    example: 10,
    required: false,
    default: 10,
    minimum: 1,
    maximum: 100,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'تعداد آیتم باید یک عدد صحیح باشد' })
  @Min(1, { message: 'تعداد آیتم باید حداقل 1 باشد' })
  @Max(100, { message: 'تعداد آیتم نمی‌تواند بیشتر از 100 باشد' })
  limit?: number = 10;

  @ApiProperty({
    description: 'جستجو',
    example: 'ابی',
    required: false,
  })
  @IsOptional()
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

