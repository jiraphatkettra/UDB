import { z } from 'zod';

// กำหนดหมวดหมู่อาหารที่อนุญาต (Enum)
export const MenuCategorySchema = z.enum([
  'rice',
  'noodle',
  'drink',
  'dessert',
]);

// โครงสร้างพื้นฐานของเมนูอาหาร (ใช้ร่วมกันทั้งตอน POST และ PATCH)
const BaseMenuSchema = z.object({
  // ชื่ออาหาร ตัดช่องว่างหัวท้าย ความยาว 1-120 อักขระ
  name: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่ออาหาร')
    .max(120, 'ชื่ออาหารต้องไม่เกิน 120 อักขระ'),
  // ชื่อร้าน ตัดช่องว่างหัวท้าย ความยาว 1-60 อักขระ
  shop: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อร้าน')
    .max(60, 'ชื่อร้านต้องไม่เกิน 60 อักขระ'),
  category: MenuCategorySchema,
  // ราคาเป็นจำนวนเต็ม 10 ถึง 500 บาท
  price: z
    .number()
    .int('price ต้องเป็นจำนวนเต็ม')
    .min(10, 'price ต้องตั้งแต่ 10 ขึ้นไป')
    .max(500, 'price ต้องไม่เกิน 500'),
  // ระดับความเผ็ดเป็นจำนวนเต็ม 0 ถึง 5
  spicyLevel: z
    .number()
    .int('spicyLevel ต้องเป็นจำนวนเต็ม')
    .min(0, 'spicyLevel ต้องตั้งแต่ 0 ขึ้นไป')
    .max(5, 'spicyLevel ต้องไม่เกิน 5'),
});

// Schema สำหรับ POST: ตัดคีย์ส่วนเกินทิ้งอัตโนมัติ (กัน Mass Assignment)
// และเพิ่มกฎข้ามฟิลด์ (.refine) เครื่องดื่ม/ของหวานต้องมี spicyLevel เป็น 0 เท่านั้น
export const CreateMenuSchema = BaseMenuSchema.refine(
  (data) =>
    (data.category !== 'drink' && data.category !== 'dessert') ||
    data.spicyLevel === 0,
  {
    message:
      'หาก category เป็น drink หรือ dessert ค่า spicyLevel ต้องเป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  },
);

// Schema สำหรับ PATCH: ส่งบางฟิลด์ได้ (.partial), ห้ามมีคีย์แปลกปลอม (.strict), ห้ามส่ง {} ว่าง
export const UpdateMenuSchema = BaseMenuSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      !(
        (data.category === 'drink' || data.category === 'dessert') &&
        data.spicyLevel !== undefined &&
        data.spicyLevel !== 0
      ),
    {
      message:
        'หาก category เป็น drink หรือ dessert ค่า spicyLevel ต้องเป็น 0 เท่านั้น',
      path: ['spicyLevel'],
    },
  );

// Schema สำหรับ Query String ของ GET /v1/menus
// ใช้ z.preprocess กับ maxPrice เพื่อกันกรณีส่ง ?maxPrice= ว่างๆ ไม่ให้ถูกแปลงเป็น 0
export const QueryMenusSchema = z.object({
  shop: z.string().trim().min(1).optional(),
  category: MenuCategorySchema.optional(),
  maxPrice: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.coerce
      .number()
      .int('maxPrice ต้องเป็นจำนวนเต็ม')
      .min(0, 'maxPrice ต้องตั้งแต่ 0 ขึ้นไป')
      .optional(),
  ),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

// Schema สำหรับคำค้นหา GET /v1/menus/search?q=... (ห้ามว่าง)
export const SearchMenusSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

// สกัด Type อัตโนมัติจาก Schema (Single Source of Truth)
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
