import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { AlbumService } from '../services/album.service';
import { Album } from '../entities/album.entity';
import { Public } from 'src/modules/auth/decorators';

@Public()
@ApiTags('albums')
@Controller('albums')
export class AlbumController {
  constructor(private readonly albumService: AlbumService) {}

  @Get()
  @ApiOperation({ summary: 'دریافت لیست همه آلبوم‌ها', description: 'لیست کامل همه آلبوم‌ها را برمی‌گرداند' })
  @ApiResponse({ status: 200, description: 'لیست آلبوم‌ها با موفقیت برگردانده شد', type: [Album] })
  findAll() {
    return this.albumService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'دریافت آلبوم با ID', description: 'اطلاعات یک آلبوم را با استفاده از شناسه برمی‌گرداند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای آلبوم', type: 'number' })
  @ApiResponse({ status: 200, description: 'آلبوم با موفقیت یافت شد', type: Album })
  @ApiResponse({ status: 404, description: 'آلبوم یافت نشد' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.albumService.findOne(id);
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'دریافت آلبوم با Slug', description: 'اطلاعات یک آلبوم را با استفاده از نامک (slug) برمی‌گرداند' })
  @ApiParam({ name: 'slug', description: 'نامک آلبوم (مثال: shab-e-taraneh)', type: 'string' })
  @ApiResponse({ status: 200, description: 'آلبوم با موفقیت یافت شد', type: Album })
  @ApiResponse({ status: 404, description: 'آلبوم یافت نشد' })
  findBySlug(@Param('slug') slug: string) {
    return this.albumService.findBySlug(slug);
  }

  @Get('artist/:artistId')
  @ApiOperation({ summary: 'دریافت آلبوم‌های یک هنرمند', description: 'لیست آلبوم‌های یک هنرمند را برمی‌گرداند' })
  @ApiParam({ name: 'artistId', description: 'شناسه یکتای هنرمند', type: 'number' })
  @ApiResponse({ status: 200, description: 'لیست آلبوم‌ها با موفقیت برگردانده شد', type: [Album] })
  findByArtist(@Param('artistId', ParseIntPipe) artistId: number) {
    return this.albumService.findByArtist(artistId);
  }
}

