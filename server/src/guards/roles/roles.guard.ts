/* eslint-disable prettier/prettier */
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { Role } from './role.enums';
import { ROLES_KEY } from './roles.decorator';


@Injectable()
export class RolesGuard implements CanActivate {

  //reflector work is to get values of setmetadata which we are using to call the values in role.decorator to guads to call the value
  constructor(private reflector:Reflector){}

  
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
// reflector to get values
// getAllAndOverride value works to fetch and get all values 
// <Role[]> as we value type wil be role 
const requireRoles = this.reflector.getAllAndOverride<Role[]>(
  ROLES_KEY,
  [
    context.getHandler(),
    context.getClass(),
  ]
);
///this below used to make the condition that if we found that we are not requiring the required roles for any route for the given request then execute it like without performing the the guard check
if(!requireRoles)return true;
//getRequest is used to get the request send through get and store in request variable
//this below  is happening is that  we are using the request  to store the request send from frontend we will search the header parameter and then we store that value in request and then we will check whether the role send through header is in the requireRole or not if it is there then we will allow the route otherwise not
const request=context.switchToHttp().getRequest<{headers:Record<string,string>}>();
//below we are doing is we will take the header parameter and store it in ['x-user-role'] key  get stored in userRole and check it to allow the user store the value 
const userRole=request.headers['x-user-role'] as Role;
//check the user role value is included in userRole then allow those routes 
return requireRoles.includes(userRole);                                           
   
  }
}
