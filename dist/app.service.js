var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
import { PasswordHasher } from '@nestjs/authentication';
import { JwtService } from '@nestjs/jwt';
let AppService = class AppService {
    userModel;
    passwordHasher;
    jwtService;
    constructor(userModel, passwordHasher, jwtService) {
        this.userModel = userModel;
        this.passwordHasher = passwordHasher;
        this.jwtService = jwtService;
    }
    async register(data) {
        const user = await this.userModel.create(data);
        return user;
    }
    async login(data) {
        const exist = await this.userModel.findOne({ username: data.username });
        if (!exist)
            return "User not found";
        const checkPassword = await this.passwordHasher.verify(data.password, exist.password);
        if (!checkPassword)
            return "Wrong data";
        const payload = { id: exist.id };
        const token = await this.jwtService.sign(payload);
        return token;
    }
    async profile(req) {
        const user = await this.userModel.findById(req.user);
        return user;
    }
};
AppService = __decorate([
    Injectable(),
    __param(0, InjectModel(User.name)),
    __metadata("design:paramtypes", [Model,
        PasswordHasher,
        JwtService])
], AppService);
export { AppService };
//# sourceMappingURL=app.service.js.map