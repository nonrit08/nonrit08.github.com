// ข้อมูลติดต่อ อ่านจาก environment variables (ค่าว่าง = ซ่อนไอคอน/ปุ่มนั้น)
// - บนเครื่อง: สร้างไฟล์ .env.local (ดูตัวอย่างที่ env.example)
// - บน GitHub Pages: ตั้งเป็น Repository variables (ดู .github/workflows/deploy.yml)
// หมายเหตุ: ค่า NEXT_PUBLIC_* จะถูกฝังลงในหน้าเว็บตอน build จึงเป็นข้อมูลสาธารณะอยู่แล้ว
export const contact = {
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? '',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? '',
  email: process.env.NEXT_PUBLIC_EMAIL ?? '',
}

// รูปโปรไฟล์: วางไฟล์ไว้ที่ public/images/profile.jpg
// ถ้ายังไม่มีไฟล์ จะแสดงไอคอนแทนอัตโนมัติ
export const photo = '/images/profile.jpg'
