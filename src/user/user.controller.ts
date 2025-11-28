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
  findAll() {
    return this.UserService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid user id');

    const user = this.UserService.findOne(id);

    if (!user) throw new NotFoundException('User not found');

    return this.UserService.removePassword(user);
  }

  @Post()
  create(@Body() user: CreateUserDto) {
    if (!user.login || !user.password) {
      throw new BadRequestException('Body does not contain required fields');
    }
    const newUser = this.UserService.create(user);
    return this.UserService.removePassword(newUser);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() userUpdate: UpdatePasswordDto) {
    if (!isUUID(id)) throw new BadRequestException('Invalid user id');

    const updatedUser = this.UserService.update(id, userUpdate);

    if (!updatedUser.user && !updatedUser.error) {
      throw new NotFoundException('User not found');
    }
    if (updatedUser.error === 'wrong password') {
      throw new ForbiddenException('Old password is wrong');
    }

    return updatedUser;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: string) {
    if (!isUUID(id)) throw new BadRequestException('Invalid user id');

    const deletedUser = this.UserService.delete(id);

    if (!deletedUser) throw new NotFoundException('User not found');
  }
}
