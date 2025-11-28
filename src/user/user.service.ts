import { Injectable } from '@nestjs/common';
import { User } from './user.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { v4 as uuidv4 } from 'uuid';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Injectable()
export class UserService {
  private users: User[] = [];

  findAll() {
    return this.users;
  }

  findOne(id: string) {
    const user = this.users.find((user) => user.id === id);
    return user;
  }

  create(userDto: CreateUserDto) {
    const time = Date.now();

    const newUser: User = {
      id: uuidv4(),
      version: 1,
      createdAt: time,
      updatedAt: time,
      ...userDto,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(id: string, updateDto: UpdatePasswordDto) {
    const user = this.findOne(id);
    if (!user) return null;

    if (user.password !== updateDto.oldPassword) {
      return 'wrong password';
    }

    user.password = updateDto.newPassword;
    user.version += 1;
    user.updatedAt = Date.now();

    return user;
  }

  delete(id: string) {
    const deletedUser = this.findOne(id);

    this.users = this.users.filter((user) => user.id !== id);
    return deletedUser;
  }

  removePassword(user: User) {
    if (!user) return null;
    const userNoPassword = { ...user };
    delete userNoPassword.password;
    return userNoPassword;
  }
}
