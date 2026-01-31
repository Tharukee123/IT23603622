import { test, expect } from '@playwright/test';

// Helper function to wait for translation
async function waitForTranslation(page, expectedText, timeout = 3000) {
  await page.waitForTimeout(1500); // Wait for real-time translation to process
}

test.describe('Positive Functional Tests - Singlish to Sinhala Translation', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_Fun_0001: Convert simple present tense sentence', async ({ page }) => {
    const inputText = 'mama vaeda karanavaa';
    const expectedOutput = 'මම වැද කරනවා';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('මම');
    expect(actualOutput).toContain('කරනවා');
  });

  test('Pos_Fun_0006: Convert compound sentence with two clauses', async ({ page }) => {
    const inputText = 'mama bath kanavaa sahaa oyaa kiri bonavaa.';
    const expectedOutput = 'මම බත් කනවා සහා ඔයා කිරි බොනවා.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('බත්');
    expect(actualOutput).toContain('සහ');
  });

  test('Pos_Fun_0007: Convert complex sentence with condition', async ({ page }) => {
    const inputText = 'hodhata payana kota mama gedhara innavaa';
    const expectedOutput = 'හොදට පායන කොට මම ගෙදර ඉන්නවා';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('වැස්ස');
    expect(actualOutput).toContain('ගෙදර');
  });

  test('Pos_Fun_0002: Convert interrogative sentence', async ({ page }) => {
    const inputText = 'oyaa mokadhdha karanne?';
    const expectedOutput = 'ඔයා මොකද්ද කරන්නේ?';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('ඔයා');
    expect(actualOutput).toContain('?');
  });

  test('Pos_Fun_0003: Convert imperative command', async ({ page }) => {
    const inputText = 'meeka mata dhenna';
    const expectedOutput = 'මේක මට දෙන්න';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('මේක');
    expect(actualOutput).toContain('දෙන්න');
  });

  test('Pos_Fun_0004: Convert past tense sentence', async ({ page }) => {
    const inputText = 'mama iiyee kaeema kaalaa';
    const expectedOutput = 'මම ඊයේ කෑම කාලා.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('ඊයේ');
    expect(actualOutput).toContain('කාලා');
  });

  test('Pos_Fun_0005: Convert future tense sentence', async ({ page }) => {
    const inputText = 'api heta yamu.';
    const expectedOutput = 'අපි හෙට යමු.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('හෙට');
    expect(actualOutput).toContain('යමු');
  });

  test('Pos_Fun_0008: Convert negative sentence', async ({ page }) => {
    const inputText = 'mama ehema karannee naee';
    const expectedOutput = 'මම එහෙම කරන්නේ නෑ';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('නෑ');
  });

  test('Pos_Fun_0009: Convert greeting phrase', async ({ page }) => {
    const inputText = 'aayuboovan! kohomadha oyaata?';
    const expectedOutput = 'ආයුබෝවන්! කොහොමද ඔයාට?';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('ආයුබෝවන්');
    expect(actualOutput).toContain('!');
    expect(actualOutput).toContain('?');
  });

  test('Pos_Fun_0010: Convert polite request', async ({ page }) => {
    const inputText = 'karunaakaralaa mata udhavvak karanna puluvandha?';
    const expectedOutput = 'කරුණාකරලා මට උදව්වක් කරන්න පුළුවන්ද?';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('කරුණාකරලා');
    expect(actualOutput).toContain('උදව්වක්');
  });

  test('Pos_Fun_0011: Convert informal phrase', async ({ page }) => {
    const inputText = 'eeyi, ooka dhiyan.';
    const expectedOutput = 'ඒයි, ඕක දියන්.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('ඒයි');
    expect(actualOutput).toContain('ඕක');
  });

  test('Pos_Fun_0012: Convert response phrase', async ({ page }) => {
    const inputText = 'hari, mama karannam.';
    const expectedOutput = 'හරි, මම කරන්නම්.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('හරි');
    expect(actualOutput).toContain('කරන්නම්');
  });

  test('Pos_Fun_0013: Convert multi-word expression', async ({ page }) => {
    const inputText = 'poddak inna, mama gihin enavaa.';
    const expectedOutput = 'පොඩ්ඩක් ඉන්න, මම ගිහින් එනවා.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('පොඩ්ඩක්');
    expect(actualOutput).toContain('ඉන්න');
  });

  test('Pos_Fun_0014: Convert repeated words for emphasis', async ({ page }) => {
    const inputText = 'hari hari, mama karannam.';
    const expectedOutput = 'හරි හරි, මම කරන්නම්.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    const hariCount = (actualOutput.match(/හරි/g) || []).length;
    expect(hariCount).toBeGreaterThanOrEqual(2);
  });

  test('Pos_Fun_0015: Convert plural pronoun sentence', async ({ page }) => {
    const inputText = 'eyaalaa gedhara yannavaadha?';
    const expectedOutput = 'එයාලා ගෙදර යන්නවාද?';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('එයාලා');
    expect(actualOutput).toContain('ගෙදර');
  });

  test('Pos_Fun_0016: Convert sentence with English brand name', async ({ page }) => {
    const inputText = 'mama Zoom meeting ekak hadhannee.';
    const expectedOutput = 'මම Zoom meeting එකක් හදන්නේ.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('Zoom');
    expect(actualOutput).toContain('meeting');
  });

  test('Pos_Fun_0017: Convert sentence with place name', async ({ page }) => {
    const inputText = 'mama Colombo yanna oona.';
    const expectedOutput = 'මම Colombo යන්න ඕන.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('Colombo');
    expect(actualOutput).toContain('යන්න');
  });

  test('Pos_Fun_0018: Convert sentence with abbreviation', async ({ page }) => {
    const inputText = 'magee NIC eka balanna.';
    const expectedOutput = 'මගේ NIC එක බලන්න.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('NIC');
    expect(actualOutput).toContain('එක');
  });

  test('Pos_Fun_0019: Convert sentence with punctuation', async ({ page }) => {
    const inputText = 'adha meeting eka (3pm) thiyanavaa!';
    const expectedOutput = 'අද meeting එක (3pm) තියෙනවා!';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('3pm');
    expect(actualOutput).toContain('(');
    expect(actualOutput).toContain(')');
    expect(actualOutput).toContain('!');
  });

  test('Pos_Fun_0020: Convert sentence with currency', async ({ page }) => {
    const inputText = 'eeka Rs. 500 yi.';
    const expectedOutput = 'ඒක Rs. 500 යි.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('Rs.');
    expect(actualOutput).toContain('500');
  });

  test('Pos_Fun_0021: Convert sentence with date format', async ({ page }) => {
    const inputText = 'mama 25/12/2025 yanna hadhannee.';
    const expectedOutput = 'මම 25/12/2025 යන්න හදන්නේ.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('25/12/2025');
    expect(actualOutput).toContain('යන්න');
  });

  test('Pos_Fun_0022: Convert sentence with multiple spaces', async ({ page }) => {
    const inputText = 'mama    gedhara    yanavaa.';
    const expectedOutput = 'මම ගෙදර යනවා.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('මම');
    expect(actualOutput).toContain('ගෙදර');
    expect(actualOutput).toContain('යනවා');
  });

  test('Pos_Fun_0023: Convert colloquial slang phrase', async ({ page }) => {
    const inputText = 'ela machan! supiri!!';
    const expectedOutput = 'ඇල මචං! සුපිරි!!';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('මචං');
    expect(actualOutput).toContain('!');
  });

  test('Pos_Fun_0024: Convert medium length paragraph with mixed content', async ({ page }) => {
    const inputText = 'mama adha office yanna oona vahinavaa nisaa. Meeting eka 10am thiyanavaa saha mama Documents tika ready karala evanna oona. Eka hariyata karapan, mama oyaata email ekak evannam.';
    const expectedOutput = 'මම අද office යන්න ඕන වහිනවා නිසා. Meeting එක 10am තියෙනවා සහ මම Documents තික ready කරල එවන්න ඕන. එක හරියට කරපන්, මම ඔයාට email එකක් එවන්නම්.';
    
    const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await inputField.fill(inputText);
    await waitForTranslation(page, expectedOutput);
    
    const outputField = page.locator('div.whitespace-pre-wrap.overflow-y-auto');
    const actualOutput = await outputField.textContent();
    
    expect(actualOutput).toContain('office');
    expect(actualOutput).toContain('Meeting');
    expect(actualOutput).toContain('10am');
    expect(actualOutput).toContain('Documents');
  });

});
