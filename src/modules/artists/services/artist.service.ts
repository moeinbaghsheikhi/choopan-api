import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Artist } from '../entities/artist.entity';
import { ArtistImage } from '../entities/artist-image.entity';
import { CreateArtistDto } from '../dto/create-artist.dto';
import { UpdateArtistDto } from '../dto/update-artist.dto';
import { CreateArtistImageDto } from '../dto/create-artist-image.dto';
import { PaginationDto, PaginatedResponse } from '../../../common/dto/pagination.dto';

@Injectable()
export class ArtistService {
  constructor(
    @InjectRepository(Artist)
    private readonly artistRepository: Repository<Artist>,
    @InjectRepository(ArtistImage)
    private readonly artistImageRepository: Repository<ArtistImage>,
  ) {}

  async create(createArtistDto: CreateArtistDto): Promise<Artist> {
    // Check if slug already exists
    const existingArtist = await this.artistRepository.findOne({
      where: { slug: createArtistDto.slug },
    });

    if (existingArtist) {
      throw new ConflictException('هنرمند با این نامک قبلاً ثبت شده است');
    }

    const artist = this.artistRepository.create({
      ...createArtistDto,
      photoUrl: createArtistDto.photoUrl,
    });

    return await this.artistRepository.save(artist);
  }

  async findAll(paginationDto?: PaginationDto): Promise<Artist[] | PaginatedResponse<Artist>> {
    const page = paginationDto?.page || 1;
    const limit = paginationDto?.limit || 10;
    const search = paginationDto?.search;

    const queryBuilder = this.artistRepository.createQueryBuilder('artist')
      .leftJoinAndSelect('artist.images', 'images')
      .orderBy('artist.createdAt', 'DESC');

    // اعمال فیلتر جستجو
    if (search) {
      queryBuilder.where('artist.name LIKE :search', { search: `%${search}%` });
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

  async findOne(id: number): Promise<Artist> {
    const artist = await this.artistRepository.findOne({
      where: { id },
      relations: ['images'],
    });

    if (!artist) {
      throw new NotFoundException(`هنرمند با شناسه ${id} یافت نشد`);
    }

    return artist;
  }

  async findBySlug(slug: string): Promise<Artist> {
    const artist = await this.artistRepository.findOne({
      where: { slug },
      relations: ['images'],
    });

    if (!artist) {
      throw new NotFoundException(`هنرمند با نامک ${slug} یافت نشد`);
    }

    return artist;
  }

  async update(id: number, updateArtistDto: UpdateArtistDto): Promise<Artist> {
    const artist = await this.findOne(id);

    // Check if slug is being updated and if it already exists
    if (updateArtistDto.slug && updateArtistDto.slug !== artist.slug) {
      const existingArtist = await this.artistRepository.findOne({
        where: { slug: updateArtistDto.slug },
      });

      if (existingArtist) {
        throw new ConflictException('هنرمند با این نامک قبلاً ثبت شده است');
      }
    }

    Object.assign(artist, updateArtistDto);
    return await this.artistRepository.save(artist);
  }

  async remove(id: number): Promise<void> {
    const artist = await this.findOne(id);
    await this.artistRepository.remove(artist);
  }

  // Image management methods
  async addImage(
    artistId: number,
    createImageDto: CreateArtistImageDto,
  ): Promise<ArtistImage> {
    const artist = await this.findOne(artistId);

    const image = this.artistImageRepository.create({
      ...createImageDto,
      artistId: artist.id,
    });

    return await this.artistImageRepository.save(image);
  }

  async removeImage(artistId: number, imageId: number): Promise<void> {
    const image = await this.artistImageRepository.findOne({
      where: { id: imageId, artistId },
    });

    if (!image) {
      throw new NotFoundException('تصویر یافت نشد');
    }

    await this.artistImageRepository.remove(image);
  }

  async updateImageOrder(
    artistId: number,
    imageId: number,
    order: number,
  ): Promise<ArtistImage> {
    const image = await this.artistImageRepository.findOne({
      where: { id: imageId, artistId },
    });

    if (!image) {
      throw new NotFoundException('تصویر یافت نشد');
    }

    image.order = order;
    return await this.artistImageRepository.save(image);
  }
}

