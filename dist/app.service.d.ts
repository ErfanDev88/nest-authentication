import { User } from './schema/user.schema.js';
import { Model } from 'mongoose';
export declare class AppService {
    private readonly userModel;
    constructor(userModel: Model<User>);
    register(data: any): Promise<import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
}
