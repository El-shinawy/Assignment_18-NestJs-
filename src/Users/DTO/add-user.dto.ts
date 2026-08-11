import {
  IsEmail,
  IsEnum,
  IsNumber,
  IsString,
  MaxLength,
  Min,
  MinLength,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator";

enum Gender {
  MALE,
  FEMALE
}


@ValidatorConstraint({name:'confirmationPassword' , async :false})
class ConfirmationPasswordConstraint implements ValidatorConstraintInterface {
  validate(value: any, validationArguments?: ValidationArguments) {
    return value === validationArguments?.object['password'];
  }


  defaultMessage(): string {
    return 'Password and confirmation password do not match';
  }

}


@ValidatorConstraint({name:'objectId' , async :false})
class ObjectIdConstraint  implements ValidatorConstraintInterface {
  validate(value: any) {
    return /^[0-9a-fA-F]{24}$/.test(value);
  }


  defaultMessage(): string {
     return 'Invalid ObjectId';
  }
}

export class addUserDto {
    @IsString()
    @MinLength(3)
    @MaxLength(50)
    name!:string;

    @IsEmail()
    email!:string;

    @IsString()
    @MinLength(6)
    password!:string;


    // @IsString()
    @MinLength(10)
    @Validate(ConfirmationPasswordConstraint)
    cPass!:string;

    @IsNumber()
    @Min(18)
    age!:number;

    @IsEnum(Gender)
    gender!:Gender;


    @Validate(ObjectIdConstraint)
    favoritePostId!:string;


}
