/* eslint-disable prettier/prettier */
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(configService: ConfigService){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            //the above tells that the auth/jwt token will be telling that jwt will be found in the header of bearer token 
            secretOrKey: configService.get<string>('MY_JWT_SECRET')
            //jwt secret key will be found in the secret key inside .env
        });
    }

    async validate(payload:any) {
        return { userId: payload.sub, email: payload.email }
    }
}