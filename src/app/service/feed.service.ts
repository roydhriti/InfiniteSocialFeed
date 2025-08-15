import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Post } from "../model/postModel";

@Injectable()
export class FeedService {
    constructor(
        @InjectModel('Post') private readonly postModel: Model<Post>,
    ) { }

    async getFeed(page: number = 1, limit: number = 10) {
        const skip = (page - 1) * limit;

        const posts = await this.postModel
            .find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .exec();

        const total = await this.postModel.countDocuments();

        return {
            data: posts,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
        };
    }
}