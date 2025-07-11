import { IsDate, IsEnum, IsIn, IsInt, IsString, Max, Min } from "class-validator";
import { DoctorType, TimeSlotDuration } from "../../model/appointmentModel";
import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";


export class CreateAppointmentDto {
    @ApiProperty()
    @IsInt()
    doctorId?: number;

    @ApiProperty()
    @IsInt()
    patientId?: number;

    @ApiProperty()
    @IsString()
    @IsEnum(DoctorType)
    type?: DoctorType;

    @ApiProperty()
    @IsDate()
    @Type(() => Date)
    date?: Date;

    @ApiProperty()
    @IsInt()
    @Max(20)
    @Min(1)
    maxPatient?: number;

    @ApiProperty()
    @IsString()
    @IsEnum(TimeSlotDuration)
    timeSlot?: TimeSlotDuration;

}