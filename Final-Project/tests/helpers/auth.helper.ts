import { Page, expect } from "@playwright/test";

// สร้าง function สำหรับ login โดยใช้ข้อมูลที่คุณให้มา
export async function loginAsAdmin(page: Page) {
  await page.goto("http://147.50.253.67:3002/login");

  // ใช้ข้อมูล admin_test ตามที่คุณระบุ
  await page.fill('input[name="username"]', "admin_test");
  await page.fill('input[name="password"]', "admin");

  await page.click('button:has-text("เข้าสู่ระบบ")');

  // รอให้ระบบพาไปหน้า Dashboard และตรวจสอบความถูกต้อง
  await page.waitForURL("**/dashboard");
  await expect(page.locator("text=ยินดีต้อนรับคุณ Tester Admin")).toBeVisible();
}
