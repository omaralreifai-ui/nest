import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './schema/post.module.js';

@Injectable()
export class PostRepository {
  constructor(@InjectModel(Post.name) private readonly postModel: Model<Post>) {}

  create(data: Pick<Post, 'authorId' | 'title' | 'content'>): Promise<PostDocument> {
    return this.postModel.create(data);
  }

  findAll(page = 1, limit = 20) {
    return this.postModel
      .find()
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()
      .exec();
  }

  findById(id: string) {
    return this.postModel.findById(id).lean().exec();
  }

  
  updateOwned(id: string, authorId: string, data: Partial<Pick<Post, 'title' | 'content'>>) {
    return this.postModel
      .findOneAndUpdate(
        { _id: id, authorId },
        { $set: data },
        { returnDocument: 'after', runValidators: true },
      )
      .exec();
  }

  deleteOwned(id: string) {
    return this.postModel.findOneAndDelete({ _id: id }).exec();
  }
}