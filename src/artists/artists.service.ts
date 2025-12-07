import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { CreateArtistDto } from './dto/create-artist.dto';
import { v4 as uuidv4 } from 'uuid';
import { TracksService } from '../tracks/tracks.service';
import { AlbumsService } from '../albums/albums.service';
import { FavoritesService } from '../favorites/favorites.service';
import { InjectRepository } from '@nestjs/typeorm';
import { ArtistEntity } from './entity/artist.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ArtistsService {
  constructor(
    @Inject(forwardRef(() => FavoritesService))
    private readonly favoritesService: FavoritesService,
    @Inject(forwardRef(() => AlbumsService))
    private readonly albumsService: AlbumsService,
    @Inject(forwardRef(() => TracksService))
    private readonly tracksService: TracksService,
    @InjectRepository(ArtistEntity)
    private readonly artistRepository: Repository<ArtistEntity>,
  ) {}

  findAll() {
    return this.artistRepository.find();
  }

  findOne(id: string) {
    return this.artistRepository.findOneBy({ id });
  }

  async create(artistDto: CreateArtistDto) {
    const newArtist = this.artistRepository.create({
      id: uuidv4(),
      name: artistDto.name,
      grammy: artistDto.grammy,
    });

    await this.artistRepository.save(newArtist);
    return newArtist;
  }

  async update(id: string, updateDto: CreateArtistDto) {
    const artist = await this.artistRepository.findOneBy({ id });
    if (!artist) return null;

    artist.name = updateDto.name;
    artist.grammy = updateDto.grammy;

    await this.artistRepository.save(artist);
    return artist;
  }

  async delete(id: string) {
    const deletedArtist = await this.artistRepository.findOneBy({ id });
    if (!deletedArtist) return null;

    await this.tracksService.removeArtistFromTracks(id);
    await this.albumsService.removeArtistFromAlbums(id);
    await this.favoritesService.removeArtist(id);

    await this.artistRepository.remove(deletedArtist);

    return deletedArtist;
  }
}
