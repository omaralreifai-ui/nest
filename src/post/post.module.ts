import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Post, PostSchema } from './schema/post.module.js'; 
import { PostController } from './post.controller.js';
import { PostRepository } from './post.repository.js'; 
import { PostService } from './post.service.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: Post.name, schema: PostSchema }])],
  controllers: [PostController],
  providers: [PostService, PostRepository],
})
export class PostModule {}