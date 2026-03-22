import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from 'src/user/schema/userSchema';


@Module({
    imports: [
        MongooseModule.forFeature([
            { name: 'User', schema: UserSchema } 
        ])
    ],
    providers: [UserService],
    exports: [MongooseModule],

})
export class UserModule { }
