import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
import { PasswordHasher } from '@nestjs/authentication';

@Injectable()
export class AppService {
  constructor(
    @InjectModel(User.name) private readonly userModel:Model<User>,
    private readonly passwordHasher: PasswordHasher
  ){}

  async register(data: any) {
    const user = await this.userModel.create(data)
    return user;
  }

  async login(data: any) {
    const exist = await this.userModel.findOne({username: data.username})
    if(!exist) return "User not found"
    const checkPassword = await this.passwordHasher.verify(data.password, exist.password)
    if(!checkPassword) return "Wrong data"

    return "Logged in successfully"
  }
}
