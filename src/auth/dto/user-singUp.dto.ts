import { IsString } from "class-validator";

export class SingUpDto {
    @IsString()
    name: string;
    
    @IsString()
    password: string
}