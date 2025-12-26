import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { BlogService } from '../services/blog.service';
import { CreateBlogPostDto } from '../dto/create-blog-post.dto';
import { UpdateBlogPostDto } from '../dto/update-blog-post.dto';
import { BlogPost } from '../entities/blog-post.entity';
import { PaginationDto } from '../../../common/dto/pagination.dto';

@ApiTags('admin-blog')
@ApiBearerAuth('JWT-auth')
@Controller('admin/blog')
export class AdminBlogController {
  constructor(private readonly blogService: BlogService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'ایجاد پست جدید',
    description: 'یک پست جدید در وبلاگ ثبت می‌کند',
  })
  @ApiBody({ type: CreateBlogPostDto })
  @ApiResponse({
    status: 201,
    description: 'پست با موفقیت ایجاد شد',
    type: BlogPost,
  })
  @ApiResponse({ status: 400, description: 'داده‌های ارسالی نامعتبر است' })
  @ApiResponse({ status: 404, description: 'نویسنده یافت نشد' })
  @ApiResponse({ status: 409, description: 'پست با این نامک قبلاً ثبت شده است' })
  create(@Body() createBlogPostDto: CreateBlogPostDto) {
    return this.blogService.create(createBlogPostDto);
  }

  @Get()
  @ApiOperation({
    summary: 'لیست پست‌های وبلاگ (ادمین)',
    description: 'لیست همه پست‌های وبلاگ (شامل پیش‌نویس‌ها) را با امکان pagination و جستجو برمی‌گرداند',
  })
  @ApiResponse({
    status: 200,
    description: 'لیست پست‌های وبلاگ با موفقیت برگردانده شد',
    type: [BlogPost],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.blogService.findAll(paginationDto, true);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'دریافت پست با ID (ادمین)',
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

  @Patch(':id')
  @ApiOperation({
    summary: 'به‌روزرسانی پست',
    description: 'اطلاعات یک پست را به‌روزرسانی می‌کند',
  })
  @ApiParam({ name: 'id', description: 'شناسه یکتای پست', type: 'number' })
  @ApiBody({ type: UpdateBlogPostDto })
  @ApiResponse({
    status: 200,
    description: 'پست با موفقیت به‌روزرسانی شد',
    type: BlogPost,
  })
  @ApiResponse({ status: 404, description: 'پست یافت نشد' })
  @ApiResponse({ status: 409, description: 'نامک جدید قبلاً استفاده شده است' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBlogPostDto: UpdateBlogPostDto,
  ) {
    return this.blogService.update(id, updateBlogPostDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'حذف پست',
    description: 'یک پست را از وبلاگ حذف می‌کند',
  })
  @ApiParam({ name: 'id', description: 'شناسه یکتای پست', type: 'number' })
  @ApiResponse({ status: 204, description: 'پست با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'پست یافت نشد' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.blogService.remove(id);
  }
}

