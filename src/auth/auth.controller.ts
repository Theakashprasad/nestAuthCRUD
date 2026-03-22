import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SingUpDto } from './dto/user-singUp.dto';
import { LoginDto } from './dto/user-login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('/singUp')
  singUp(@Body() userData: SingUpDto) {
    console.log('user data', userData)
    return this.authService.singUp(userData)
  }

  @Post('/login')
  async login(@Body() data: LoginDto) {
    return await this.authService.login(data)


  }

}
