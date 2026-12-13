import fs from 'node:fs';
import path from 'node:path';

/**
 * Custom Vitest v4/v5 reporter that generates a self-contained HTML test report
 * at test-results/index.html on every `npm test` run.
 */
export default class HtmlTestReporter {
  onTestRunEnd(testModules = [], unhandledErrors = []) {
    const outDir = path.resolve(process.cwd(), 'test-results');
    const outFile = path.join(outDir, 'index.html');
    fs.mkdirSync(outDir, { recursive: true });

    let total = 0;
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    let totalDuration = 0;

    const fileSections = testModules.map((mod) => {
      const relName = path.relative(process.cwd(), mod.moduleId).replace(/\\/g, '/');
      const tests = [];

      for (const testCase of mod.children.allTests()) {
        total++;
        const res = testCase.result();
        const diag = testCase.diagnostic();
        const state = res?.state || 'unknown';
        const dur = diag?.duration ?? 0;
        totalDuration += dur;

        if (state === 'passed') passed++;
        else if (state === 'failed') failed++;
        else skipped++;

        const fullName = testCase.fullName || testCase.name;
        const suite = fullName.endsWith(`> ${testCase.name}`)
          ? fullName.slice(0, fullName.length - testCase.name.length - 2).trim()
          : '';

        tests.push({
          suite,
          name: testCase.name,
          state,
          duration: dur.toFixed(1),
          error: res?.errors?.[0]?.message || '',
        });
      }

      const filePassed = tests.filter((t) => t.state === 'passed').length;
      return { relName, tests, filePassed };
    });

    const escapeHtml = (str) =>
      String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const timestamp = new Date().toLocaleString();
    const allOk = failed === 0 && unhandledErrors.length === 0;
    const statusLabel = allOk ? 'ALL PASSED' : 'FAILED';
    const statusColor = allOk ? '#059669' : '#dc2626';

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Portfolio Test Report — Vitest</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', system-ui, sans-serif; background: #f5f3ff; color: #1e293b; padding: 32px 20px; line-height: 1.5; }
    .container { max-width: 1000px; margin: 0 auto; }
    .header { background: linear-gradient(135deg, #ede9fe, #e0f2fe, #d1fae5); border: 1px solid #ddd6fe; border-radius: 18px; padding: 24px 28px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
    .header h1 { font-size: 22px; font-weight: 800; color: #0f172a; }
    .header p { font-size: 13px; color: #475569; margin-top: 4px; }
    .status-pill { padding: 6px 16px; border-radius: 999px; font-size: 12px; font-weight: 800; color: #fff; background: ${statusColor}; letter-spacing: 0.06em; }
    .summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom: 24px; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 14px 18px; box-shadow: 0 4px 12px rgba(15,23,42,0.04); }
    .card .val { font-size: 24px; font-weight: 800; color: #0f172a; }
    .card .lbl { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; margin-top: 2px; }
    .file-block { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; margin-bottom: 18px; overflow: hidden; box-shadow: 0 4px 14px rgba(15,23,42,0.04); }
    .file-head { padding: 14px 20px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; font-weight: 700; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { padding: 10px 18px; text-align: left; border-bottom: 1px solid #f1f5f9; }
    th { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; background: #fcfcfd; }
    tr:last-child td { border-bottom: none; }
    .badge { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; text-transform: uppercase; }
    .pass { background: #d1fae5; color: #065f46; }
    .fail { background: #fee2e2; color: #991b1b; }
    .skip { background: #fef3c7; color: #92400e; }
    .suite { color: #64748b; font-size: 12px; }
    .err { color: #b91c1c; font-family: Consolas, monospace; font-size: 12px; margin-top: 4px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div>
        <h1>Sanmati Portfolio — Automated Test Report</h1>
        <p>Generated on ${escapeHtml(timestamp)} &bull; Vitest Unit, Integrity &amp; Functional Suites</p>
      </div>
      <span class="status-pill">${statusLabel}</span>
    </div>

    <div class="summary">
      <div class="card"><div class="val">${total}</div><div class="lbl">Total Tests</div></div>
      <div class="card"><div class="val" style="color:#059669">${passed}</div><div class="lbl">Passed</div></div>
      <div class="card"><div class="val" style="color:#dc2626">${failed}</div><div class="lbl">Failed</div></div>
      <div class="card"><div class="val">${skipped}</div><div class="lbl">Skipped</div></div>
      <div class="card"><div class="val">${(totalDuration / 1000).toFixed(2)}s</div><div class="lbl">Test Duration</div></div>
    </div>

    ${fileSections
      .map(
        (sec) => `
    <div class="file-block">
      <div class="file-head">
        <span>${escapeHtml(sec.relName)}</span>
        <span style="font-size:12px; color:#475569">${sec.filePassed}/${sec.tests.length} passed</span>
      </div>
      <table>
        <thead>
          <tr><th>Status</th><th>Suite</th><th>Test Case</th><th>Duration</th></tr>
        </thead>
        <tbody>
          ${sec.tests
            .map(
              (t) => `
          <tr>
            <td><span class="badge ${t.state === 'passed' ? 'pass' : t.state === 'failed' ? 'fail' : 'skip'}">${escapeHtml(t.state)}</span></td>
            <td class="suite">${escapeHtml(t.suite)}</td>
            <td>
              ${escapeHtml(t.name)}
              ${t.error ? `<div class="err">${escapeHtml(t.error)}</div>` : ''}
            </td>
            <td>${escapeHtml(t.duration)} ms</td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>`
      )
      .join('')}
  </div>
</body>
</html>`;

    fs.writeFileSync(outFile, html, 'utf8');

    const jsonReport = {
      generatedAt: new Date().toISOString(),
      status: statusLabel,
      summary: {
        total,
        passed,
        failed,
        skipped,
        durationMs: Number(totalDuration.toFixed(1)),
      },
      files: fileSections.map((sec) => ({
        file: sec.relName,
        passed: sec.filePassed,
        total: sec.tests.length,
        tests: sec.tests,
      })),
    };
    const jsonFile = path.join(outDir, 'results.json');
    fs.writeFileSync(jsonFile, JSON.stringify(jsonReport, null, 2), 'utf8');

    const txtLines = [
      `Sanmati Portfolio — Automated Test Report`,
      `Generated: ${timestamp}`,
      `Status: ${statusLabel} (${passed}/${total} passed, ${failed} failed, ${skipped} skipped in ${(totalDuration / 1000).toFixed(2)}s)`,
      ``,
      ...fileSections.flatMap((sec) => [
        `[${sec.relName}] (${sec.filePassed}/${sec.tests.length} passed)`,
        ...sec.tests.map(
          (t) =>
            `  - [${t.state.toUpperCase()}] ${t.suite ? `${t.suite} > ` : ''}${t.name} (${t.duration} ms)${t.error ? `\n      Error: ${t.error}` : ''}`
        ),
        ``,
      ]),
    ];
    const txtFile = path.join(outDir, 'results.txt');
    fs.writeFileSync(txtFile, txtLines.join('\n'), 'utf8');

    console.log(`\nTest Reports generated:\n  HTML: ${outFile}\n  JSON: ${jsonFile}\n  TXT:  ${txtFile}`);
  }
}
