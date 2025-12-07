import {
  Injectable,
  BadRequestException,
  UnprocessableEntityException,
  forwardRef,
  Inject,
} from '@nestjs/common';
import { isUUID } from 'class-validator';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { FavoriteEntity } from './entity/favorites.entity';
import { TracksService } from '../tracks/tracks.service';
import { AlbumsService } from '../albums/albums.service';
import { ArtistsService } from '../artists/artists.service';

@Injectable()
export class FavoritesService {
  constructor(
    @Inject(forwardRef(() => TracksService))
    private readonly tracksService: TracksService,
    @Inject(forwardRef(() => AlbumsService))
    private readonly albumsService: AlbumsService,
    @Inject(forwardRef(() => ArtistsService))
    private readonly artistsService: ArtistsService,
    @InjectRepository(FavoriteEntity)
    private readonly favoritesRepository: Repository<FavoriteEntity>,
  ) {}

  async findAll() {
    const favorites = await this.favoritesRepository.find();

    const tracks = (
      await Promise.all(
        favorites
          .filter((f) => f.trackId)
          .map((f) => this.tracksService.findOne(f.trackId)),
      )
    ).filter(Boolean);

    const albums = (
      await Promise.all(
        favorites
          .filter((f) => f.albumId)
          .map((f) => this.albumsService.findOne(f.albumId)),
      )
    ).filter(Boolean);

    const artists = (
      await Promise.all(
        favorites
          .filter((f) => f.artistId)
          .map((f) => this.artistsService.findOne(f.artistId)),
      )
    ).filter(Boolean);

    return { tracks, albums, artists };
  }

  async addTrack(trackId: string) {
    if (!isUUID(trackId)) throw new BadRequestException('Invalid trackId');

    const track = await this.tracksService.findOne(trackId);
    if (!track) throw new UnprocessableEntityException('Track does not exist');

    const exists = await this.favoritesRepository.findOneBy({ trackId });
    if (!exists) {
      const favorite = this.favoritesRepository.create({ trackId });
      await this.favoritesRepository.save(favorite);
    }

    return { message: 'Track added to favorites' };
  }

  async removeTrack(trackId: string) {
    if (!isUUID(trackId)) throw new BadRequestException('Invalid trackId');

    const favorite = await this.favoritesRepository.findOneBy({ trackId });
    if (favorite) await this.favoritesRepository.remove(favorite);
  }

  async addAlbum(albumId: string) {
    if (!isUUID(albumId)) throw new BadRequestException('Invalid albumId');

    const album = await this.albumsService.findOne(albumId);
    if (!album) throw new UnprocessableEntityException('Album does not exist');

    const exists = await this.favoritesRepository.findOneBy({ albumId });
    if (!exists) {
      const favorite = this.favoritesRepository.create({ albumId });
      await this.favoritesRepository.save(favorite);
    }

    return { message: 'Album added to favorites' };
  }

  async removeAlbum(albumId: string) {
    if (!isUUID(albumId)) throw new BadRequestException('Invalid albumId');

    const favorite = await this.favoritesRepository.findOneBy({ albumId });
    if (favorite) await this.favoritesRepository.remove(favorite);
  }

  async addArtist(artistId: string) {
    if (!isUUID(artistId)) throw new BadRequestException('Invalid artistId');

    const artist = await this.artistsService.findOne(artistId);
    if (!artist)
      throw new UnprocessableEntityException('Artist does not exist');

    const exists = await this.favoritesRepository.findOneBy({ artistId });
    if (!exists) {
      const favorite = this.favoritesRepository.create({ artistId });
      await this.favoritesRepository.save(favorite);
    }

    return { message: 'Artist added to favorites' };
  }

  async removeArtist(artistId: string) {
    if (!isUUID(artistId)) throw new BadRequestException('Invalid artistId');

    const favorite = await this.favoritesRepository.findOneBy({ artistId });
    if (favorite) await this.favoritesRepository.remove(favorite);
  }
}
