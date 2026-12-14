import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

const trimString = ({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value;

export class CreateCommentDto {
    @Transform(trimString)
    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    name: string;

    @Transform(trimString)
    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    sirname: string;

    @Transform(trimString)
    @IsNotEmpty()
    @IsString()
    @MaxLength(30)
    telephone: string;

    @Transform(trimString)
    @IsNotEmpty()
    @IsString()
    @MaxLength(2000)
    comment: string;
}
