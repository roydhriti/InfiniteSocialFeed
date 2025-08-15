import { Schema, model, Document } from 'mongoose';

export interface Post extends Document {
    authorId: string;
    mediaUrl: string;
    caption?: string;
    tags: string[];
    likeCount: number;
    createdAt: Date;
    updatedAt: Date;
}

const PostSchema = new Schema<Post>(
    {
        authorId: { type: String, required: true },
        mediaUrl: { type: String, required: true },
        caption: { type: String },
        tags: { type: [String], default: [] },
        likeCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

export const PostModel = model<Post>('Post', PostSchema);
export { PostSchema };
