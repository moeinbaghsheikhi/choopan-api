import { PartialType } from '@nestjs/mapped-types';
import { CreateBlogPostDto } from './create-blog-post.dto';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateBlogPostDto extends PartialType(CreateBlogPostDto) {
  @ApiProperty({
    description: 'تعداد بازدید',
    example: 100,
    required: false,
  })
  views?: number;
}

