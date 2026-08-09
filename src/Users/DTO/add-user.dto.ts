enum Gender {
  MALE,
  FEMALE
}
export class addUserDto {
  name!:string;
  email!:string;
  password!:string;
  age!:number;
  gender!:Gender;
}