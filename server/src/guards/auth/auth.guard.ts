/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
// AuthGuard gets implemented through canactive 
export class AuthGuard implements CanActivate {
  // main method of gaurd which contain logic through which implementation work and it runs before the routes so that it check whether to allow the route or not 
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    
   ///here the request is used to store the request send through get can be stored inside the request
    const request= context.switchToHttp().getRequest();
/// the request contain a build in function authorization which is used to carry token or value through which the user tries to validate/authenticate/authorize his request and the['authorization'] helps storing that token/value to the authHeader
    const authHeader=request.headers['authorization'];



    return authHeader ==='BEARER my secreat token';
  }
}
