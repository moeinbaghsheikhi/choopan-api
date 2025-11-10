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
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { ArtistService } from '../services/artist.service';
import { CreateArtistDto } from '../dto/create-artist.dto';
import { UpdateArtistDto } from '../dto/update-artist.dto';
import { CreateArtistImageDto } from '../dto/create-artist-image.dto';
import { UpdateImageOrderDto } from '../dto/update-image-order.dto';
import { Artist } from '../entities/artist.entity';
import { ArtistImage } from '../entities/artist-image.entity';

@ApiTags('admin-artists')
@ApiBearerAuth('JWT-auth')
@Controller('admin/artists')
export class AdminArtistController {
  constructor(private readonly artistService: ArtistService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'ایجاد هنرمند جدید', description: 'یک هنرمند جدید در سیستم ثبت می‌کند' })
  @ApiBody({ type: CreateArtistDto })
  @ApiResponse({ status: 201, description: 'هنرمند با موفقیت ایجاد شد', type: Artist })
  @ApiResponse({ status: 400, description: 'داده‌های ارسالی نامعتبر است' })
  @ApiResponse({ status: 409, description: 'هنرمند با این نامک قبلاً ثبت شده است' })
  create(@Body() createArtistDto: CreateArtistDto) {
    return this.artistService.create(createArtistDto);
  }

  @Get()
  @ApiOperation({ summary: 'لیست هنرمندان (ادمین)', description: 'لیست همه هنرمندان را با امکان pagination و جستجو برمی‌گرداند' })
  @ApiQuery({ name: 'page', required: false, description: 'شماره صفحه', example: '1' })
  @ApiQuery({ name: 'limit', required: false, description: 'تعداد آیتم در هر صفحه', example: '10' })
  @ApiQuery({ name: 'search', required: false, description: 'جستجو در نام هنرمند', example: 'ابی' })
  @ApiResponse({ status: 200, description: 'لیست هنرمندان با موفقیت برگردانده شد', type: [Artist] })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
  ) {
    // TODO: Add pagination and search functionality
    return this.artistService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'دریافت هنرمند با ID (ادمین)', description: 'اطلاعات یک هنرمند را با استفاده از شناسه برمی‌گرداند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای هنرمند (UUID)', type: 'string' })
  @ApiResponse({ status: 200, description: 'هنرمند با موفقیت یافت شد', type: Artist })
  @ApiResponse({ status: 404, description: 'هنرمند یافت نشد' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.artistService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'به‌روزرسانی هنرمند', description: 'اطلاعات یک هنرمند را به‌روزرسانی می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای هنرمند (UUID)', type: 'string' })
  @ApiBody({ type: UpdateArtistDto })
  @ApiResponse({ status: 200, description: 'هنرمند با موفقیت به‌روزرسانی شد', type: Artist })
  @ApiResponse({ status: 404, description: 'هنرمند یافت نشد' })
  @ApiResponse({ status: 409, description: 'نامک جدید قبلاً استفاده شده است' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateArtistDto: UpdateArtistDto,
  ) {
    return this.artistService.update(id, updateArtistDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'حذف هنرمند', description: 'یک هنرمند را از سیستم حذف می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای هنرمند (UUID)', type: 'string' })
  @ApiResponse({ status: 204, description: 'هنرمند با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'هنرمند یافت نشد' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.artistService.remove(id);
  }

  // Image management endpoints
  @Post(':id/images')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'افزودن تصویر به آلبوم هنرمند', description: 'یک تصویر جدید به آلبوم تصاویر هنرمند اضافه می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای هنرمند (UUID)', type: 'string' })
  @ApiBody({ type: CreateArtistImageDto })
  @ApiResponse({ status: 201, description: 'تصویر با موفقیت اضافه شد', type: ArtistImage })
  @ApiResponse({ status: 404, description: 'هنرمند یافت نشد' })
  addImage(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createImageDto: CreateArtistImageDto,
  ) {
    return this.artistService.addImage(id, createImageDto);
  }

  @Delete(':id/images/:imageId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'حذف تصویر از آلبوم', description: 'یک تصویر را از آلبوم هنرمند حذف می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای هنرمند (UUID)', type: 'string' })
  @ApiParam({ name: 'imageId', description: 'شناسه یکتای تصویر (UUID)', type: 'string' })
  @ApiResponse({ status: 204, description: 'تصویر با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'تصویر یا هنرمند یافت نشد' })
  removeImage(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('imageId', ParseUUIDPipe) imageId: string,
  ) {
    return this.artistService.removeImage(id, imageId);
  }

  @Patch(':id/images/:imageId/order')
  @ApiOperation({ summary: 'تغییر ترتیب تصویر', description: 'ترتیب نمایش یک تصویر در آلبوم را تغییر می‌دهد' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای هنرمند (UUID)', type: 'string' })
  @ApiParam({ name: 'imageId', description: 'شناسه یکتای تصویر (UUID)', type: 'string' })
  @ApiBody({ type: UpdateImageOrderDto })
  @ApiResponse({ status: 200, description: 'ترتیب تصویر با موفقیت تغییر کرد', type: ArtistImage })
  @ApiResponse({ status: 404, description: 'تصویر یافت نشد' })
  updateImageOrder(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('imageId', ParseUUIDPipe) imageId: string,
    @Body() updateOrderDto: UpdateImageOrderDto,
  ) {
    return this.artistService.updateImageOrder(id, imageId, updateOrderDto.order);
  }
}

