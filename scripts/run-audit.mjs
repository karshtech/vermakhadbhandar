import http from 'http';
import fs from 'fs';
import path from 'path';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const distDir = path.resolve('dist');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// Start local static server
const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath.endsWith('/')) reqPath += 'index.html';
  let filePath = path.join(distDir, reqPath);

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const htmlWithIndex = path.join(filePath, 'index.html');
    if (fs.existsSync(htmlWithIndex)) {
      filePath = htmlWithIndex;
    } else {
      filePath = path.join(distDir, 'index.html');
    }
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  try {
    const data = fs.readFileSync(filePath);
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
    });
    res.end(data);
  } catch (err) {
    res.writeHead(404);
    res.end('Not found');
  }
});

const PORT = 4173;
server.listen(PORT, '127.0.0.1', async () => {
  console.log(`Local production server listening at http://127.0.0.1:${PORT}`);
  const targetUrl = process.argv[2] || `http://127.0.0.1:${PORT}/`;
  const reportPath = path.resolve('lighthouse-report.json');

  console.log(`Starting headless Chrome with clean profile (no extensions)...`);
  let chrome;
  try {
    chrome = await chromeLauncher.launch({
      chromeFlags: [
        '--headless=new',
        '--disable-extensions',
        '--no-sandbox',
        '--disable-gpu',
        '--disable-dev-shm-usage',
        '--disable-background-networking',
        '--disable-default-apps',
        '--disable-sync',
        '--incognito',
      ],
    });

    console.log(`Chrome started on debugging port ${chrome.port}. Running mobile Lighthouse audit...`);

    const runnerResult = await lighthouse(targetUrl, {
      port: chrome.port,
      output: 'json',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      formFactor: 'mobile',
      screenEmulation: {
        mobile: true,
        width: 390,
        height: 844,
        deviceScaleFactor: 3,
        disabled: false,
      },
      throttlingMethod: 'simulate',
    });

    const reportJson = runnerResult.report;
    fs.writeFileSync(reportPath, reportJson, 'utf-8');

    const lhr = runnerResult.lhr;
    const cats = lhr.categories;
    const auds = lhr.audits;

    console.log('\n================ LIGHTHOUSE BASELINE RESULTS ================');
    console.log(`Performance:    ${Math.round((cats.performance?.score || 0) * 100)}`);
    console.log(`Accessibility:  ${Math.round((cats.accessibility?.score || 0) * 100)}`);
    console.log(`Best Practices: ${Math.round((cats['best-practices']?.score || 0) * 100)}`);
    console.log(`SEO:            ${Math.round((cats.seo?.score || 0) * 100)}`);
    console.log('----------------------------------------------------');
    console.log(`FCP:         ${auds['first-contentful-paint']?.displayValue} (${auds['first-contentful-paint']?.numericValue?.toFixed(0)} ms)`);
    console.log(`LCP:         ${auds['largest-contentful-paint']?.displayValue} (${auds['largest-contentful-paint']?.numericValue?.toFixed(0)} ms)`);
    console.log(`TBT:         ${auds['total-blocking-time']?.displayValue} (${auds['total-blocking-time']?.numericValue?.toFixed(0)} ms)`);
    console.log(`CLS:         ${auds['cumulative-layout-shift']?.displayValue} (${auds['cumulative-layout-shift']?.numericValue?.toFixed(3)})`);
    console.log(`Speed Index: ${auds['speed-index']?.displayValue} (${auds['speed-index']?.numericValue?.toFixed(0)} ms)`);
    console.log('----------------------------------------------------');

    const lcpElem = auds['largest-contentful-paint-element'];
    if (lcpElem?.details?.items?.[0]) {
      console.log('LCP Element Details:');
      console.log(JSON.stringify(lcpElem.details.items[0], null, 2));
    }

    // Key diagnostic opportunities
    console.log('----------------- KEY DIAGNOSTICS ------------------');
    const opps = [
      'render-blocking-resources',
      'server-response-time',
      'uses-responsive-images',
      'offscreen-images',
      'unminified-css',
      'unminified-javascript',
      'unused-css-rules',
      'unused-javascript',
      'uses-optimized-images',
      'modern-image-formats',
      'uses-text-compression',
      'total-byte-weight',
      'dom-size',
      'mainthread-work-breakdown',
      'bootup-time',
      'font-display',
      'layout-shifts',
      'third-party-summary',
      'network-requests',
    ];

    for (const opp of opps) {
      if (auds[opp]) {
        const item = auds[opp];
        if (item.score !== 1 || item.numericValue > 0) {
          console.log(`[${opp}] score=${item.score} value=${item.displayValue || item.numericValue}`);
          if (item.details?.overallSavingsMs) {
            console.log(`  -> Estimated savings: ${item.details.overallSavingsMs} ms`);
          }
          if (item.details?.overallSavingsBytes) {
            console.log(`  -> Estimated savings: ${(item.details.overallSavingsBytes / 1024).toFixed(1)} KB`);
          }
        }
      }
    }
    console.log('====================================================\n');
  } catch (err) {
    console.error('Lighthouse audit failed:', err);
  } finally {
    if (chrome) await chrome.kill();
    server.close();
    process.exit(0);
  }
});
