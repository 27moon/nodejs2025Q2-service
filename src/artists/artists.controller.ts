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
import { ArtistsService } from './artists.service';
import { isUUID } from 'class-validator';
import { CreateArtistDto } from './dto/create-artist.dto';

@Controller('artist')
export class ArtistsController {
  constructor(private readonly ArtistsService: ArtistsService) {}

  @Get()
  async findAll() {
    return await this.ArtistsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid artist id');

    const artist = await this.ArtistsService.findOne(id);

    if (!artist) throw new NotFoundException('Artist not found');

    return artist;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() artist: CreateArtistDto) {
    if (!artist.name || !artist.grammy) {
      throw new BadRequestException('Body does not contain required fields');
    }

    const newArtist = await this.ArtistsService.create(artist);
    return newArtist;
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body()
    updateDto: CreateArtistDto,
  ) {
    if (!isUUID(id)) throw new BadRequestException('Invalid artist id');

    if (
      (updateDto.name !== undefined && typeof updateDto.name !== 'string') ||
      (updateDto.grammy !== undefined && typeof updateDto.grammy !== 'boolean')
    ) {
      throw new BadRequestException('Invalid dto format');
    }

    const updatedArtist = await this.ArtistsService.update(id, updateDto);

    if (!updatedArtist) throw new NotFoundException('Artist not found');

    return updatedArtist;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid artist id');

    const deletedArtist = await this.ArtistsService.delete(id);

    if (!deletedArtist) throw new NotFoundException('Artist not found');
  }
}
