import {
    Body,
    Controller,
    DefaultValuePipe,
    Get,
    HttpStatus,
    ParseIntPipe,
    Post,
    Query,
    Redirect,
    Res,
    UsePipes,
    ValidationPipe
} from "@nestjs/common";
import { UserService } from "./user.service";
import type { Request , Response } from "express";
import { UpperCaseTransformPipe } from "src/Pipes/uppercase-transform.pipe";
import { addUserDto } from "./DTO/add-user.dto";



@Controller('users')
// @UsePipes(new ValidationPipe({forbidUnknownValues:true , whitelist:true}))
export class UsersController {
    constructor( private readonly userService: UserService) {}

    @Get()
    health(){
        return this.userService.health();
    }

    @Post('add')
    addUser(
        // @Req() req: Request,
        @Res() res:Response,
        // @Body() body: object,
        @Body() body: addUserDto,
        // @Query() query: object,
        // @Param() params: object,
        // @Body('name') name: string,

        // @Query() query:object
        // @Query('id') id:object
        // @Query('id', new DefaultValuePipe('25'), ParseIntPipe ) id:number
        // @Query('id', new ParseIntPipe({errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE}) ) id:number,
        // @Body('name' , new UpperCaseTransformPipe()) name:string,
        // @Body(new UpperCaseTransformPipe()) name:string,
    ) {
        // console.log({req});
        console.log({ body });
        // console.log({body: req.body , params: req.params});     
        // console.log({ body , query , params});
        // console.log({  id , type: typeof id});
        // console.log({ name });
        // console.log({query: (query as any).filter?.where});
           
        const result = this.userService.addUser();
        res.status(201).json({message: 'User added successfully' ,data: result});
    }

    @Get('redirect')
    @Redirect('https://docs.nestjs.com',302)
    redirect(){
        return {url:'https://docs.nestjs.com/v5/'};
    }
}
// vidio 7 