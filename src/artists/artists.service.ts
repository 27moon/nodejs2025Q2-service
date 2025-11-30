import { Injectable } from '@nestjs/common';
import { Artist } from './artist.interface';
import { CreateArtistDto } from './dto/create-artist.dto';
import { v4 as uuidv4 } from 'uuid';
import { TracksService } from 'src/tracks/tracks.service';
import { AlbumsService } from 'src/albums/albums.service';

@Injectable()
export class ArtistsService {
  constructor(
    private readonly tracksService: TracksService,
    private readonly albumsService: AlbumsService,
  ) {}

  private artists: Artist[] = [];

  findAll() {
    return this.artists;
  }

  findOne(id: string) {
    const artist = this.artists.find((artist) => artist.id === id);
    return artist;
  }

  create(artistDto: CreateArtistDto) {
    const newArtist: Artist = {
      id: uuidv4(),
      ...artistDto,
    };

    this.artists.push(newArtist);
    return newArtist;
  }

  update(id: string, updateDto: CreateArtistDto) {
    const artist = this.findOne(id);
    if (!artist) return null;

    artist.name = updateDto.name;
    artist.grammy = updateDto.grammy;

    return artist;
  }

  delete(id: string) {
    const deletedArtist = this.findOne(id);

    this.artists = this.artists.filter((artist) => artist.id !== id);
    this.tracksService.removeArtistFromTracks(id);
    this.albumsService.removeArtistFromAlbums(id);

    return deletedArtist;
  }
}
