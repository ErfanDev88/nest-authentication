import { AppService } from './app.service.js';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
export declare class AppController {
    private readonly appService;
    private readonly userModel;
    constructor(appService: AppService, userModel: Model<User>);
    register(data: any): Promise<import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    login(data: any): Promise<"User not found" | "Wrong data" | "Logged in successfully">;
}
