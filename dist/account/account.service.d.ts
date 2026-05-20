import { CreateAccountDto } from './dto/create-account.dto';
import { PrismaService } from "../prisma/prisma.service";
export declare class AccountService {
    private prisma;
    constructor(prisma: PrismaService);
    createAccount(createAccountDto: CreateAccountDto, userId: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        type: import(".prisma/client").$Enums.AccountType;
        balance: import("@prisma/client/runtime/library").Decimal;
        userId: string;
    }>;
    findAllAccounts(userId: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        type: import(".prisma/client").$Enums.AccountType;
        balance: import("@prisma/client/runtime/library").Decimal;
        userId: string;
    }[]>;
}
