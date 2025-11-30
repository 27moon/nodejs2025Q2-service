import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
import { isUUID } from 'class-validator';
import { Album } from '../albums/album.interface';
import { AlbumsService } from '../albums/albums.service';
import { Artist } from '../artists/artist.interface';
import { ArtistsService } from '../artists/artists.service';
import { Track } from '../tracks/track.interface';
import { TracksService } from '../tracks/tracks.service';

@Injectable()
export class FavoritesService {
  private favoriteArtists: Artist[] = [];
  private favoriteAlbums: Album[] = [];
  private favoriteTracks: Track[] = [];

  constructor(
    @Inject(forwardRef(() => ArtistsService))
    private readonly artistsService: ArtistsService,
    @Inject(forwardRef(() => AlbumsService))
    private readonly albumsService: AlbumsService,
    @Inject(forwardRef(() => TracksService))
    private readonly tracksService: TracksService,
  ) {}

  findAll() {
    return {
      artists: this.favoriteArtists,
      albums: this.favoriteAlbums,
      tracks: this.favoriteTracks,
    };
  }

  addTrack(id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid trackId');

    const track = this.tracksService.findOne(id);
    if (!track) throw new UnprocessableEntityException('Track does not exist');

    if (!this.favoriteTracks.find((t) => t.id === id))
      this.favoriteTracks.push(track);

    return { message: 'Track was successfully added to favorites' };
  }

  removeTrack(id: string): void {
    if (!isUUID(id)) throw new BadRequestException('Invalid trackId');

    const index = this.favoriteTracks.findIndex((t) => t.id === id);
    if (index !== -1) this.favoriteTracks.splice(index, 1);
  }

  addAlbum(id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid albumId');

    const album = this.albumsService.findOne(id);
    if (!album) throw new UnprocessableEntityException('Album does not exist');

    if (!this.favoriteAlbums.find((a) => a.id === id))
      this.favoriteAlbums.push(album);

    return { message: 'Album was successfully added to favorites' };
  }

  removeAlbum(id: string): void {
    if (!isUUID(id)) throw new BadRequestException('Invalid albumId');

    const index = this.favoriteAlbums.findIndex((a) => a.id === id);
    if (index !== -1) this.favoriteAlbums.splice(index, 1);
  }

  addArtist(id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid artistId');

    const artist = this.artistsService.findOne(id);
    if (!artist)
      throw new UnprocessableEntityException('Artist does not exist');

    if (!this.favoriteArtists.find((a) => a.id === id))
      this.favoriteArtists.push(artist);

    return { message: 'Artist was successfully added to favorites' };
  }

  removeArtist(id: string): void {
    if (!isUUID(id)) throw new BadRequestException('Invalid artistId');

    const index = this.favoriteArtists.findIndex((a) => a.id === id);
    if (index !== -1) this.favoriteArtists.splice(index, 1);

    this.favoriteArtists.splice(index, 1);
  }
}
