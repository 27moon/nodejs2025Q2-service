import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { Track } from './track.interface';
import { CreateTrackDto } from './dto/create-track.dto';
import { v4 as uuidv4 } from 'uuid';
import { FavoritesService } from '../favorites/favorites.service';

@Injectable()
export class TracksService {
  constructor(
    @Inject(forwardRef(() => FavoritesService))
    private readonly favoritesService: FavoritesService,
  ) {}

  private tracks: Track[] = [];

  findAll() {
    return this.tracks;
  }

  findOne(id: string) {
    const track = this.tracks.find((track) => track.id === id);
    return track;
  }

  create(dto: CreateTrackDto) {
    const newTrack: Track = {
      id: uuidv4(),
      name: dto.name,
      artistId: dto.artistId ?? null,
      albumId: dto.albumId ?? null,
      duration: dto.duration,
    };

    this.tracks.push(newTrack);
    return newTrack;
  }

  update(id: string, updateDto: Partial<CreateTrackDto>) {
    const track = this.findOne(id);

    if (!track) return null;

    if (updateDto.name !== undefined) {
      track.name = updateDto.name;
    }
    if (updateDto.duration !== undefined) {
      track.duration = updateDto.duration;
    }
    if (updateDto.artistId !== undefined) {
      track.artistId = updateDto.artistId ?? null;
    }
    if (updateDto.albumId !== undefined) {
      track.albumId = updateDto.albumId ?? null;
    }
    return track;
  }

  delete(id: string) {
    const deletedTrack = this.findOne(id);

    this.tracks = this.tracks.filter((track) => track.id !== id);
    this.favoritesService.removeTrack(id);

    return deletedTrack;
  }

  removeArtistFromTracks(id: string) {
    this.tracks = this.tracks.map((track) =>
      track.artistId === id ? { ...track, artistId: null } : track,
    );
  }

  removeAlbumFromTracks(albumId: string) {
    this.tracks = this.tracks.map((track) =>
      track.albumId === albumId ? { ...track, albumId: null } : track,
    );
  }
}
