import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlbumService } from './services/album.service';
import { AlbumController } from './controllers/album.controller';
import { AdminAlbumController } from './controllers/admin.album.controller';
import { Album } from './entities/album.entity';
import { AlbumGenre } from './entities/album-genre.entity';
import { AlbumCoverGallery } from './entities/album-cover-gallery.entity';
import { AlbumPreview } from './entities/album-preview.entity';
import { Artist } from '../artists/entities/artist.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Album, AlbumGenre, AlbumCoverGallery, AlbumPreview, Artist])],
  controllers: [AlbumController, AdminAlbumController],
  providers: [AlbumService],
  exports: [AlbumService],
})
export class AlbumsModule {}

