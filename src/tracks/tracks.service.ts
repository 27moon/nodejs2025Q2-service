import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { Track } from './track.interface';
import { CreateTrackDto } from './dto/create-track.dto';
import { v4 as uuidv4 } from 'uuid';
import { FavoritesService } from '../favorites/favorites.service';
import { InjectRepository } from '@nestjs/typeorm';
import { TrackEntity } from './entity/track.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TracksService {
  constructor(
    @Inject(forwardRef(() => FavoritesService))
    private readonly favoritesService: FavoritesService,

    @InjectRepository(TrackEntity)
    private trackRepository: Repository<TrackEntity>,
  ) {}

  findAll() {
    return this.trackRepository.find();
  }

  findOne(id: string) {
    const track = this.trackRepository.findOneBy({ id });
    return track;
  }

  async create(dto: CreateTrackDto) {
    const newTrack: Track = this.trackRepository.create({
      id: uuidv4(),
      name: dto.name,
      duration: dto.duration,
      artistId: dto.artistId ?? null,
      albumId: dto.albumId ?? null,
    });

    await this.trackRepository.save(newTrack);
    return newTrack;
  }

  async update(id: string, updateDto: Partial<CreateTrackDto>) {
    const track = await this.trackRepository.findOneBy({ id });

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
    await this.trackRepository.save(track);

    return track;
  }

  async delete(id: string) {
    const deletedTrack = await this.trackRepository.findOneBy({ id });
    if (!deletedTrack) return null;

    await this.trackRepository.delete(id);
    return deletedTrack;
  }

  async removeArtistFromTracks(id: string) {
    const tracks = await this.trackRepository.find();

    for (const track of tracks) {
      if (track.artistId === id) {
        track.artistId = null;
        await this.trackRepository.save(track);
      }
    }
  }

  async removeAlbumFromTracks(albumId: string) {
    const tracks = await this.trackRepository.find();

    for (const track of tracks) {
      if (track.albumId === albumId) {
        track.albumId = null;
        await this.trackRepository.save(track);
      }
    }
  }
}
