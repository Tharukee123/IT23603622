import { test, expect } from '@playwright/test';

test.describe('UI Tests - User Interface Behavior', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_UI_0001: Real-time output updates while typing', async ({ page }) => {
    const inputText = 'mama gedhara yanavaa';
    
    // Locate input and output fields
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    
    // Clear any existing content
    await inputField.clear();
    await page.waitForTimeout(300);
    
    // Type character by character to test real-time update
    const characters = inputText.split('');
    
    for (let i = 0; i < characters.length; i++) {
      await inputField.press(characters[i]);
      await page.waitForTimeout(100); // Small delay between keystrokes
      
      // Check if output is updating in real-time
      const currentOutput = await outputField.textContent();
      
      // After typing a few characters, output should start appearing
      if (i > 3) {
        expect(currentOutput.length).toBeGreaterThan(0);
      }
    }
    
    // Wait a moment for final translation
    await page.waitForTimeout(500);
    
    // Verify final output
    const finalOutput = await outputField.textContent();
    console.log('Final output:', finalOutput);
    
    // Verify that output contains expected Sinhala text
    expect(finalOutput).toContain('මම');
    expect(finalOutput).toContain('ගෙදර');
    expect(finalOutput).toContain('යනවා');
    
    // Verify no button press was required (real-time conversion)
    const convertButton = page.locator('button:has-text("Convert"), button:has-text("Translate")');
    const buttonCount = await convertButton.count();
    
    if (buttonCount > 0) {
      // If there is a convert button, verify we didn't need to click it
      console.log('Convert button exists but was not needed for real-time translation');
    } else {
      console.log('No convert button found - confirms real-time translation');
    }
    
    // Test successful - real-time conversion working
    expect(finalOutput.length).toBeGreaterThan(inputText.length);
  });

  test('Pos_UI_0001_Alternative: Verify instant output update on paste', async ({ page }) => {
    const inputText = 'mama gedhara yanavaa';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    
    // Clear and paste all at once
    await inputField.clear();
    await inputField.fill(inputText);
    
    // Wait brief moment for real-time translation
    await page.waitForTimeout(500);
    
    const actualOutput = await outputField.textContent();
    console.log('Output after paste:', actualOutput);
    
    // Verify output updated without button click
    expect(actualOutput).toContain('මම');
    expect(actualOutput).toContain('ගෙදර');
    expect(actualOutput).toContain('යනවා');
    
    // Verify output appeared immediately
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  test('Pos_UI_0001_Edit_Test: Verify output updates when editing text', async ({ page }) => {
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    
    // Type first sentence
    await inputField.fill('mama bath kanavaa');
    await page.waitForTimeout(500);
    
    const firstOutput = await outputField.textContent();
    expect(firstOutput).toContain('බත්');
    
    // Edit the input by changing word
    await inputField.clear();
    await inputField.fill('mama wathura bonavaa');
    await page.waitForTimeout(500);
    
    const secondOutput = await outputField.textContent();
    
    // Verify output changed to reflect new input
    expect(secondOutput).toContain('වතුර');
    expect(secondOutput).not.toContain('බත්');
    
    console.log('First output:', firstOutput);
    console.log('Second output:', secondOutput);
    
    // Confirm real-time editing works
    expect(firstOutput).not.toBe(secondOutput);
  });

});
