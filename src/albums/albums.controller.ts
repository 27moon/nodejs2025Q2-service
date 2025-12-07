import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { AlbumsService } from './albums.service';
import { isUUID } from 'class-validator';
import { CreateAlbumDto } from './dto/create-album.dto';

@Controller('album')
export class AlbumsController {
  constructor(private readonly AlbumsService: AlbumsService) {}

  @Get()
  async findAll() {
    return await this.AlbumsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid album id');

    const track = await this.AlbumsService.findOne(id);

    if (!track) throw new NotFoundException('Album not found');

    return track;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() album: CreateAlbumDto) {
    if (!album.name || !album.year) {
      throw new BadRequestException('Body does not contain required fields');
    }

    const newAlbum = await this.AlbumsService.create(album);
    return newAlbum;
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body()
    updateDto: CreateAlbumDto,
  ) {
    if (!isUUID(id)) throw new BadRequestException('Invalid album id');

    if (
      (updateDto.name !== undefined && typeof updateDto.name !== 'string') ||
      (updateDto.year !== undefined && typeof updateDto.year !== 'number') ||
      (updateDto.artistId !== undefined && typeof updateDto.name !== 'string')
    ) {
      throw new BadRequestException('Invalid dto format');
    }

    const updatedAlbum = await this.AlbumsService.update(id, updateDto);

    if (!updatedAlbum) throw new NotFoundException('Album not found');

    return updatedAlbum;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid album id');

    const deletedAlbum = await this.AlbumsService.delete(id);

    if (!deletedAlbum) throw new NotFoundException('Album not found');
  }
}
