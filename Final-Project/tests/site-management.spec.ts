import { test, expect } from "@playwright/test";
import { loginAsAdmin } from "./helpers";

test.describe("Construction Site Management System - Automate Testing", () => {
  // TC01: ทดสอบการเข้าสู่ระบบสำเร็จ (Positive) [cite: 378]
  test("TC01 - Admin should login successfully", async ({ page }) => {
    await loginAsAdmin(page);
    await expect(page).toHaveURL(/.*dashboard/);
  });

  // TC09: เมื่อกดปุ่ม "+ เพิ่มไซต์งาน" ระบบเปิดหน้าฟอร์มกรอกข้อมูลไซต์งานใหม่ (Positive) [cite: 413, 478]
  test("TC09 - Should open form when clicking add site button", async ({
    page,
  }) => {
    await loginAsAdmin(page);

    await page.getByRole("button", { name: "เพิ่มไซต์งาน" }).click();
    await page.getByRole("textbox", { name: "เช่น โครงการก่อสร้าง A" }).click();
    await page
      .getByRole("textbox", { name: "เช่น โครงการก่อสร้าง A" })
      .fill("โครงการ B");
    await page.getByRole("textbox", { name: "ระบุที่ตั้งโดยสังเขป" }).click();
    await page
      .getByRole("textbox", { name: "ระบุที่ตั้งโดยสังเขป" })
      .fill("นครปฐม");
    await page.getByPlaceholder("0.00").click();
    await page.getByPlaceholder("0.00").fill("500");
    await page.locator('input[name="start_date"]').fill("2026-03-23");
    await page.locator('input[name="end_date"]').fill("2026-03-24");
    await page.getByRole("button", { name: "สร้างไซต์งาน" }).click();
  });

  // TC29: ระบบจดจำรหัสผ่านของผู้ใช้ (Positive)
  test("TC29 - System should remember user's password", async ({ page }) => {
    await page.goto("http://147.50.253.67:3002/login");
    await page.getByRole("textbox", { name: "กรอกไอดีของคุณ" }).click();
    await page
      .getByRole("textbox", { name: "กรอกไอดีของคุณ" })
      .fill("admin_test");
    await page.getByText("จดจำรหัสผ่าน").click();
    await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();
    await page.goto("http://147.50.253.67:3002/dashboard");
  });

  // TC07: ทดสอบการออกจากระบบ (Positive) [cite: 474]
  test("TC07 - Admin should be able to logout", async ({ page }) => {
    await loginAsAdmin(page);
    await page.getByRole("button", { name: "ออกจากระบบ" }).click();
    await expect(page).toHaveURL(/.*login/);
  });

  // TC30: พยายามเข้าหน้า Dashboard โดยไม่ Login (Security) [cite: 378, 460]
  test("TC30 - Unauthenticated user should be redirected to login", async ({
    page,
  }) => {
    // พยายามเข้า URL หน้า Dashboard โดยตรง
    await page.goto("http://147.50.253.67:3002/dashboard");

    // ระบบต้องตรวจสอบ JWT Token และดีดกลับหน้า Login เสมอ [cite: 183, 378]
    await expect(page).toHaveURL(/.*login/);
  });
});
