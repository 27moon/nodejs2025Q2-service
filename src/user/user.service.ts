import { Injectable } from '@nestjs/common';
import { User } from './user.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { v4 as uuidv4 } from 'uuid';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entity/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async findAll() {
    return this.userRepository.find();
  }

  async findOne(id: string) {
    return this.userRepository.findOneBy({ id });
  }

  async create(userDto: CreateUserDto) {
    const time = Date.now();

    const newUser = this.userRepository.create({
      id: uuidv4(),
      version: 1,
      createdAt: time,
      updatedAt: time,
      login: userDto.login,
      password: String(userDto.password),
    });

    await this.userRepository.save(newUser);
    return newUser;
  }

  async update(id: string, updateDto: UpdatePasswordDto) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) return null;

    if (user.password !== updateDto.oldPassword) {
      return 'wrong password';
    }

    user.password = updateDto.newPassword;
    user.version += 1;
    user.updatedAt = Date.now();

    await this.userRepository.save(user);
    return user;
  }

  async delete(id: string) {
    const deletedUser = await this.userRepository.findOneBy({ id });
    if (!deletedUser) return null;

    await this.userRepository.remove(deletedUser);
    return deletedUser;
  }

  removePassword(user: User) {
    if (!user) return null;
    const userNoPassword = { ...user };
    delete userNoPassword.password;

    userNoPassword.createdAt = Number(userNoPassword.createdAt);
    userNoPassword.updatedAt = Number(userNoPassword.updatedAt);

    return userNoPassword;
  }
}
