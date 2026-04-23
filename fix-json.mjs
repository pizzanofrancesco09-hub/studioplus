import { readFileSync, writeFileSync } from 'fs';

const files = [
  'src/frontend/public/content/educazione-civica.json',
  'src/frontend/public/content/filosofia.json',
  'src/frontend/public/content/fisica.json',
  'src/frontend/public/content/italiano.json',
];

for (const file of files) {
  const raw = readFileSync(file, 'utf8');

  // Parse character by character, escaping control chars found inside JSON strings
  let result = '';
  let inStr = false;
  let escaped = false;

  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    const code = c.charCodeAt(0);

    if (escaped) {
      result += c;
      escaped = false;
      continue;
    }

    if (c === '\\') {
      result += c;
      if (inStr) escaped = true;
      continue;
    }

    if (c === '"') {
      result += c;
      inStr = !inStr;
      continue;
    }

    if (inStr && code < 0x20) {
      // Control character inside string — replace with JSON escape
      if (code === 10) result += '\\n';
      else if (code === 13) result += '\\r';
      else if (code === 9) result += '\\t';
      else result += '\\u' + code.toString(16).padStart(4, '0');
      continue;
    }

    result += c;
  }

  // Verify it parses now
  try {
    const parsed = JSON.parse(result);
    // Sanity check: at least 10 topics
    if (!parsed.topics || parsed.topics.length < 10) {
      console.error('SANITY FAIL: too few topics in', file, parsed.topics?.length);
      continue;
    }
    // Check first topic has a summary
    if (!parsed.topics[0].summary) {
      console.error('SANITY FAIL: first topic has no summary in', file);
      continue;
    }
    writeFileSync(file, result, 'utf8');
    console.log(`Fixed: ${file} (${parsed.topics.length} topics, first summary length: ${parsed.topics[0].summary.length})`);
  } catch (e) {
    console.error('STILL BROKEN:', file, e.message);
  }
}
