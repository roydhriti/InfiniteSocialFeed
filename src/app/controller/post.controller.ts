import { Controller, Post as HttpPost, Body, Param, UsePipes, ValidationPipe } from '@nestjs/common';
import { PostService } from '../service/post.service';
import { CreatePostDto } from '../dtos/createPost.dto';


@Controller('posts')
export class PostController {
    constructor(private readonly postService: PostService) { }

    @HttpPost('create')
    @UsePipes(new ValidationPipe({ whitelist: true }))
    async create(@Body() body: CreatePostDto) {
        return this.postService.createPost(body);
    }

    @HttpPost(':id/like')
    async like(@Param('id') id: string) {
        return this.postService.likePost(id);
    }
}
