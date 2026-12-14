import { Module } from '@nestjs/common';
import { PrismaModule } from '../../core/database/prisma.module.js';
import { CreateCommentUseCase } from './application/use-cases/create-comment.use-case.js';
import { DeleteCommentUseCase } from './application/use-cases/delete-comment.use-case.js';
import { GetCommentByIdUseCase } from './application/use-cases/get-comment-by-id.use-case.js';
import { GetCommentsUseCase } from './application/use-cases/get-comments.use-case.js';
import { UpdateCommentUseCase } from './application/use-cases/update-comment.use-case.js';
import { COMMENT_REPOSITORY } from './domain/repositories/comment.repository.interface.js';
import { PrismaCommentRepository } from './infrastructure/database/prisma-comment.repository.js';
import { CommentsController } from './presentation/comments.controller.js';

@Module({
    imports: [PrismaModule],
    controllers: [CommentsController],
    providers: [
        CreateCommentUseCase,
        GetCommentsUseCase,
        GetCommentByIdUseCase,
        UpdateCommentUseCase,
        DeleteCommentUseCase,
        {
            provide: COMMENT_REPOSITORY,
            useClass: PrismaCommentRepository,
        },
    ],
})
export class CommentsModule {}
