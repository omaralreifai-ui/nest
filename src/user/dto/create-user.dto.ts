import { isString } from "@nestjs/common/internal";

import { IsEmail, isEmail, IsNotEmpty, isNotEmpty, IsNumber, IsString, Length } from "class-validator";

export class CreateUserDto {
    @IsString()
    name: string;
@IsNumber()
    age: number
    @IsEmail()
    email: string;
    
    password: string;
}
