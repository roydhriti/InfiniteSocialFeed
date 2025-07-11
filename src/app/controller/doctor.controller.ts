import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { DoctorService } from "../service/doctor.service";
import { CreateDoctorDto } from "../dto/doctorDTO/create-doctor.dto";
import { DoctorModel } from "../model/doctorModel";
import { UpdateDoctorDto } from "../dto/doctorDTO/update-doctor.dto";


@Controller('doctors')
export class DoctorController {
    constructor(private readonly doctorService: DoctorService) { }

    @Post()
    create(@Body() data: CreateDoctorDto) {
        return this.doctorService.create(data)
    }

    @Get()
    getAll() {
        return this.doctorService.getAll()
    }

    @Get(':id')
    getById(@Param('id') id: string) {
        return this.doctorService.getById(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() data: UpdateDoctorDto) {
        return this.doctorService.update(+id, data)
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.doctorService.delete(+id)
    }

}