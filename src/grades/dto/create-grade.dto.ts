import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateGradeDto {
  @IsNotEmpty()
  @IsNumber()
  enrollment_id: number;

  @IsNotEmpty()
  @IsNumber()
  marks: number;

  @IsOptional()
  @IsString()
  grade?: string;

  @IsOptional()
  @IsString()
  remarks?: string;
}
