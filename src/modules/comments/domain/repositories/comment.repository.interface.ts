import { Comment } from '../../../../generated/prisma/client.js';

export const COMMENT_REPOSITORY = 'COMMENT_REPOSITORY';

export interface CreateCommentData {
    name: string;
    sirname: string;
    telephone: string;
    comment: string;
}

export interface UpdateCommentData {
    name?: string;
    sirname?: string;
    telephone?: string;
    comment?: string;
}

export interface PaginatedComments {
    data: Comment[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface ICommentRepository {
    findAll(search?: string, page?: number, limit?: number): Promise<PaginatedComments>;
    findById(id: number): Promise<Comment | null>;
    create(data: CreateCommentData): Promise<Comment>;
    update(id: number, data: UpdateCommentData): Promise<Comment>;
    delete(id: number): Promise<Comment>;
}
