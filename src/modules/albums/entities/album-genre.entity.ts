import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Album } from './album.entity';

@Entity('album_genres')
export class AlbumGenre {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'album_id', type: 'int' })
  albumId: number;

  @ManyToOne(() => Album, (album) => album.genres, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'album_id' })
  album: Album;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}

