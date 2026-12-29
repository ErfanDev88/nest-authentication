import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
import { PasswordHasher } from '@nestjs/authentication';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AppService {
  constructor(
    @InjectModel(User.name) private readonly userModel:Model<User>,
    private readonly passwordHasher: PasswordHasher,
    private readonly jwtService: JwtService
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

    const payload = { id: exist.id }
    const token = await this.jwtService.sign(payload)
    return token
  }

  async profile(req: any){
    const user = await this.userModel.findById(req.user);
    return user
  }
}
