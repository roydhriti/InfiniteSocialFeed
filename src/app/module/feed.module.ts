import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { FeedController } from "../controller/feed.controller";
import { FeedService } from "../service/feed.service";
import { PostSchema } from '../model/postModel';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: 'Post', schema: PostSchema }]),
    ],
    controllers: [FeedController],
    providers: [FeedService],
})
export class FeedModule { }