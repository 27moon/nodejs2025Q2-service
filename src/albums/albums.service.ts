import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { CreateAlbumDto } from './dto/create-album.dto';
import { v4 as uuidv4 } from 'uuid';
import { TracksService } from '../tracks/tracks.service';
import { FavoritesService } from 'src/favorites/favorites.service';
import { AlbumEntity } from './entity/album.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class AlbumsService {
  constructor(
    @Inject(forwardRef(() => TracksService))
    private readonly tracksService: TracksService,
    @Inject(forwardRef(() => FavoritesService))
    private readonly favoritesService: FavoritesService,
    @InjectRepository(AlbumEntity)
    private readonly albumRepository: Repository<AlbumEntity>,
  ) {}

  findAll() {
    return this.albumRepository.find();
  }

  findOne(id: string) {
    const album = this.albumRepository.findOneBy({ id });
    return album;
  }

  async create(albumDto: CreateAlbumDto) {
    const newAlbum = this.albumRepository.create({
      id: uuidv4(),
      name: albumDto.name,
      year: albumDto.year,
      artistId: albumDto.artistId ?? null,
    });

    await this.albumRepository.save(newAlbum);
    return newAlbum;
  }

  async update(id: string, updateDto: CreateAlbumDto) {
    const album = await this.albumRepository.findOneBy({ id });
    if (!album) return null;

    album.name = updateDto.name;
    album.year = updateDto.year;
    album.artistId = updateDto.artistId;

    await this.albumRepository.save(album);
    return album;
  }

  async delete(id: string) {
    const deletedAlbum = await this.albumRepository.findOneBy({ id });
    if (!deletedAlbum) return null;

    await this.tracksService.removeAlbumFromTracks(id);
    await this.favoritesService.removeAlbum(id);

    await this.albumRepository.remove(deletedAlbum);

    return deletedAlbum;
  }

  async removeArtistFromAlbums(id: string) {
    const albums = await this.albumRepository.find();

    for (const album of albums) {
      if (album.artistId === id) {
        album.artistId = null;
        await this.albumRepository.save(album);
      }
    }
  }
}
