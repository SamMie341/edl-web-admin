import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Put,
    Query,
    UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { RequirePermission } from '../../../core/decorators/permissions.decorator.js';
import { Public } from '../../../core/decorators/public.decorator.js';
import { JwtAuthGuard } from '../../auth/presentation/guards/jwt-auth.guard.js';
import { PermissionsGuard } from '../../auth/presentation/guards/permissions.guard.js';
import { CreateCommentDto } from '../application/dtos/create-comment.dto.js';
import { UpdateCommentDto } from '../application/dtos/update-comment.dto.js';
import { CreateCommentUseCase } from '../application/use-cases/create-comment.use-case.js';
import { DeleteCommentUseCase } from '../application/use-cases/delete-comment.use-case.js';
import { GetCommentByIdUseCase } from '../application/use-cases/get-comment-by-id.use-case.js';
import { GetCommentsUseCase } from '../application/use-cases/get-comments.use-case.js';
import { UpdateCommentUseCase } from '../application/use-cases/update-comment.use-case.js';

@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('comments')
export class CommentsController {
    constructor(
        private readonly createUseCase: CreateCommentUseCase,
        private readonly getCommentsUseCase: GetCommentsUseCase,
        private readonly getByIdUseCase: GetCommentByIdUseCase,
        private readonly updateUseCase: UpdateCommentUseCase,
        private readonly deleteUseCase: DeleteCommentUseCase,
    ) {}

    @Public()
    @Throttle({ default: { limit: 10, ttl: 60_000 } })
    @Post()
    create(@Body() dto: CreateCommentDto) {
        return this.createUseCase.execute(dto);
    }

    @Get()
    @RequirePermission('COMMENTS', 'READ')
    findAll(
        @Query('search') search?: string,
        @Query('page') page?: string,
        @Query('limit') limit?: string,
    ) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const limitNum = limit ? parseInt(limit, 10) : 10;
        return this.getCommentsUseCase.execute(search, pageNum, limitNum);
    }

    @Get(':id')
    @RequirePermission('COMMENTS', 'READ')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.getByIdUseCase.execute(id);
    }

    @Put(':id')
    @RequirePermission('COMMENTS', 'UPDATE')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCommentDto) {
        return this.updateUseCase.execute(id, dto);
    }

    @Delete(':id')
    @RequirePermission('COMMENTS', 'DELETE')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.deleteUseCase.execute(id);
    }
}
