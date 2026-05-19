import { Injectable } from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { AccountType } from '@prisma/client';

@Injectable()
export class AccountService {
  constructor(
    private prisma: PrismaService,
  ){}

  async createAccount(createAccountDto: CreateAccountDto, userId: string) {
    return await this.prisma.account.create({
      data: {
        name: createAccountDto.name,
        type: createAccountDto.type as AccountType,
        userId: userId,
      }
    });
  }

  async findAllAccounts(userId: string) {
    return await this.prisma.account.findMany({
      where: {
        userId,
        deletedAt: null
      }
    })
  }

}
