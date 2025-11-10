import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { UserService } from '../services/user.service';
import { User } from '../entities/user.entity';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';

@ApiTags('users')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  @ApiOperation({ summary: 'دریافت اطلاعات کاربر فعلی', description: 'اطلاعات کاربری که در حال حاضر وارد سیستم شده است را برمی‌گرداند' })
  @ApiResponse({ status: 200, description: 'اطلاعات کاربر با موفقیت برگردانده شد', type: User })
  @ApiResponse({ status: 401, description: 'احراز هویت نشده‌اید' })
  getProfile(@CurrentUser() user: User): User {
    return user;
  }
}

