import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Query,
  UseGuards,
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
import { CreateOrderDto } from '../dto/create-order.dto';
import { Order } from '../entities/order.entity';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User } from '../../users/entities/user.entity';

@ApiTags('orders')
@ApiBearerAuth('JWT-auth')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({
    summary: 'ایجاد سفارش جدید',
    description: 'یک سفارش جدید برای کاربر فعلی ایجاد می‌کند',
  })
  @ApiBody({ type: CreateOrderDto })
  @ApiResponse({
    status: 201,
    description: 'سفارش با موفقیت ایجاد شد',
    type: Order,
  })
  @ApiResponse({ status: 400, description: 'داده‌های ارسالی نامعتبر است' })
  @ApiResponse({ status: 404, description: 'کاربر یافت نشد' })
  create(@Body() createOrderDto: CreateOrderDto, @CurrentUser() user: User) {
    // استفاده از شناسه کاربر فعلی
    createOrderDto.userId = user.id;
    return this.orderService.create(createOrderDto);
  }

  @Get()
  @ApiOperation({
    summary: 'لیست سفارش‌های کاربر',
    description: 'لیست سفارش‌های کاربر فعلی را با امکان pagination و جستجو برمی‌گرداند',
  })
  @ApiResponse({
    status: 200,
    description: 'لیست سفارش‌ها با موفقیت برگردانده شد',
    type: [Order],
  })
  findAll(@Query() paginationDto: PaginationDto, @CurrentUser() user: User) {
    return this.orderService.findAll(paginationDto, user.id);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'دریافت سفارش با ID',
    description: 'اطلاعات یک سفارش را با استفاده از شناسه برمی‌گرداند',
  })
  @ApiParam({ name: 'id', description: 'شناسه یکتای سفارش', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'سفارش با موفقیت یافت شد',
    type: Order,
  })
  @ApiResponse({ status: 404, description: 'سفارش یافت نشد' })
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: User) {
    return this.orderService.findOne(id, user.id);
  }
}

