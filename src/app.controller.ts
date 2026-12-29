import { Body, Controller, Post } from '@nestjs/common';
import { AppService } from './app.service.js';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';

@Controller("auth")
export class AppController {
  constructor(
    private readonly appService: AppService,
    @InjectModel(User.name) private readonly userModel:Model<User>
  ) {}

  @Post("/register")
  async register(@Body() data:any) {
    return this.appService.register(data);
  }

  @Post("/login")
  async login(@Body() data:any) {
    return this.appService.login(data);
  }
}
