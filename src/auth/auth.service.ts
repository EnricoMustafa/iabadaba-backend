import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ){}

  async register(user:RegisterDto) {

    const emailExist = await this.prisma.user.findUnique({
      where:{email: user.email}
    })

    if(emailExist) throw new ConflictException('Email ja cadastrado!');

    const hash = await bcrypt.hash(user.password, 12);

    const response = await this.prisma.user.create({
      data: {
        email: user.email,
        passwordHash: hash,
        name: user.name
      }
    })

    const { passwordHash, ...result } = response
    console.log('Usuario criado com sucesso!')
    return result;
  }

  async login(user: LoginDto) {
    
    const email = await this.prisma.user.findUnique({
      where: {
        email: user.email,
      } 
    });

    if(!email) throw new UnauthorizedException('Credenciais invalidas!')
      
      const passwordTrue = await bcrypt.compare(user.password, email.passwordHash);
    if(!passwordTrue) throw new UnauthorizedException('Credenciais invalidas!')
  const payload = { sub: email.id, email: email.email };

  return {
    data:{
      name: email.name,
      email: email.email
    },
     access_token: this.jwtService.sign(payload) 
    };
  }

  async me(userId: string){
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true }
    })
  }
}
