import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectModel } from "@nestjs/mongoose";
import { Observable } from "rxjs";
import { User } from "../schema/user.schema.js";
import { Model } from "mongoose";

@Injectable()
export class AuthGuard implements CanActivate{
    constructor(
        private readonly jwtService: JwtService,
        @InjectModel(User.name) private readonly userModel:Model<User>
    ){}
    async canActivate(context: ExecutionContext): Promise<boolean> {
        try {
            const request = context.switchToHttp().getRequest()
            const token = request.headers["token"]
            const payload = this.jwtService.verify(token)
            const exist = await this.userModel.findById(payload.id)
            if(!exist) return false;
            request.user = exist.id
            return true
        } catch (error) {
            return false;
        }
    }
}