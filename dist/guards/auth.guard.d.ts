import { CanActivate, ExecutionContext } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { User } from "../schema/user.schema.js";
import { Model } from "mongoose";
export declare class AuthGuard implements CanActivate {
    private readonly jwtService;
    private readonly userModel;
    constructor(jwtService: JwtService, userModel: Model<User>);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
