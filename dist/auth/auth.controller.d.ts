import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        email: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    login(loginDto: LoginDto): Promise<{
        data: {
            name: string;
            email: string;
        };
        access_token: string;
    }>;
    me(req: any): Promise<{
        email: string;
        name: string;
        id: string;
    } | null>;
}
