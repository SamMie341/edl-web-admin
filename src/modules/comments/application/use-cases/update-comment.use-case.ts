import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import * as commentRepositoryInterface from '../../domain/repositories/comment.repository.interface.js';
import { UpdateCommentDto } from '../dtos/update-comment.dto.js';

@Injectable()
export class UpdateCommentUseCase {
    constructor(
        @Inject(commentRepositoryInterface.COMMENT_REPOSITORY)
        private readonly repo: commentRepositoryInterface.ICommentRepository,
    ) {}

    async execute(id: number, dto: UpdateCommentDto) {
        const existing = await this.repo.findById(id);
        if (!existing) throw new NotFoundException('ບໍ່ພົບຂໍ້ມູນຄຳຄິດເຫັນ');

        return this.repo.update(id, dto);
    }
}
