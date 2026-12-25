import { IsEmail, isEmail, IsNotEmpty, isNotEmpty, IsNumber, IsString, Length } from "class-validator";
export class CreatePostDto {
    @IsString()
    authorId: string;
    @IsString()
    title: string;
    @IsString()
    content: string;
    @IsNumber()
    reactcount?: number;
    @IsNumber()
    commentcount?: number;
}
