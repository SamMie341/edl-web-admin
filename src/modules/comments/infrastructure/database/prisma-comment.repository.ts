import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../core/database/prisma.service.js';
import { Comment, Prisma } from '../../../../generated/prisma/client.js';
import {
    CreateCommentData,
    ICommentRepository,
    PaginatedComments,
    UpdateCommentData,
} from '../../domain/repositories/comment.repository.interface.js';

@Injectable()
export class PrismaCommentRepository implements ICommentRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findAll(search?: string, page: number = 1, limit: number = 10): Promise<PaginatedComments> {
        const skip = (page - 1) * limit;
        const trimmedSearch = search?.trim();
        const where: Prisma.CommentWhereInput | undefined = trimmedSearch
            ? {
                OR: [
                    { name: { contains: trimmedSearch, mode: 'insensitive' } },
                    { sirname: { contains: trimmedSearch, mode: 'insensitive' } },
                    { telephone: { contains: trimmedSearch, mode: 'insensitive' } },
                    { comment: { contains: trimmedSearch, mode: 'insensitive' } },
                ],
            }
            : undefined;

        const [data, total] = await Promise.all([
            this.prisma.comment.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.comment.count({ where }),
        ]);

        return {
            data,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findById(id: number): Promise<Comment | null> {
        return this.prisma.comment.findUnique({
            where: { id },
        });
    }

    async create(data: CreateCommentData): Promise<Comment> {
        return this.prisma.comment.create({ data });
    }

    async update(id: number, data: UpdateCommentData): Promise<Comment> {
        return this.prisma.comment.update({
            where: { id },
            data,
        });
    }

    async delete(id: number): Promise<Comment> {
        return this.prisma.comment.delete({
            where: { id },
        });
    }
}
