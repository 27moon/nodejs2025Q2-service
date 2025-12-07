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
import { TracksService } from './tracks.service';
import { isUUID } from 'class-validator';
import { CreateTrackDto } from './dto/create-track.dto';

@Controller('track')
export class TracksController {
  constructor(private readonly TracksService: TracksService) {}

  @Get()
  async findAll() {
    return await this.TracksService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid track id');

    const track = await this.TracksService.findOne(id);

    if (!track) throw new NotFoundException('Track not found');

    return track;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() track: CreateTrackDto) {
    if (!track.name || !track.duration) {
      throw new BadRequestException('Body does not contain required fields');
    }

    const newTrack = await this.TracksService.create(track);
    return newTrack;
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body()
    updateDto: Partial<CreateTrackDto>,
  ) {
    if (!isUUID(id)) throw new BadRequestException('Invalid track id');

    if (
      (updateDto.name !== undefined && typeof updateDto.name !== 'string') ||
      (updateDto.duration !== undefined &&
        typeof updateDto.duration !== 'number') ||
      (updateDto.artistId !== undefined &&
        updateDto.artistId !== null &&
        typeof updateDto.artistId !== 'string') ||
      (updateDto.albumId !== undefined &&
        updateDto.albumId !== null &&
        typeof updateDto.albumId !== 'string')
    ) {
      throw new BadRequestException('Invalid dto format');
    }

    const updatedTrack = await this.TracksService.update(id, updateDto);

    if (!updatedTrack) throw new NotFoundException('Track not found');

    return updatedTrack;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid track id');

    const deletedTrack = await this.TracksService.delete(id);

    if (!deletedTrack) throw new NotFoundException('Track not found');
  }
}
