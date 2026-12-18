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
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
  UpdateMenuSchema,
  type CreateMenuDto,
  type QueryMenusDto,
  type SearchMenusDto,
  type UpdateMenuDto,
} from './schemas/menu.schema.js';

// กำหนดเส้นทางหลัก /v1/menus (ไม่มี if ตรวจข้อมูลใน Controller ใช้ ZodValidationPipe ทั้งหมด)
@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // 1. GET /v1/menus — อ่านรายการอาหาร พร้อมกรอง shop/category/maxPrice และแบ่งหน้า (200)
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema)) query: QueryMenusDto,
  ) {
    return this.menusService.findAll(
      query.shop,
      query.category,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  // 2. GET /v1/menus/search?q=... — ค้นหาจากชื่ออาหารและชื่อร้าน (วางไว้ก่อน :id เสมอ) (200)
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchMenusSchema)) query: SearchMenusDto,
  ) {
    return { data: this.menusService.search(query.q) };
  }

  // 3. GET /v1/menus/:id — อ่านรายตัว ตรวจ id เป็นเลขจำนวนเต็มด้วย ParseIntPipe (200 / 400 / 404)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  // 4. POST /v1/menus — เพิ่มเมนูใหม่ ตรวจข้อมูลด้วย CreateMenuSchema (201)
  @Post()
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto) {
    return this.menusService.create(dto);
  }

  // 5. PATCH /v1/menus/:id — แก้ไขบางฟิลด์ ตรวจด้วย UpdateMenuSchema (200)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  // 6. DELETE /v1/menus/:id — ลบเมนูและคืนรหัส 204 (ไม่มี Body)
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
