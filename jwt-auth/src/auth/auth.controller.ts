/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
      constructor(private authService:AuthService){}

      @Post('signup')
      signup(@Body() body:{email:string;password:string}){
            return this.authService.signup(body.email,body.password);
      }

@Post('login')
    login(@Body() body:{email:string;password:string}){
            return this.authService.login(body.email,body.password);
      }

      @UseGuards(AuthGuard('jwt'))  ///protected routes
      @Get('profile')
    getProfile(@Request() req){
        return req.user;
    }

}


// ///post:.//http--=-/auth/signup
// body{
//       "email":"wrhhdh@",
//       "password":"6416314631"
// }


// ///login:=-=-=-=/auth/login
// body{
//       "email":"giigwiorg",
//       password:""96847864ry8gf"

// }


// //get:354/
// header need to add the authurl