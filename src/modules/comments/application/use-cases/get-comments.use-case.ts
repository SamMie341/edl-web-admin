import { Inject, Injectable } from '@nestjs/common';
import * as commentRepositoryInterface from '../../domain/repositories/comment.repository.interface.js';

@Injectable()
export class GetCommentsUseCase {
    constructor(
        @Inject(commentRepositoryInterface.COMMENT_REPOSITORY)
        private readonly repo: commentRepositoryInterface.ICommentRepository,
    ) {}

    async execute(search?: string, page: number = 1, limit: number = 10) {
        const validPage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
        const validLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 10;
        return this.repo.findAll(search, validPage, validLimit);
    }
}
