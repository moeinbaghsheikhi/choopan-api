import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BlogService } from './services/blog.service';
import { BlogController } from './controllers/blog.controller';
import { AdminBlogController } from './controllers/admin.blog.controller';
import { BlogPost } from './entities/blog-post.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BlogPost, User])],
  controllers: [BlogController, AdminBlogController],
  providers: [BlogService],
  exports: [BlogService],
})
export class BlogModule {}