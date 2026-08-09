import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";




@Injectable()
export class UpperCaseTransformPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata){
    console.log({ value , metadata});

    // return value.toUpperCase();
    return value?.name?.toUpperCase() || value;
  }
}