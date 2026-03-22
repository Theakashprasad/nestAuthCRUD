import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schema/userSchema';
import { SingUpDto } from 'src/auth/dto/user-singUp.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel('User') private userModel: Model<User>
  ) { }

  create(userData: SingUpDto) {
    console.log('data', userData)
  
    // return this.userModel.create(userData);
  }

}
