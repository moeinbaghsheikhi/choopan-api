import {
  Controller,
  Get,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  Query,
  UseGuards,
  Body,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { OrderService } from '../services/order.service';
import { UpdateOrderDto } from '../dto/update-order.dto';
import { Order } from '../entities/order.entity';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { UserRole } from '../../users/entities/user.entity';

@ApiTags('admin-orders')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('admin/orders')
export class AdminOrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  @ApiOperation({
    summary: 'لیست همه سفارش‌ها (ادمین)',
    description: 'لیست همه سفارش‌ها را با امکان pagination و جستجو برمی‌گرداند',
  })
  @ApiResponse({
    status: 200,
    description: 'لیست سفارش‌ها با موفقیت برگردانده شد',
    type: [Order],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.orderService.findAll(paginationDto);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'دریافت سفارش با ID (ادمین)',
    description: 'اطلاعات یک سفارش را با استفاده از شناسه برمی‌گرداند',
  })
  @ApiParam({ name: 'id', description: 'شناسه یکتای سفارش', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'سفارش با موفقیت یافت شد',
    type: Order,
  })
  @ApiResponse({ status: 404, description: 'سفارش یافت نشد' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.orderService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'به‌روزرسانی سفارش',
    description: 'اطلاعات یک سفارش را به‌روزرسانی می‌کند',
  })
  @ApiParam({ name: 'id', description: 'شناسه یکتای سفارش', type: 'number' })
  @ApiBody({ type: UpdateOrderDto })
  @ApiResponse({
    status: 200,
    description: 'سفارش با موفقیت به‌روزرسانی شد',
    type: Order,
  })
  @ApiResponse({ status: 404, description: 'سفارش یافت نشد' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return this.orderService.update(id, updateOrderDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'حذف سفارش',
    description: 'یک سفارش را از سیستم حذف می‌کند',
  })
  @ApiParam({ name: 'id', description: 'شناسه یکتای سفارش', type: 'number' })
  @ApiResponse({ status: 204, description: 'سفارش با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'سفارش یافت نشد' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.orderService.remove(id);
  }
}

