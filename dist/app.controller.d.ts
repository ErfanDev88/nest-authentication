import { AppService } from './app.service.js';
import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
import { type Request } from 'express';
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
    login(data: any): Promise<string>;
    profile(req: Request): Promise<(import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
