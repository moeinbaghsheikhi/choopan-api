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
import { AlbumService } from '../services/album.service';
import { CreateAlbumDto } from '../dto/create-album.dto';
import { UpdateAlbumDto } from '../dto/update-album.dto';
import { CreateAlbumGenreDto } from '../dto/create-album-genre.dto';
import { CreateAlbumCoverGalleryDto } from '../dto/create-album-cover-gallery.dto';
import { CreateAlbumPreviewDto } from '../dto/create-album-preview.dto';
import { UpdateAlbumPreviewDto } from '../dto/update-album-preview.dto';
import { Album } from '../entities/album.entity';
import { AlbumGenre } from '../entities/album-genre.entity';
import { AlbumCoverGallery } from '../entities/album-cover-gallery.entity';
import { AlbumPreview } from '../entities/album-preview.entity';

@ApiTags('admin-albums')
@ApiBearerAuth('JWT-auth')
@Controller('admin/albums')
export class AdminAlbumController {
  constructor(private readonly albumService: AlbumService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'ایجاد آلبوم جدید', description: 'یک آلبوم جدید در سیستم ثبت می‌کند' })
  @ApiBody({ type: CreateAlbumDto })
  @ApiResponse({ status: 201, description: 'آلبوم با موفقیت ایجاد شد', type: Album })
  @ApiResponse({ status: 400, description: 'داده‌های ارسالی نامعتبر است' })
  @ApiResponse({ status: 404, description: 'هنرمند یافت نشد' })
  @ApiResponse({ status: 409, description: 'آلبوم با این نامک قبلاً ثبت شده است' })
  create(@Body() createAlbumDto: CreateAlbumDto) {
    return this.albumService.create(createAlbumDto);
  }

  @Get()
  @ApiOperation({ summary: 'لیست آلبوم‌ها (ادمین)', description: 'لیست همه آلبوم‌ها را با امکان pagination و جستجو برمی‌گرداند' })
  @ApiQuery({ name: 'page', required: false, description: 'شماره صفحه', example: '1' })
  @ApiQuery({ name: 'limit', required: false, description: 'تعداد آیتم در هر صفحه', example: '10' })
  @ApiQuery({ name: 'search', required: false, description: 'جستجو در عنوان آلبوم', example: 'شب ترانه' })
  @ApiResponse({ status: 200, description: 'لیست آلبوم‌ها با موفقیت برگردانده شد', type: [Album] })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
  ) {
    // TODO: Add pagination and search functionality
    return this.albumService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'دریافت آلبوم با ID (ادمین)', description: 'اطلاعات یک آلبوم را با استفاده از شناسه برمی‌گرداند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiResponse({ status: 200, description: 'آلبوم با موفقیت یافت شد', type: Album })
  @ApiResponse({ status: 404, description: 'آلبوم یافت نشد' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.albumService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'به‌روزرسانی آلبوم', description: 'اطلاعات یک آلبوم را به‌روزرسانی می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiBody({ type: UpdateAlbumDto })
  @ApiResponse({ status: 200, description: 'آلبوم با موفقیت به‌روزرسانی شد', type: Album })
  @ApiResponse({ status: 404, description: 'آلبوم یافت نشد' })
  @ApiResponse({ status: 409, description: 'نامک جدید قبلاً استفاده شده است' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateAlbumDto: UpdateAlbumDto,
  ) {
    return this.albumService.update(id, updateAlbumDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'حذف آلبوم', description: 'یک آلبوم را از سیستم حذف می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiResponse({ status: 204, description: 'آلبوم با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'آلبوم یافت نشد' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.albumService.remove(id);
  }

  // Genre management endpoints
  @Post(':id/genres')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'افزودن سبک موسیقی به آلبوم', description: 'یک سبک موسیقی جدید به آلبوم اضافه می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiBody({ type: CreateAlbumGenreDto })
  @ApiResponse({ status: 201, description: 'سبک موسیقی با موفقیت اضافه شد', type: AlbumGenre })
  @ApiResponse({ status: 404, description: 'آلبوم یافت نشد' })
  addGenre(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createGenreDto: CreateAlbumGenreDto,
  ) {
    return this.albumService.addGenre(id, createGenreDto);
  }

  @Delete(':id/genres/:genreId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'حذف سبک موسیقی از آلبوم', description: 'یک سبک موسیقی را از آلبوم حذف می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiParam({ name: 'genreId', description: 'شناسه یکتای سبک موسیقی (UUID)', type: 'string' })
  @ApiResponse({ status: 204, description: 'سبک موسیقی با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'سبک موسیقی یا آلبوم یافت نشد' })
  removeGenre(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('genreId', ParseUUIDPipe) genreId: string,
  ) {
    return this.albumService.removeGenre(id, genreId);
  }

  // Cover Gallery management endpoints
  @Post(':id/cover-gallery')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'افزودن تصویر به گالری کاور', description: 'یک تصویر جدید به گالری کاور آلبوم اضافه می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiBody({ type: CreateAlbumCoverGalleryDto })
  @ApiResponse({ status: 201, description: 'تصویر با موفقیت اضافه شد', type: AlbumCoverGallery })
  @ApiResponse({ status: 404, description: 'آلبوم یافت نشد' })
  addCoverImage(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createGalleryDto: CreateAlbumCoverGalleryDto,
  ) {
    return this.albumService.addCoverImage(id, createGalleryDto);
  }

  @Delete(':id/cover-gallery/:imageId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'حذف تصویر از گالری کاور', description: 'یک تصویر را از گالری کاور آلبوم حذف می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiParam({ name: 'imageId', description: 'شناسه یکتای تصویر (UUID)', type: 'string' })
  @ApiResponse({ status: 204, description: 'تصویر با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'تصویر یا آلبوم یافت نشد' })
  removeCoverImage(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('imageId', ParseUUIDPipe) imageId: string,
  ) {
    return this.albumService.removeCoverImage(id, imageId);
  }

  // Preview management endpoints
  @Post(':id/previews')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'افزودن پیش نمایش ترک', description: 'یک پیش نمایش ترک جدید به آلبوم اضافه می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiBody({ type: CreateAlbumPreviewDto })
  @ApiResponse({ status: 201, description: 'پیش نمایش با موفقیت اضافه شد', type: AlbumPreview })
  @ApiResponse({ status: 404, description: 'آلبوم یافت نشد' })
  addPreview(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createPreviewDto: CreateAlbumPreviewDto,
  ) {
    return this.albumService.addPreview(id, createPreviewDto);
  }

  @Patch(':id/previews/:previewId')
  @ApiOperation({ summary: 'به‌روزرسانی پیش نمایش ترک', description: 'اطلاعات یک پیش نمایش ترک را به‌روزرسانی می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiParam({ name: 'previewId', description: 'شناسه یکتای پیش نمایش (UUID)', type: 'string' })
  @ApiBody({ type: UpdateAlbumPreviewDto })
  @ApiResponse({ status: 200, description: 'پیش نمایش با موفقیت به‌روزرسانی شد', type: AlbumPreview })
  @ApiResponse({ status: 404, description: 'پیش نمایش یافت نشد' })
  updatePreview(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('previewId', ParseUUIDPipe) previewId: string,
    @Body() updatePreviewDto: UpdateAlbumPreviewDto,
  ) {
    return this.albumService.updatePreview(id, previewId, updatePreviewDto);
  }

  @Delete(':id/previews/:previewId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'حذف پیش نمایش ترک', description: 'یک پیش نمایش ترک را از آلبوم حذف می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم (UUID)', type: 'string' })
  @ApiParam({ name: 'previewId', description: 'شناسه یکتای پیش نمایش (UUID)', type: 'string' })
  @ApiResponse({ status: 204, description: 'پیش نمایش با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'پیش نمایش یا آلبوم یافت نشد' })
  removePreview(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('previewId', ParseUUIDPipe) previewId: string,
  ) {
    return this.albumService.removePreview(id, previewId);
  }
}

