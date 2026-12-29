import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
import { PasswordHasher } from '@nestjs/authentication';
export declare class AppService {
    private readonly userModel;
    private readonly passwordHasher;
    constructor(userModel: Model<User>, passwordHasher: PasswordHasher);
    register(data: any): Promise<import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    login(data: any): Promise<"User not found" | "Wrong data" | "Logged in successfully">;
}
