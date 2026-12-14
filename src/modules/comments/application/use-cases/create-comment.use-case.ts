import { Inject, Injectable } from '@nestjs/common';
import * as commentRepositoryInterface from '../../domain/repositories/comment.repository.interface.js';
import { CreateCommentDto } from '../dtos/create-comment.dto.js';

@Injectable()
export class CreateCommentUseCase {
    constructor(
        @Inject(commentRepositoryInterface.COMMENT_REPOSITORY)
        private readonly repo: commentRepositoryInterface.ICommentRepository,
    ) {}

    async execute(dto: CreateCommentDto) {
        return this.repo.create({
            name: dto.name,
            sirname: dto.sirname,
            telephone: dto.telephone,
            comment: dto.comment,
        });
    }
}
