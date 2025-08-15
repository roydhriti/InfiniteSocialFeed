import { Controller, Get, Query } from "@nestjs/common";
import { FeedService } from "../service/feed.service";

@Controller('feed')
export class FeedController {
    constructor(private readonly feedService: FeedService) { }

    @Get()
    async getFeed(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
    ) {
        return this.feedService.getFeed(Number(page), Number(limit));
    }
}