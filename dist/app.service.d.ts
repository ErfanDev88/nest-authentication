import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
import { PasswordHasher } from '@nestjs/authentication';
import { JwtService } from '@nestjs/jwt';
export declare class AppService {
    private readonly userModel;
    private readonly passwordHasher;
    private readonly jwtService;
    constructor(userModel: Model<User>, passwordHasher: PasswordHasher, jwtService: JwtService);
    register(data: any): Promise<import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    login(data: any): Promise<string>;
    profile(req: any): Promise<(import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
