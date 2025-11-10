import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Artist } from '../../artists/entities/artist.entity';
import { AlbumGenre } from './album-genre.entity';
import { AlbumCoverGallery } from './album-cover-gallery.entity';
import { AlbumPreview } from './album-preview.entity';

@Entity('albums')
export class Album {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'artist_id', type: 'uuid' })
  artistId: string;

  @ManyToOne(() => Artist, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'artist_id' })
  artist: Artist;

  @Column({ name: 'cover_main', type: 'varchar', length: 500, nullable: true })
  coverMain: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', array: true, default: [] })
  composers: string[];

  @Column({ type: 'text', array: true, default: [] })
  lyricists: string[];

  @Column({ type: 'text', array: true, default: [] })
  arrangers: string[];

  @Column({ name: 'release_date', type: 'int', nullable: true })
  releaseDate: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  publisher: string;

  @OneToMany(() => AlbumGenre, (genre) => genre.album, { cascade: true })
  genres: AlbumGenre[];

  @Column({ type: 'text', array: true, default: [] })
  language: string[];

  @Column({ type: 'varchar', length: 50, nullable: true })
  format: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'album_slug', type: 'varchar', length: 255, unique: true })
  albumSlug: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  price: number;

  @Column({ name: 'file_url', type: 'varchar', length: 500, nullable: true })
  fileUrl: string;

  @Column({ name: 'file_size', type: 'bigint', nullable: true })
  fileSize: number;

  @OneToMany(() => AlbumCoverGallery, (gallery) => gallery.album, { cascade: true })
  coverGallery: AlbumCoverGallery[];

  @OneToMany(() => AlbumPreview, (preview) => preview.album, { cascade: true })
  previews: AlbumPreview[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

