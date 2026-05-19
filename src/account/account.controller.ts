import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { AccountService } from './account.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('account')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Post()
  createAccount(@Body() createAccountDto: CreateAccountDto, @Req() req,) {
    return this.accountService.createAccount(createAccountDto, req.user.userId);
  }

  @Get()
  findAllAccounts(@Req() req) {
    return this.accountService.findAllAccounts(req.user.userId);
  }
}
