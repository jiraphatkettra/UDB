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
import { BookingsService } from './bookings.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateBookingSchema,
  QueryBookingsSchema,
  SearchBookingsSchema,
  UpdateBookingSchema,
  type CreateBookingDto,
  type QueryBookingsDto,
  type SearchBookingsDto,
  type UpdateBookingDto,
} from './schemas/booking.schema.js';

// กำหนดเส้นทางหลัก /v1/bookings (ไม่มี if ตรวจข้อมูลใน Controller ใช้ ZodValidationPipe ทั้งหมด)
@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // 1. GET /v1/bookings — อ่านรายการจองทั้งหมด พร้อมกรอง room/date และแบ่งหน้า (200)
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBookingsSchema)) query: QueryBookingsDto,
  ) {
    return this.bookingsService.findAll(
      query.room,
      query.date,
      query.page,
      query.limit,
    );
  }

  // 2. GET /v1/bookings/search?q=... — ค้นหาจากชื่อผู้จอง (ต้องอยู่เหนือ :id เสมอ!) (200)
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBookingsSchema))
    query: SearchBookingsDto,
  ) {
    return { data: this.bookingsService.search(query.q) };
  }

  // 3. GET /v1/bookings/:id — อ่านรายตัว ตรวจ id ด้วย ParseIntPipe (200 / 400 / 404)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  // 4. POST /v1/bookings — สร้างการจองใหม่ ตรวจข้อมูลด้วย CreateBookingSchema (201)
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema)) dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(dto);
  }

  // 5. PATCH /v1/bookings/:id — แก้ไขบางฟิลด์ ตรวจด้วย UpdateBookingSchema (200)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema)) dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }

  // 6. DELETE /v1/bookings/:id — ลบการจองและคืนรหัส 204 (ไม่มี Body)
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
