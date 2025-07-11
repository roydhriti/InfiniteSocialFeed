import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, Matches, MaxLength } from "class-validator";

export class CreateDoctorDto {

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    name?: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    designation?: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    gender?: string;

    @ApiProperty()
    @IsString()
    @Matches(/^\d{10}$/, { message: 'Phone must be a 10-digit number' })
    phone?: string;

}