import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsDateString
} from 'class-validator';

export class CreateStudentDto {
  @IsNotEmpty()
  @IsString()
  first_name: string;

  @IsNotEmpty()
  @IsString()
  last_name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsDateString()
  date_of_birth?: string;
}