// csv plugin installation: npm install csv-parse OR npm install --save-dev csv
// check in package.json the dependency is installed or not

// @ts-check
import { test, expect } from '@playwright/test';


import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
const csvFilePath = path.resolve(__dirname, '../../test-data/qa/automationpracticeCSV.csv');
const csvContent = fs.readFileSync(csvFilePath, 'utf-8');
const records = /** @type {{Name: string, Email: string, Phone: string}[]} */ (parse(csvContent, {
  columns: true,
  skip_empty_lines: true
}));

for (const recordX of records) {
    test(`Data Driven testing using CSV file - ${recordX.Name}`, async ({ page }) => {

// test('Data Driven testing using JSON file', async ({ page }) => {
        
        const targetURL = process.env.URL;
        if (!targetURL) throw new Error('Environment variable URL is not defined');
        await page.goto(targetURL);
        
        
        await page.locator('#name').fill(recordX.Name);
        await page.locator('#email').fill(recordX.Email);
        await page.locator('#phone').fill(recordX.Phone);
        await page.waitForTimeout(2000);
    });
}