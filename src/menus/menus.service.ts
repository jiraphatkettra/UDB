import { Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus } from './menus.data.js';

// Service จัดการข้อมูลรายการอาหารในหน่วยความจำ
@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((item) => ({ ...item }));
  private nextId = 11;

  // กรองตาม shop, category, maxPrice แล้วแบ่งหน้า (Pagination) คืน data + meta
  findAll(
    shop: string | undefined,
    category: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (shop) {
      const targetShop = shop.trim().toLowerCase();
      filtered = filtered.filter(
        (item) => item.shop.toLowerCase() === targetShop,
      );
    }
    if (category) {
      filtered = filtered.filter((item) => item.category === category);
    }
    if (maxPrice !== undefined) {
      filtered = filtered.filter((item) => item.price <= maxPrice);
    }

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  // ค้นหาจากทั้งชื่ออาหารและชื่อร้านแบบไม่แยกตัวพิมพ์ใหญ่-เล็ก
  search(keyword: string) {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((item) => {
      const text = `${item.name} ${item.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  // หาเมนูตาม id ถ้าไม่เจอโยน NotFoundException (404)
  findOne(id: number): Menu {
    const menu = this.items.find((m) => m.id === id);
    if (!menu) {
      throw new NotFoundException(`ไม่พบเมนูอาหารรหัส ${id}`);
    }
    return menu;
  }

  // เพิ่มเมนูใหม่โดยรัน id ต่อจาก 10 เป็น 11, 12, ...
  create(input: Omit<Menu, 'id'>): Menu {
    const menu: Menu = { id: this.nextId++, ...input };
    this.items.push(menu);
    return menu;
  }

  // แก้ไขบางเขตข้อมูล (เรียก findOne ก่อนเพื่อให้เช็ก 404 แบบเดียวกัน)
  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
    const menu = this.findOne(id);
    Object.assign(menu, changes);
    return menu;
  }

  // ลบเมนูออกจากอาเรย์
  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
  }
}
