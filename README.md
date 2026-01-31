# Swift Translator - Automated Testing Project

## Overview
This project contains automated tests for the Swift Translator application (https://www.swifttranslator.com/) which converts Singlish text to Sinhala.

## Test Coverage
- **24 Positive Functional Tests**: Verify correct Singlish to Sinhala conversion
- **10 Negative Functional Tests**: Verify system behavior with incorrect/edge case inputs
- **1 UI Test**: Verify real-time output update functionality (3 variations)
- **Total**: 35 automated test cases

For detailed test case specifications, see `Test cases.csv`
For test execution instructions, see `TEST_EXECUTION_GUIDE.md`
For test implementation mapping, see `TEST_CASE_MAPPING.md`

## Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Quick Start

```bash
# Clone repository
git clone <your-repository-url>
cd swift-translator-tests

# Install dependencies
npm install

# Install browsers
npx playwright install chromium

# Run all tests
npm test

# View report
npm run report
```

For detailed instructions, see [TEST_EXECUTION_GUIDE.md](TEST_EXECUTION_GUIDE.md)

## Installation

### Step 1: Clone the repository
```bash
git clone <your-repository-url>
cd swift-translator-tests
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Install Playwright browsers
```bash
npx playwright install chromium
```

## Running Tests

### Run all tests (headless mode)
```bash
npm test
```

### Run tests with browser UI visible
```bash
npm run test:headed
```

### Run tests in Playwright UI mode (interactive)
```bash
npm run test:ui
```

### View test report
After running tests, view the HTML report:
```bash
npm run report
```

## Project Structure
```
swift-translator-tests/
├── tests/
│   ├── positive-functional.spec.js    # 24 positive test cases
│   ├── negative-functional.spec.js    # 10 negative test cases
│   └── ui-tests.spec.js               # 1 UI test case (3 variations)
├── playwright.config.js               # Playwright configuration
├── package.json                       # Project dependencies
├── Test cases.csv                     # Complete test case specifications
├── TEST_EXECUTION_GUIDE.md            # Detailed test execution guide
├── TEST_CASE_MAPPING.md               # Test case to code mapping
├── GIT_REPOSITORY_LINK.txt            # Git repository link instructions
└── README.md                          # This file
```

## Test Categories

### Positive Functional Tests (Pos_Fun_0001 to Pos_Fun_0024)
These tests verify that the translator correctly converts various types of Singlish inputs:
- Simple, compound, and complex sentences
- Different tenses (past, present, future)
- Questions and commands
- Greetings, requests, and responses
- Mixed Singlish + English content
- Various input lengths (short, medium, long)
- Punctuation, numbers, and special formats

### Negative Functional Tests (Neg_Fun_0001 to Neg_Fun_0010)
These tests verify system behavior with problematic inputs:
- Misspelled words
- Joined words without spaces
- Incorrect vowel combinations
- Missing characters
- Extreme repetition
- Wrong transliteration patterns
- Formatting issues

### UI Tests (Pos_UI_0001)
Tests the user interface behavior:
- Real-time output update while typing (character by character)
- Instant output update on paste
- Output updates when editing text

All UI tests verify that translation happens in real-time without requiring button clicks.

## Test Results
All test results are recorded in the CSV file: `Test cases.csv`

Each test case includes:
- Test ID
- Test name
- Input length type (S/M/L)
- Input text
- Expected output
- Actual output
- Status (Pass/Fail)
- Justification
- Coverage details

## Notes
- The application is designed for standard Singlish-to-Sinhala transliteration
- Chat-style shorthand (e.g., "Thx", "u", "gr8") is not supported
- Refer to the application's Help page for correct Singlish character combinations

## Troubleshooting

### Tests are failing
- Ensure you have internet connection (tests access live website)
- Check if the website https://www.swifttranslator.com/ is accessible
- Make sure Playwright browsers are installed: `npx playwright install chromium`

### Installation issues
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

## Assignment Details
- **Course**: IT3040 - ITPM
- **Assignment**: Assignment 1
- **Academic Year**: Year 3, Semester 1
- **Institution**: BSc (Hons) in Information Technology

## Contact
For questions or issues, contact the assignment coordinator.
