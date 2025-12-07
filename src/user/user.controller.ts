import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { isUUID } from 'class-validator';

@Controller('user')
export class UserController {
  constructor(private readonly UserService: UserService) {}

  @Get()
  async findAll() {
    const users = await this.UserService.findAll();
    return users.map((user) => this.UserService.removePassword(user));
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid user id');

    const user = await this.UserService.findOne(id);

    if (!user) throw new NotFoundException('User not found');

    return this.UserService.removePassword(user);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() user: CreateUserDto) {
    if (!user.login || !user.password) {
      throw new BadRequestException('Body does not contain required fields');
    }
    const newUser = await this.UserService.create(user);
    return this.UserService.removePassword(newUser);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() userUpdate: UpdatePasswordDto) {
    if (!isUUID(id)) throw new BadRequestException('Invalid user id');

    if (!userUpdate || !userUpdate.oldPassword || !userUpdate.newPassword) {
      throw new BadRequestException('Body does not contain required fields');
    }

    const updatedUser = await this.UserService.update(id, userUpdate);

    if (!updatedUser) throw new NotFoundException('User not found');

    if (updatedUser === 'wrong password') {
      throw new ForbiddenException('Old password is wrong');
    }

    return this.UserService.removePassword(updatedUser);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid user id');

    const deletedUser = await this.UserService.delete(id);

    if (!deletedUser) throw new NotFoundException('User not found');
  }
}
