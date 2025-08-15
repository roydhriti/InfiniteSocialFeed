import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Post extends Document {
    @Prop({ required: true }) authorId!: string;
    @Prop({ required: true }) mediaUrl!: string;
    @Prop() caption?: string;
    @Prop({ type: [String], default: [] }) tags!: string[];
    @Prop({ default: 0 }) likeCount!: number;
}

export const PostSchema = SchemaFactory.createForClass(Post);
