import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { Album } from './album.interface';
import { CreateAlbumDto } from './dto/create-album.dto';
import { v4 as uuidv4 } from 'uuid';
import { TracksService } from '../tracks/tracks.service';
import { FavoritesService } from 'src/favorites/favorites.service';

@Injectable()
export class AlbumsService {
  constructor(
    @Inject(forwardRef(() => TracksService))
    private readonly tracksService: TracksService,
    @Inject(forwardRef(() => FavoritesService))
    private readonly favoritesService: FavoritesService,
  ) {}
  private albums: Album[] = [];

  findAll() {
    return this.albums;
  }

  findOne(id: string) {
    const album = this.albums.find((album) => album.id === id);
    return album;
  }

  create(albumDto: CreateAlbumDto) {
    const newAlbum: Album = {
      id: uuidv4(),
      ...albumDto,
    };

    this.albums.push(newAlbum);
    return newAlbum;
  }

  update(id: string, updateDto: CreateAlbumDto) {
    const album = this.findOne(id);
    if (!album) return null;

    album.name = updateDto.name;
    album.year = updateDto.year;
    album.artistId = updateDto.artistId;

    return album;
  }

  delete(id: string) {
    const deletedAlbum = this.findOne(id);

    this.albums = this.albums.filter((album) => album.id !== id);
    this.tracksService.removeAlbumFromTracks(id);

    this.favoritesService.removeAlbum(id);

    return deletedAlbum;
  }

  removeArtistFromAlbums(id: string) {
    this.albums = this.albums.map((album) =>
      album.artistId === id ? { ...album, artistId: null } : album,
    );
  }
}
