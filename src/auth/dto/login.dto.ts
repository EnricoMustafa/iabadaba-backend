import { IsString, IsNotEmpty, IsEmail } from "class-validator";
export class LoginDto {

    @IsEmail()
    email: string = '';

    @IsNotEmpty()
    @IsString()
    password: string = '';
}
