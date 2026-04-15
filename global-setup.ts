import fs from 'fs';
import path from 'path';

/**
 * Runs once before all tests. Clears Allure raw results so each run starts fresh.
 */
export default async function globalSetup(): Promise<void> {
    const allureResultsDir = path.join(__dirname, 'allure-results');
    if (fs.existsSync(allureResultsDir)) {
        fs.rmSync(allureResultsDir, { recursive: true, force: true });
    }
}
