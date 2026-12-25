import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User ,UserDocument } from './schema/user.module.js';

@Injectable()
export class UserRepository {
    constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>) {}

    create(data: Pick<User, 'name' | 'email' | 'password'>): Promise<UserDocument> {
        return this.userModel.create(data);
    }

    findAll() {
        return this.userModel.find()
    }

    findById(id: string) {
        return this.userModel.findById(id);
    }

    // Filtering by authorId stops users editing other people's posts
    updateData(id: string, data: Partial<Pick<User, 'name' | 'email' | 'password'>>) {
        return this.userModel
        .findOneAndUpdate(
            { _id: id},
            { $set: data },
            { returnDocument: 'after', runValidators: true },
        )
    }

    deleteOwned(id: string) {
        return this.userModel.findOneAndDelete({ _id: id });
    }
}