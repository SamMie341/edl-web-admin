import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import * as commentRepositoryInterface from '../../domain/repositories/comment.repository.interface.js';

@Injectable()
export class GetCommentByIdUseCase {
    constructor(
        @Inject(commentRepositoryInterface.COMMENT_REPOSITORY)
        private readonly repo: commentRepositoryInterface.ICommentRepository,
    ) {}

    async execute(id: number) {
        const data = await this.repo.findById(id);
        if (!data) throw new NotFoundException('ບໍ່ພົບຂໍ້ມູນຄຳຄິດເຫັນ');
        return data;
    }
}
