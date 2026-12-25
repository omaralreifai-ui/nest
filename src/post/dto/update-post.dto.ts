import { IsNotEmpty, IsString, Length } from 'class-validator';

export class UpdatePostDto {

    @IsNotEmpty()
    @IsString()
    authorId: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @Length(10, 500)
  content: string;
}