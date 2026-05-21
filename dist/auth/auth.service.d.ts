import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from "../prisma/prisma.service";
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(user: RegisterDto): Promise<{
        email: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    login(user: LoginDto): Promise<{
        data: {
            name: string;
            email: string;
        };
        access_token: string;
    }>;
    me(userId: string): Promise<{
        email: string;
        name: string;
        id: string;
    } | null>;
}
