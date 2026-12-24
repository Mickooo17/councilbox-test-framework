import { defineConfig } from '@playwright/test';

/**
 * Playwright merge-reports configuration used in CI to combine sharded blob reports
 * into a single normalized Trace JSON (with screenshots & error-context embedded in-process
 * before Playwright cleans up the temporary extracted blob directory).
 */
export default defineConfig({
  reporter: [
    ['line'],
    [
      './trace-dashboard/reporter.mjs',
      {
        title: 'Councilbox',
        jsonOutputFile: 'playwright-merged.json',
        writeHtml: false,
        history: false,
        skipContentTypes: ['video/', 'application/zip'],
        maxAttachmentBytes: 2 * 1024 * 1024,
        maxTotalAttachmentBytes: 15 * 1024 * 1024,
      },
    ],
  ],
});
