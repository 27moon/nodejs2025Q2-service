import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AlbumEntity } from 'src/albums/entity/album.entity';
import { ArtistEntity } from 'src/artists/entity/artist.entity';
import { FavoriteEntity } from 'src/favorites/entity/favorites.entity';
import { TrackEntity } from 'src/tracks/entity/track.entity';
import { UserEntity } from 'src/user/entity/user.entity';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: Number(process.env.DATABASE_PORT) || 5432,
  username: String(process.env.DATABASE_USER),
  password: String(process.env.DATABASE_PASSWORD),
  database: process.env.DATABASE_NAME || 'home_library',
  entities: [
    UserEntity,
    TrackEntity,
    FavoriteEntity,
    ArtistEntity,
    AlbumEntity,
  ],
  synchronize: true,
};
