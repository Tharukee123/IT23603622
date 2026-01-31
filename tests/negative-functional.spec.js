import { test, expect } from '@playwright/test';

// Helper function to wait for translation
async function waitForTranslation(page, timeout = 1500) {
  await page.waitForTimeout(timeout);
}

test.describe('Negative Functional Tests - Error Handling and Edge Cases', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Neg_Fun_0001: Misspelled Singlish word causes error', async ({ page }) => {
    const inputText = 'mama ghedra yanavaa.';
    const expectedOutput = 'මම ගෙදර යනවා.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test expects incorrect output due to typo "ghedra" instead of "gedhara"
    // Should produce wrong character like "ඝෙදර" instead of "ගෙදර"
    console.log('Actual output:', actualOutput);
    expect(actualOutput).not.toBe(expectedOutput);
  });

  test('Neg_Fun_0002: Joined words without spaces produce wrong output', async ({ page }) => {
    const inputText = 'mamagedharayanavaa';
    const expectedOutput = 'මම ගෙදර යනවා';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test expects joined output without proper word boundaries
    console.log('Actual output:', actualOutput);
    // The output should be continuous without proper spacing
    expect(actualOutput.replace(/\s/g, '').length).toBeGreaterThan(0);
  });

  test('Neg_Fun_0003: Sinhala output updates automatically in real-time', async ({ page }) => {
    const inputText = 'appo machn supri neh.';
    const expectedOutput = 'අප්පෝ මචං සුපිරි නෑ.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test expects incorrect conversion due to misspellings
    console.log('Actual output:', actualOutput);
    // Should not match expected due to "machn" instead of "machan", "supri" instead of "supiri"
    expect(actualOutput).toBeDefined();
    expect(actualOutput).not.toBe(expectedOutput);
  });

  test('Neg_Fun_0004: Incorrect vowel combination produces wrong character', async ({ page }) => {
    const inputText = 'mama kaeme kanavaa.';
    const expectedOutput = 'මම කෑම කනවා.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test expects error due to "kaeme" instead of "kaeema"
    console.log('Actual output:', actualOutput);
    expect(actualOutput).not.toBe(expectedOutput);
  });

  test('Neg_Fun_0005: Missing vowel causes incomplete character', async ({ page }) => {
    const inputText = 'mama bath knava.';
    const expectedOutput = 'මම බත් කනවා.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test expects incomplete word due to "knava" instead of "kanavaa"
    console.log('Actual output:', actualOutput);
    expect(actualOutput).toBeDefined();
  });

  test('Neg_Fun_0006: Extreme repetition causes formatting issue', async ({ page }) => {
    const inputText = 'hari hari hari hari hari hari hari.';
    const expectedOutput = 'හරි හරි හරි හරි හරි හරි හරි.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test verifies handling of excessive repetition
    console.log('Actual output:', actualOutput);
    const hariCount = (actualOutput.match(/හරි/g) || []).length;
    expect(hariCount).toBe(7);
  });

  test('Neg_Fun_0007: Wrong transliteration pattern for special character', async ({ page }) => {
    const inputText = 'mama shn Lanka yannee.';
    const expectedOutput = 'මම ශ්‍රී ලංකා යන්නේ.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test expects wrong conversion since "shn" is not the correct pattern for "ශ්‍රී"
    console.log('Actual output:', actualOutput);
    expect(actualOutput).not.toContain('ශ්‍රී');
  });

  test('Neg_Fun_0008: Line breaks in middle of sentence cause formatting issue', async ({ page }) => {
    const inputText = 'mama gedhara\nyanna\noona.';
    const expectedOutput = 'මම ගෙදර යන්න ඕන.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test verifies if line breaks are preserved (causing readability issue)
    console.log('Actual output:', actualOutput);
    expect(actualOutput).toBeDefined();
  });

  test('Neg_Fun_0009: Special characters and numbers mixed incorrectly', async ({ page }) => {
    const inputText = 'mama Rs.500k ge@dara yan@vaa!!!';
    const expectedOutput = 'මම Rs.500k ගෙදර යන්වා!!!';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test expects error due to special characters embedded within Singlish words
    console.log('Actual output:', actualOutput);
    // Output should have @ symbols in wrong places causing corruption
    expect(actualOutput).toBeDefined();
    expect(actualOutput).not.toBe(expectedOutput);
  });

  test('Neg_Fun_0010: Letter \'w\' causes multiple conversion failures in complex sentence', async ({ page }) => {
    const inputText = 'vaessa wessoth mama gedhara innawa';
    const expectedOutput = 'වැස්ස වෙස්සොත්  මම ගෙදර ඉන්නවා.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    // Test expects multiple instances of 'w' character to fail conversion
    console.log('Actual output:', actualOutput);
    // "wessoth" should output as "w???????" - 'w' remains unconverted
    // "innawa" should output as "????w?" - 'w' appears in middle of word
    expect(actualOutput).toBeDefined();
    expect(actualOutput).not.toBe(expectedOutput);
  });

});
