import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
constructor(private jwtService:JwtService){}

login(email:string,password:string){
    if(email==="Maithili@1234" && password==="1234" ){
        const payload={email};
        return{
            token:this.jwtService.sign(payload)
        };
    }
    else{
        throw new UnauthorizedException("Wrong credentials");
    }
}






}
