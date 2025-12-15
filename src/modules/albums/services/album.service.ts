import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Album } from '../entities/album.entity';
import { AlbumGenre } from '../entities/album-genre.entity';
import { AlbumCoverGallery } from '../entities/album-cover-gallery.entity';
import { AlbumPreview } from '../entities/album-preview.entity';
import { CreateAlbumDto } from '../dto/create-album.dto';
import { UpdateAlbumDto } from '../dto/update-album.dto';
import { CreateAlbumGenreDto } from '../dto/create-album-genre.dto';
import { CreateAlbumCoverGalleryDto } from '../dto/create-album-cover-gallery.dto';
import { CreateAlbumPreviewDto } from '../dto/create-album-preview.dto';
import { UpdateAlbumPreviewDto } from '../dto/update-album-preview.dto';
import { Artist } from '../../artists/entities/artist.entity';

@Injectable()
export class AlbumService {
  constructor(
    @InjectRepository(Album)
    private readonly albumRepository: Repository<Album>,
    @InjectRepository(AlbumGenre)
    private readonly albumGenreRepository: Repository<AlbumGenre>,
    @InjectRepository(AlbumCoverGallery)
    private readonly albumCoverGalleryRepository: Repository<AlbumCoverGallery>,
    @InjectRepository(AlbumPreview)
    private readonly albumPreviewRepository: Repository<AlbumPreview>,
    @InjectRepository(Artist)
    private readonly artistRepository: Repository<Artist>,
  ) {}

  async create(createAlbumDto: CreateAlbumDto): Promise<Album> {
    // بررسی وجود هنرمند
    const artist = await this.artistRepository.findOne({
      where: { id: createAlbumDto.artistId },
    });

    if (!artist) {
      throw new NotFoundException('هنرمند یافت نشد');
    }

    // بررسی تکراری بودن slug
    const existingAlbum = await this.albumRepository.findOne({
      where: { albumSlug: createAlbumDto.albumSlug },
    });

    if (existingAlbum) {
      throw new ConflictException('آلبوم با این نامک قبلاً ثبت شده است');
    }

    // تبدیل releaseDate از string به number در صورت نیاز
    const { releaseDate, ...restDto } = createAlbumDto;
    const convertedReleaseDate = releaseDate
      ? typeof releaseDate === 'string'
        ? parseInt(releaseDate, 10)
        : releaseDate
      : undefined;

    const album = this.albumRepository.create({
      ...restDto,
      ...(convertedReleaseDate !== undefined && { releaseDate: convertedReleaseDate }),
    });

    return await this.albumRepository.save(album);
  }

  async findAll(): Promise<Album[]> {
    return await this.albumRepository.find({
      relations: ['artist', 'genres', 'coverGallery', 'previews'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Album> {
    const album = await this.albumRepository.findOne({
      where: { id },
      relations: ['artist', 'genres', 'coverGallery', 'previews'],
    });

    if (!album) {
      throw new NotFoundException(`آلبوم با شناسه ${id} یافت نشد`);
    }

    return album;
  }

  async findBySlug(slug: string): Promise<Album> {
    const album = await this.albumRepository.findOne({
      where: { albumSlug: slug },
      relations: ['artist', 'genres', 'coverGallery', 'previews'],
    });

    if (!album) {
      throw new NotFoundException(`آلبوم با نامک ${slug} یافت نشد`);
    }

    return album;
  }

  async findByArtist(artistId: number): Promise<Album[]> {
    return await this.albumRepository.find({
      where: { artistId },
      relations: ['artist', 'genres', 'coverGallery', 'previews'],
      order: { releaseDate: 'DESC' },
    });
  }

  async update(id: number, updateAlbumDto: UpdateAlbumDto): Promise<Album> {
    const album = await this.findOne(id);

    // بررسی تغییر artistId
    if (updateAlbumDto.artistId && updateAlbumDto.artistId !== album.artistId) {
      const artist = await this.artistRepository.findOne({
        where: { id: updateAlbumDto.artistId },
      });

      if (!artist) {
        throw new NotFoundException('هنرمند یافت نشد');
      }
    }

    // بررسی تکراری بودن slug
    if (updateAlbumDto.albumSlug && updateAlbumDto.albumSlug !== album.albumSlug) {
      const existingAlbum = await this.albumRepository.findOne({
        where: { albumSlug: updateAlbumDto.albumSlug },
      });

      if (existingAlbum) {
        throw new ConflictException('آلبوم با این نامک قبلاً ثبت شده است');
      }
    }

    const updateData = { ...updateAlbumDto };
    
    // تبدیل releaseDate از string به number در صورت نیاز
    if (updateData.releaseDate !== undefined) {
      updateData.releaseDate =
        typeof updateData.releaseDate === 'string'
          ? parseInt(updateData.releaseDate, 10)
          : updateData.releaseDate;
    }

    Object.assign(album, updateData);

    return await this.albumRepository.save(album);
  }

  async remove(id: number): Promise<void> {
    const album = await this.findOne(id);
    await this.albumRepository.remove(album);
  }

  // Genre management
  async addGenre(albumId: number, createGenreDto: CreateAlbumGenreDto): Promise<AlbumGenre> {
    const album = await this.findOne(albumId);

    const genre = this.albumGenreRepository.create({
      ...createGenreDto,
      albumId: album.id,
    });

    return await this.albumGenreRepository.save(genre);
  }

  async removeGenre(albumId: number, genreId: number): Promise<void> {
    const genre = await this.albumGenreRepository.findOne({
      where: { id: genreId, albumId },
    });

    if (!genre) {
      throw new NotFoundException('سبک موسیقی یافت نشد');
    }

    await this.albumGenreRepository.remove(genre);
  }

  // Cover Gallery management
  async addCoverImage(
    albumId: number,
    createGalleryDto: CreateAlbumCoverGalleryDto,
  ): Promise<AlbumCoverGallery> {
    const album = await this.findOne(albumId);

    const gallery = this.albumCoverGalleryRepository.create({
      ...createGalleryDto,
      albumId: album.id,
    });

    return await this.albumCoverGalleryRepository.save(gallery);
  }

  async removeCoverImage(albumId: number, imageId: number): Promise<void> {
    const image = await this.albumCoverGalleryRepository.findOne({
      where: { id: imageId, albumId },
    });

    if (!image) {
      throw new NotFoundException('تصویر یافت نشد');
    }

    await this.albumCoverGalleryRepository.remove(image);
  }

  // Preview management
  async addPreview(
    albumId: number,
    createPreviewDto: CreateAlbumPreviewDto,
  ): Promise<AlbumPreview> {
    const album = await this.findOne(albumId);

    const preview = this.albumPreviewRepository.create({
      ...createPreviewDto,
      albumId: album.id,
    });

    return await this.albumPreviewRepository.save(preview);
  }

  async updatePreview(
    albumId: number,
    previewId: number,
    updatePreviewDto: UpdateAlbumPreviewDto,
  ): Promise<AlbumPreview> {
    const preview = await this.albumPreviewRepository.findOne({
      where: { id: previewId, albumId },
    });

    if (!preview) {
      throw new NotFoundException('پیش نمایش یافت نشد');
    }

    Object.assign(preview, updatePreviewDto);
    return await this.albumPreviewRepository.save(preview);
  }

  async removePreview(albumId: number, previewId: number): Promise<void> {
    const preview = await this.albumPreviewRepository.findOne({
      where: { id: previewId, albumId },
    });

    if (!preview) {
      throw new NotFoundException('پیش نمایش یافت نشد');
    }

    await this.albumPreviewRepository.remove(preview);
  }
}

