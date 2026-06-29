/* eslint-disable prettier/prettier */
//setmetadata function is used inject mutiple value to dto
import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY='roles';
 
export const Roles =(...roles:string[])=>SetMetadata(ROLES_KEY,roles)