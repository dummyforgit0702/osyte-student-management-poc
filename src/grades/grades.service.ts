import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Grade } from './grade.entity';
import { Enrollment } from '../enrollments/enrollment.entity';
import { CreateGradeDto } from './dto/create-grade.dto';

@Injectable()
export class GradesService {
  constructor(
    @InjectRepository(Grade) private gradeRepo: Repository<Grade>,
    @InjectRepository(Enrollment) private enrollmentRepo: Repository<Enrollment>,
  ) {}

  findAll() { return this.gradeRepo.find({ relations: ['enrollment'] }); }

  async findOne(id: number) {
    const grade = await this.gradeRepo.findOne({ where: { id }, relations: ['enrollment'] });
    if (!grade) throw new NotFoundException(`Grade #${id} not found`);
    return grade;
  }

  async create(dto: CreateGradeDto) {
    const enrollment = await this.enrollmentRepo.findOne({ where: { id: dto.enrollment_id } });
    if (!enrollment) throw new NotFoundException(`Enrollment #${dto.enrollment_id} not found`);

    const grade = this.gradeRepo.create({ enrollment, marks: dto.marks, grade: dto.grade, remarks: dto.remarks });
    return this.gradeRepo.save(grade);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.gradeRepo.delete(id);
    return { message: `Grade #${id} deleted` };
  }
}