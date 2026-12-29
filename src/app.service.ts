import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class AppService {
  constructor(
    @InjectModel(User.name) private readonly userModel:Model<User> 
  ){}

  async register(data: any) {
    const user = await this.userModel.create(data)
    return user;
  }
}
