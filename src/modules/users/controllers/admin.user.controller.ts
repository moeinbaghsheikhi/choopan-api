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
  UseGuards,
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
import { UserService } from '../services/user.service';
import { UpdateUserDto } from '../dto/update-user.dto';
import { User } from '../entities/user.entity';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { UserRole } from '../entities/user.entity';

@ApiTags('admin-users')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('admin/users')
export class AdminUserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: 'لیست کاربران (ادمین)', description: 'لیست همه کاربران را با امکان pagination و جستجو برمی‌گرداند' })
  @ApiQuery({ name: 'page', required: false, description: 'شماره صفحه', example: '1' })
  @ApiQuery({ name: 'limit', required: false, description: 'تعداد آیتم در هر صفحه', example: '10' })
  @ApiQuery({ name: 'search', required: false, description: 'جستجو در نام یا ایمیل', example: 'علی' })
  @ApiResponse({ status: 200, description: 'لیست کاربران با موفقیت برگردانده شد', type: [User] })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
  ) {
    // TODO: Add pagination and search functionality
    return this.userService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'دریافت کاربر با ID (ادمین)', description: 'اطلاعات یک کاربر را با استفاده از شناسه برمی‌گرداند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای کاربر (UUID)', type: 'string' })
  @ApiResponse({ status: 200, description: 'کاربر با موفقیت یافت شد', type: User })
  @ApiResponse({ status: 404, description: 'کاربر یافت نشد' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'به‌روزرسانی کاربر', description: 'اطلاعات یک کاربر را به‌روزرسانی می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای کاربر (UUID)', type: 'string' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({ status: 200, description: 'کاربر با موفقیت به‌روزرسانی شد', type: User })
  @ApiResponse({ status: 404, description: 'کاربر یافت نشد' })
  @ApiResponse({ status: 409, description: 'ایمیل یا شماره موبایل جدید قبلاً استفاده شده است' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'حذف کاربر', description: 'یک کاربر را از سیستم حذف می‌کند' })
  @ApiParam({ name: 'id', description: 'شناسه یکتای کاربر (UUID)', type: 'string' })
  @ApiResponse({ status: 204, description: 'کاربر با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'کاربر یافت نشد' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.userService.remove(id);
  }
}

