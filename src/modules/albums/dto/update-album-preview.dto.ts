import { PartialType } from '@nestjs/mapped-types';
import { CreateAlbumPreviewDto } from './create-album-preview.dto';

export class UpdateAlbumPreviewDto extends PartialType(CreateAlbumPreviewDto) {}

