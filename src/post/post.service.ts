import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { isValidObjectId, Types } from 'mongoose';
import { CreatePostDto } from './dto/create-post.dto.js';
import  {UpdatePostDto}  from './dto/update-post.dto.js';
import { PostRepository } from './post.repository.js'; 

@Injectable()
export class PostService {
  constructor(private readonly postRepository: PostRepository) {}

  create(authorId: string, { title, content }: CreatePostDto) {
    return this.postRepository.create({
      authorId: new Types.ObjectId(authorId),
      title,
      content,
    });
  }

  findAll() {
    return this.postRepository.findAll();
  }

  async findOne(id: string) {
    this.assertValidId(id);
    return this.orNotFound(await this.postRepository.findById(id));
  }

  async update(id: string, authorId: string, { title, content }: UpdatePostDto) {
    this.assertValidId(id);
    const changes = {
      ...(title !== undefined && { title }),
      ...(content !== undefined && { content }),
    };
    return this.orNotFound(await this.postRepository.updateOwned(id, authorId, changes));
  }

  async remove(id: string) {
    this.assertValidId(id);
    this.orNotFound(await this.postRepository.deleteOwned(id));
    return { message: 'Post deleted' };
  }

  private assertValidId(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('Invalid post id');
  }

  private orNotFound<T>(post: T | null): T {
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }
}