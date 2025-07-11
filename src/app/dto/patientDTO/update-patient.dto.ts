import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString, Matches, MaxLength, Min } from "class-validator";

export class UpdatePatientDto {

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    name?: string;

    @ApiProperty()
    @IsInt()
    @Min(0)
    age?: number;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    gender?: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    detail?: string;

    @ApiProperty()
    @IsString()
    @Matches(/^\d{10}$/, { message: 'Phone must be a 10-digit number' })
    phone?: string;
}