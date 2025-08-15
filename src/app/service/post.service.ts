import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePostDto } from '../dtos/createPost.dto';
import { Post } from '../schemas/post.schema';

@Injectable()
export class PostService {
    constructor(@InjectModel(Post.name) private postModel: Model<Post>) { }

    async createPost(data: CreatePostDto) {
        return await this.postModel.create({ ...data, likeCount: 0 });
    }

    async likePost(postId: string) {
        return await this.postModel.findByIdAndUpdate(
            postId,
            { $inc: { likeCount: 1 } },
            { new: true }
        );
    }

    async getPostById(postId: string) {
        return await this.postModel.findById(postId);
    }
}
