import { Global, Module } from "@nestjs/common";
import { UsersController } from "./user.controller";
import { UserService } from "./user.service";
import { AppService } from "src/app.service";

@Global()
@Module({
    controllers: [UsersController],
    providers: [UserService , AppService],
    exports: [UserService]
})
export class UsersModule {}
