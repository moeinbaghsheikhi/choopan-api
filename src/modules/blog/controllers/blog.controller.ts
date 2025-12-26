import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { BlogService } from '../services/blog.service';
import { BlogPost } from '../entities/blog-post.entity';
import { Public } from '../../auth/decorators/public.decorator';
import { PaginationDto } from '../../../common/dto/pagination.dto';

@Public()
@ApiTags('blog')
@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get()
  @ApiOperation({
    summary: 'دریافت لیست پست‌های وبلاگ',
    description: 'لیست پست‌های منتشر شده وبلاگ را با امکان pagination و جستجو برمی‌گرداند',
  })
  @ApiResponse({
    status: 200,
    description: 'لیست پست‌های وبلاگ با موفقیت برگردانده شد',
    type: [BlogPost],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.blogService.findAll(paginationDto, false);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'دریافت پست با ID',
    description: 'اطلاعات یک پست را با استفاده از شناسه برمی‌گرداند',
  })
  @ApiParam({ name: 'id', description: 'شناسه یکتای پست', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'پست با موفقیت یافت شد',
    type: BlogPost,
  })
  @ApiResponse({ status: 404, description: 'پست یافت نشد' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.blogService.findOne(id);
  }

  @Get('slug/:slug')
  @ApiOperation({
    summary: 'دریافت پست با Slug',
    description: 'اطلاعات یک پست را با استفاده از نامک (slug) برمی‌گرداند و تعداد بازدید را افزایش می‌دهد',
  })
  @ApiParam({
    name: 'slug',
    description: 'نامک پست (مثال: rahnama-ye-kamel-kharid-album-mosighi)',
    type: 'string',
  })
  @ApiResponse({
    status: 200,
    description: 'پست با موفقیت یافت شد',
    type: BlogPost,
  })
  @ApiResponse({ status: 404, description: 'پست یافت نشد' })
  findBySlug(@Param('slug') slug: string) {
    return this.blogService.findBySlug(slug);
  }
}

