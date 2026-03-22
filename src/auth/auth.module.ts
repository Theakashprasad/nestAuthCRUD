import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [UserModule,
    JwtModule.register({
      secret: 'haiThere',
      signOptions: {
        expiresIn: '7d',      // adjust as needed: '15m', '1h', '30d'
      },
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
  exports: [JwtModule], // 🔥 MUST BE HERE

})
export class AuthModule { }
