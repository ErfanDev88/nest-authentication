import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type userDocument = HydratedDocument<User>

@Schema()
export class User{
    @Prop({required:true, unique:true, type:String})
    username:string;

    @Prop({required:true, type:String})
    password:string;
}

export const userSchema = SchemaFactory.createForClass(User)