import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes, Types } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true }) // handles createdAt and updatedAt
export class User {
    @Prop({ type: String, required: true, trim: true })
    name: string;

    @Prop({ type: String, required: true, unique: true, trim: true })
    email: string;

    @Prop({ type: String, required: true, minlength: 6 })
    password: string;

    @Prop({ type: Date, default: Date.now })
    createdAt: Date;

    @Prop({ type: Date })
    updatedAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);