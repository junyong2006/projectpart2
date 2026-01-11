// generate-coverage.js
const fs = require('fs').promises;
const path = require('path');
const v8toIstanbul = require('v8-to-istanbul');
const reports = require('istanbul-reports');
const { createContext } = require('istanbul-lib-report');
const { createCoverageMap } = require('istanbul-lib-coverage');

const TEMP_COVERAGE_DIR = path.join(process.cwd(), 'coverage/temp');
const FINAL_COVERAGE_DIR = path.join(process.cwd(), 'coverage/frontend');
const PUBLIC_DIR = path.join(process.cwd(), 'public');

async function convertCoverage() {
    try {
        await fs.access(TEMP_COVERAGE_DIR);
    } catch {
        console.log('No Playwright coverage data found.');
        return;
    }

    const coverageMap = createCoverageMap();
    const coverageFiles = await fs.readdir(TEMP_COVERAGE_DIR);

    for (const file of coverageFiles) {
        if (!file.endsWith('.json')) continue;

        const v8Coverage = JSON.parse(await fs.readFile(path.join(TEMP_COVERAGE_DIR, file), 'utf-8'));

        for (const entry of v8Coverage) {
            if (!entry.url || !entry.source) continue;

            if (!entry.url.endsWith('.js') ||
                (entry.url.startsWith('http') && !entry.url.includes('localhost')) ||
                entry.url.includes('node_modules')) {
                console.warn(`Skipping: ${entry.url}`);
                continue;
            }

            let localPath;
            if (entry.url.startsWith('http://localhost:5050/')) {

                const relativePath = entry.url.replace('http://localhost:5050/', '');
                localPath = path.join(PUBLIC_DIR, relativePath);
            } else if (entry.url.startsWith('file://')) {

                localPath = entry.url.replace('file://', '');
            } else {

                continue;
            }

            try {
                const converter = v8toIstanbul(localPath, 0, { source: entry.source });
                await converter.load();
                converter.applyCoverage(entry.functions);
                coverageMap.merge(converter.toIstanbul());
            } catch (err) {
                console.warn(`Failed to process coverage for ${entry.url}: ${err.message}`);
            }
        }
    }

    if (!Object.keys(coverageMap.data).length) {
        console.log('No coverage data could be converted.');
        return;
    }

    try {
        await fs.access(FINAL_COVERAGE_DIR);
    } catch {
        await fs.mkdir(FINAL_COVERAGE_DIR, { recursive: true });
    }

    const context = createContext({ dir: FINAL_COVERAGE_DIR, coverageMap });
    ['html', 'lcovonly'].forEach(type => reports.create(type).execute(context));

    console.log(`Frontend coverage report generated in: ${FINAL_COVERAGE_DIR}`);
}

convertCoverage();
