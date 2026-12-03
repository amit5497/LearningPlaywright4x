import {test,  expect } from "@playwright/test";

test("verify the TheTestingAcademy works", async ({ page}) => {

    await page.goto("https://sdet.live");
});