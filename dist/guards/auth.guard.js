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
import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "../schema/user.schema.js";
import { Model } from "mongoose";
let AuthGuard = class AuthGuard {
    jwtService;
    userModel;
    constructor(jwtService, userModel) {
        this.jwtService = jwtService;
        this.userModel = userModel;
    }
    async canActivate(context) {
        try {
            const request = context.switchToHttp().getRequest();
            const token = request.headers["token"];
            const payload = this.jwtService.verify(token);
            const exist = await this.userModel.findById(payload.id);
            if (!exist)
                return false;
            request.user = exist.id;
            return true;
        }
        catch (error) {
            return false;
        }
    }
};
AuthGuard = __decorate([
    Injectable(),
    __param(1, InjectModel(User.name)),
    __metadata("design:paramtypes", [JwtService,
        Model])
], AuthGuard);
export { AuthGuard };
//# sourceMappingURL=auth.guard.js.map