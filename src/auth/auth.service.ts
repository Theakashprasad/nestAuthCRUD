import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SingUpDto } from './dto/user-singUp.dto';
import { User } from '../user/schema/userSchema';
import { LoginDto } from './dto/user-login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel('User') private userModel: Model<User>,
        private readonly jwtService: JwtService
    ) { }
    singUp(userData: any) {
        console.log('data', userData)
        const obj = {
            name: userData.firstName,
            password: userData.password
        }
        console.log('dsdsd', obj)
        return this.userModel.create(obj)
    }
    async login(data: any) {
        console.log(data)
        const user = await this.userModel.findOne({ name: data.email })
        if (!user) throw new UnauthorizedException('there mush be a  mistake in password or name');
        const payload = {
            id: user._id,
        };
        const accessToken = await this.jwtService.signAsync(payload);
        console.log(accessToken, user._id)
        return {
            accessToken,
            user: {
                id: user._id,
            },
        };


    }
}
