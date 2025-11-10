import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArtistService } from './services/artist.service';
import { ArtistController } from './controllers/artist.controller';
import { AdminArtistController } from './controllers/admin.artist.controller';
import { Artist } from './entities/artist.entity';
import { ArtistImage } from './entities/artist-image.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Artist, ArtistImage])],
  controllers: [ArtistController, AdminArtistController],
  providers: [ArtistService],
  exports: [ArtistService],
})
export class ArtistsModule {}

