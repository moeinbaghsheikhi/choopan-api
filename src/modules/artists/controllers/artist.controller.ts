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
import { ArtistService } from '../services/artist.service';
import { Artist } from '../entities/artist.entity';
import { Public } from 'src/modules/auth/decorators';

@Public() 
@ApiTags('artists')
@Controller('artists')
export class ArtistController {
  constructor(private readonly artistService: ArtistService) {}

  @Get()
  @ApiOperation({ summary: 'دریافت لیست همه هنرمندان', description: 'لیست کامل همه هنرمندان را برمی‌گرداند' })
  @ApiResponse({ status: 200, description: 'لیست هنرمندان با موفقیت برگردانده شد', type: [Artist] })
  findAll() {
    return this.artistService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'دریافت هنرمند با ID', description: 'اطلاعات یک هنرمند را با استفاده از شناسه برمی‌گرداند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای هنرمند', type: 'number' })
  @ApiResponse({ status: 200, description: 'هنرمند با موفقیت یافت شد', type: Artist })
  @ApiResponse({ status: 404, description: 'هنرمند یافت نشد' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.artistService.findOne(id);
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'دریافت هنرمند با Slug', description: 'اطلاعات یک هنرمند را با استفاده از نامک (slug) برمی‌گرداند' })
  @ApiParam({ name: 'slug', description: 'نامک هنرمند (مثال: ebi)', type: 'string' })
  @ApiResponse({ status: 200, description: 'هنرمند با موفقیت یافت شد', type: Artist })
  @ApiResponse({ status: 404, description: 'هنرمند یافت نشد' })
  findBySlug(@Param('slug') slug: string) {
    return this.artistService.findBySlug(slug);
  }
}

