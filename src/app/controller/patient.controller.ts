import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { PatientModel } from '../model/patient';
import { PatientService } from '../service/patient.service';
import { CreatePatientDto } from '../dto/patientDTO/create-patient.dto';
import { UpdatePatientDto } from '../dto/patientDTO/update-patient.dto';

@Controller('patients')
export class PatientController {
    constructor(private readonly patientService: PatientService) { }

    @Post()
    create(@Body() data: CreatePatientDto) {
        return this.patientService.create(data);
    }

    @Get()
    findAll() {
        return this.patientService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.patientService.findOne(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() data: UpdatePatientDto) {
        return this.patientService.update(+id, data);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.patientService.remove(+id);
    }
}
