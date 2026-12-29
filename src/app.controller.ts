import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service.js';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
import { AuthGuard } from './guards/auth.guard.js';
import { type Request } from 'express';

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

  @UseGuards(AuthGuard)
  @Get("/profile")
  async profile(@Req() req:Request){
    return this.appService.profile(req)
  }

}
