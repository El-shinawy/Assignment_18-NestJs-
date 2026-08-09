import { Injectable } from "@nestjs/common";

@Injectable()
export class UserService {
    health () {
        return { message : 'User server is healthy '}
    }
    addUser() {
        return { message: "User added successfully" };
    }
}