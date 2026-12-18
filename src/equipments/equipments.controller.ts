import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateEquipmentSchema,
  QueryEquipmentsSchema,
  SearchEquipmentsSchema,
  UpdateEquipmentSchema,
  type CreateEquipmentDto,
  type QueryEquipmentsDto,
  type SearchEquipmentsDto,
  type UpdateEquipmentDto,
} from './schemas/equipment.schema.js';

// กำหนดเส้นทางหลัก /v1/equipments (ไม่มี if ตรวจข้อมูลใน Controller แล้วเพราะย้ายไปอยู่ใน Zod Pipe)
@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  // ฉีด EquipmentsService เข้ามาใช้งาน (Dependency Injection)
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // 1. GET /v1/equipments — อ่านรายการทั้งหมด พร้อมกรอง type/status และแบ่งหน้า (200)
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryEquipmentsSchema))
    query: QueryEquipmentsDto,
  ) {
    return this.equipmentsService.findAll(
      query.type,
      query.status,
      query.page,
      query.limit,
    );
  }

  // 2. GET /v1/equipments/search?q=... — ค้นหาจากชื่อ (ต้องประกาศไว้ก่อน :id เสมอ!) (200)
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchEquipmentsSchema))
    query: SearchEquipmentsDto,
  ) {
    return { data: this.equipmentsService.search(query.q) };
  }

  // 3. GET /v1/equipments/:id — อ่านรายตัว ใช้ ParseIntPipe แปลง id เป็นเลขจำนวนเต็ม (200 / 400 / 404)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  // 4. POST /v1/equipments — สร้างอุปกรณ์ใหม่ ตรวจข้อมูลด้วย CreateEquipmentSchema (201)
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateEquipmentSchema)) dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }

  // 5. PATCH /v1/equipments/:id — แก้ไขบางฟิลด์ ตรวจด้วย UpdateEquipmentSchema (200)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema)) dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  // 6. DELETE /v1/equipments/:id — ลบอุปกรณ์และคืนรหัส 204 (ไม่มี Body)
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
