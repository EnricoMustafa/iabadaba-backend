import { AccountType } from "@prisma/client";
import { IsString, IsEnum } from "class-validator";

export class CreateAccountDto {
    @IsString()
    name: string;

    @IsEnum(AccountType)
    type: AccountType;
}
