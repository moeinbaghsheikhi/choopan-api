import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Artist } from '../entities/artist.entity';
import { ArtistImage } from '../entities/artist-image.entity';
import { CreateArtistDto } from '../dto/create-artist.dto';
import { UpdateArtistDto } from '../dto/update-artist.dto';
import { CreateArtistImageDto } from '../dto/create-artist-image.dto';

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

  async findAll(): Promise<Artist[]> {
    return await this.artistRepository.find({
      relations: ['images'],
      order: { createdAt: 'DESC' },
    });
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

