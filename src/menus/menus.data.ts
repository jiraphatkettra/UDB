export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวกะเพราหมูสับไข่ดาว',
    shop: 'ร้านป้าแดงตามสั่ง',
    category: 'rice',
    price: 55,
    spicyLevel: 4,
  },
  {
    id: 2,
    name: 'ข้าวผัดอเมริกัน',
    shop: 'ร้านป้าแดงตามสั่ง',
    category: 'rice',
    price: 60,
    spicyLevel: 0,
  },
  {
    id: 3,
    name: 'ข้าวไก่ทอดน้ำจิ้มแจ่ว',
    shop: 'ร้านลุงสมชาย',
    category: 'rice',
    price: 50,
    spicyLevel: 2,
  },
  {
    id: 4,
    name: 'ก๋วยเตี๋ยวเรือหมูน้ำตก',
    shop: 'ร้านเจ๊ฝนก๋วยเตี๋ยวเรือ',
    category: 'noodle',
    price: 45,
    spicyLevel: 3,
  },
  {
    id: 5,
    name: 'บะหมี่ต้มยำสุโขทัย',
    shop: 'ร้านเจ๊ฝนก๋วยเตี๋ยวเรือ',
    category: 'noodle',
    price: 50,
    spicyLevel: 4,
  },
  {
    id: 6,
    name: 'ผัดซีอิ๊วหมูเส้นใหญ่',
    shop: 'ร้านป้าแดงตามสั่ง',
    category: 'noodle',
    price: 50,
    spicyLevel: 0,
  },
  {
    id: 7,
    name: 'ชาไทยเย็น',
    shop: 'ร้านพี่นกชากาแฟ',
    category: 'drink',
    price: 30,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'โกโก้เย็นปั่น',
    shop: 'ร้านพี่นกชากาแฟ',
    category: 'drink',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'บัวลอยไข่หวาน',
    shop: 'ร้านขนมหวานแม่นวล',
    category: 'dessert',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 10,
    name: 'ข้าวเหนียวมะม่วง',
    shop: 'ร้านขนมหวานแม่นวล',
    category: 'dessert',
    price: 65,
    spicyLevel: 0,
  },
];
