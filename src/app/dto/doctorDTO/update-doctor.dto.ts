import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsISO8601, IsString } from "class-validator";

export class UpdateDoctorDto {

    @ApiProperty({
        type: [String],
    })
    @IsArray()
    @IsISO8601({}, { each: true })
    notAvaiable?: string[];

}