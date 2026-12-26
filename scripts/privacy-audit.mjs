import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const IGNORE_DIRS = new Set(['node_modules', 'dist', '.git', '.vercel']);
const IGNORE_FILES = new Set(['privacy-audit.mjs', 'GENERIC_DEMO_GUIDE.md']);

const FORBIDDEN_PATTERNS = [
  { label: 'Original business name', regex: /penrith\s*driving\s*school/i },
  { label: 'Original domain', regex: /penrithdrivingschool/i },
  { label: 'Original city/suburb reference', regex: /\bpenrith\b/i },
  { label: 'Sister business domain', regex: /pdsvehicleinspections/i },
  { label: 'Original licence number', regex: /mvrl51916/i },
  { label: 'Original instructor name (Geoff)', regex: /\bgeoff\b/i },
  { label: 'Original instructor name (Marina)', regex: /\bmarina\b/i },
  { label: 'Original primary phone', regex: /0426\s*446\s*955|0426446955/ },
  { label: 'Original secondary phone', regex: /0433\s*377\s*173|0433377173/ },
  { label: 'Original suburb (Glenmore Park)', regex: /glenmore\s*park/i },
  { label: 'Original suburb (Jordan Springs)', regex: /jordan\s*springs/i },
  { label: 'Original suburb (Cranebrook)', regex: /cranebrook/i },
  { label: 'Original suburb (Emu Plains)', regex: /emu\s*plains/i },
  { label: 'Original meeting point (Jamison Park)', regex: /jamison\s*park/i },
  { label: 'Original agency (Service NSW / Transport for NSW)', regex: /service\s*nsw|transport\s*for\s*nsw|penrith\s*nsw|nsw\s*learner/i },
  { label: 'Original map coordinates', regex: /-33\.7688279|150\.6947391/ },
];

const TEXT_EXTENSIONS = new Set([
  '.js', '.jsx', '.ts', '.tsx', '.css', '.html', '.json', '.md', '.svg', '.webmanifest', '.yml', '.yaml',
]);

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, results);
    } else if (!IGNORE_FILES.has(entry.name)) {
      const ext = path.extname(entry.name).toLowerCase();
      if (TEXT_EXTENSIONS.has(ext)) results.push(full);
    }
  }
  return results;
}

const files = walk(ROOT);
const findings = [];

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(line)) {
        findings.push(`${rel}:${idx + 1} [${rule.label}] -> ${line.trim().slice(0, 120)}`);
      }
    }
  });
}

if (findings.length > 0) {
  console.error('Privacy audit FAILED. Client-specific references detected:');
  findings.forEach((f) => console.error('  -', f));
  process.exit(1);
}

console.log(`Privacy audit PASSED across ${files.length} files. Zero client references found.`);
