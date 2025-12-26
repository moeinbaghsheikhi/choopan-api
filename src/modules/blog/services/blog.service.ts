import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BlogPost, BlogPostStatus } from '../entities/blog-post.entity';
import { CreateBlogPostDto } from '../dto/create-blog-post.dto';
import { UpdateBlogPostDto } from '../dto/update-blog-post.dto';
import { PaginationDto, PaginatedResponse } from '../../../common/dto/pagination.dto';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class BlogService {
  constructor(
    @InjectRepository(BlogPost)
    private readonly blogPostRepository: Repository<BlogPost>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createBlogPostDto: CreateBlogPostDto): Promise<BlogPost> {
    // بررسی وجود نویسنده
    const author = await this.userRepository.findOne({
      where: { id: createBlogPostDto.authorId },
    });

    if (!author) {
      throw new NotFoundException('نویسنده یافت نشد');
    }

    // بررسی تکراری بودن slug
    const existingPost = await this.blogPostRepository.findOne({
      where: { slug: createBlogPostDto.slug },
    });

    if (existingPost) {
      throw new ConflictException('پست با این نامک قبلاً ثبت شده است');
    }

    const blogPost = this.blogPostRepository.create({
      ...createBlogPostDto,
      publishedAt: createBlogPostDto.publishedAt ? new Date(createBlogPostDto.publishedAt) : undefined,
    });

    return await this.blogPostRepository.save(blogPost);
  }

  async findAll(
    paginationDto?: PaginationDto,
    includeDrafts: boolean = false,
  ): Promise<BlogPost[] | PaginatedResponse<BlogPost>> {
    const page = paginationDto?.page || 1;
    const limit = paginationDto?.limit || 10;
    const search = paginationDto?.search;

    const queryBuilder = this.blogPostRepository
      .createQueryBuilder('blogPost')
      .leftJoinAndSelect('blogPost.author', 'author')
      .orderBy('blogPost.publishedAt', 'DESC')
      .addOrderBy('blogPost.createdAt', 'DESC');

    // فیلتر کردن پست‌های منتشر شده
    if (!includeDrafts) {
      queryBuilder.where('blogPost.status = :status', {
        status: 'published',
      });
      queryBuilder.andWhere('blogPost.publishedAt IS NOT NULL');
      queryBuilder.andWhere('blogPost.publishedAt <= :now', {
        now: new Date(),
      });
    }

    // اعمال فیلتر جستجو
    if (search) {
      queryBuilder.andWhere(
        '(blogPost.title LIKE :search OR blogPost.content LIKE :search OR blogPost.excerpt LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // اگر pagination درخواست شده باشد
    if (paginationDto) {
      const skip = (page - 1) * limit;
      queryBuilder.skip(skip).take(limit);

      const [data, total] = await queryBuilder.getManyAndCount();
      const totalPages = Math.ceil(total / limit);

      return {
        data,
        meta: {
          total,
          page,
          limit,
          totalPages,
          hasNextPage: page < totalPages,
          hasPreviousPage: page > 1,
        },
      };
    }

    // اگر pagination درخواست نشده باشد، همه رکوردها را برمی‌گرداند
    return await queryBuilder.getMany();
  }

  async findOne(id: number): Promise<BlogPost> {
    const blogPost = await this.blogPostRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!blogPost) {
      throw new NotFoundException(`پست با شناسه ${id} یافت نشد`);
    }

    return blogPost;
  }

  async findBySlug(slug: string): Promise<BlogPost> {
    const blogPost = await this.blogPostRepository.findOne({
      where: { slug, status: BlogPostStatus.PUBLISHED },
      relations: ['author'],
    });

    if (!blogPost) {
      throw new NotFoundException(`پست با نامک ${slug} یافت نشد`);
    }

    // افزایش تعداد بازدید
    blogPost.views += 1;
    await this.blogPostRepository.save(blogPost);

    return blogPost;
  }

  async update(id: number, updateBlogPostDto: UpdateBlogPostDto): Promise<BlogPost> {
    const blogPost = await this.findOne(id);

    // بررسی تکراری بودن slug
    if (updateBlogPostDto.slug && updateBlogPostDto.slug !== blogPost.slug) {
      const existingPost = await this.blogPostRepository.findOne({
        where: { slug: updateBlogPostDto.slug },
      });

      if (existingPost) {
        throw new ConflictException('پست با این نامک قبلاً ثبت شده است');
      }
    }

    // بررسی تغییر authorId
    if (updateBlogPostDto.authorId && updateBlogPostDto.authorId !== blogPost.authorId) {
      const author = await this.userRepository.findOne({
        where: { id: updateBlogPostDto.authorId },
      });

      if (!author) {
        throw new NotFoundException('نویسنده یافت نشد');
      }
    }

    // تبدیل publishedAt از string به Date در صورت نیاز
    const updateData: any = { ...updateBlogPostDto };
    if (updateData.publishedAt && typeof updateData.publishedAt === 'string') {
      updateData.publishedAt = new Date(updateData.publishedAt);
    }

    Object.assign(blogPost, updateData);
    return await this.blogPostRepository.save(blogPost);
  }

  async remove(id: number): Promise<void> {
    const blogPost = await this.findOne(id);
    await this.blogPostRepository.remove(blogPost);
  }
}

