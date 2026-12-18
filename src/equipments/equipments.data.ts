export type Equipment = {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'กล้อง Canon EOS 90D',
    type: 'camera',
    status: 'available',
    pricePerDay: 350,
    year: 2564,
  },
  {
    id: 2,
    name: 'โน้ตบุ๊ก Dell Latitude 5420',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 250,
    year: 2565,
  },
  {
    id: 3,
    name: 'เซนเซอร์วัดอุณหภูมิ DHT22',
    type: 'sensor',
    status: 'available',
    pricePerDay: 50,
    year: 2566,
  },
  {
    id: 4,
    name: 'โปรเจคเตอร์ Epson EB-E01',
    type: 'projector',
    status: 'available',
    pricePerDay: 300,
    year: 2563,
  },
  {
    id: 5,
    name: 'กล้อง Sony ZV-E10',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 400,
    year: 2566,
  },
  {
    id: 6,
    name: 'MacBook Air M2',
    type: 'laptop',
    status: 'available',
    pricePerDay: 500,
    year: 2567,
  },
  {
    id: 7,
    name: 'เซนเซอร์วัดระยะ Ultrasonic HC-SR04',
    type: 'sensor',
    status: 'available',
    pricePerDay: 40,
    year: 2565,
  },
  {
    id: 8,
    name: 'โปรเจคเตอร์ BenQ MS550',
    type: 'projector',
    status: 'repair',
    pricePerDay: 0,
    year: 2562,
  },
  {
    id: 9,
    name: 'โน้ตบุ๊ก Lenovo ThinkPad E14',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 0,
    year: 2564,
  },
  {
    id: 10,
    name: 'เซนเซอร์ตรวจจับควัน MQ-2',
    type: 'sensor',
    status: 'borrowed',
    pricePerDay: 60,
    year: 2568,
  },
];
