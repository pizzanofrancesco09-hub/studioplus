/**
 * Fix corrupted JSON files where summary strings were truncated by a tool
 * that inserted "(line truncated to 2000 chars)\n" directly into the JSON string.
 * 
 * The corruption causes each topic's summary string to contain a literal newline,
 * making the JSON invalid. We fix by:
 * 1. Reading raw bytes
 * 2. Identifying each REAL topic block (not question blocks)
 * 3. Extracting fields safely, truncating summaries at bad chars
 * 4. Rebuilding valid JSON
 */

import { readFileSync, writeFileSync } from 'fs';

const TRUNCATION_MARKER = ' (line truncated to 2000 chars)';

// Topic ID patterns: 2-4 letter prefix + dash + 2-digit number ONLY (no more dashes after)
// e.g. "it-01", "ec-02", "fil-01", "fis-31" -- NOT "it-01-mc-1"
const TOPIC_ID_RE = /^[a-z]{2,4}-\d{2}$/;

/**
 * Extract a simple string field value from a text block.
 * Stops at unescaped control characters (treating them as end of string).
 */
function extractStringField(text, fieldName) {
  const keyPattern = `"${fieldName}"`;
  const keyIdx = text.indexOf(keyPattern);
  if (keyIdx === -1) return null;

  let i = keyIdx + keyPattern.length;
  // Skip whitespace and colon
  while (i < text.length && /[\s:]/.test(text[i])) i++;
  if (text[i] !== '"') return null;
  i++; // skip opening quote

  let value = '';
  let escaped = false;
  while (i < text.length) {
    const c = text[i];
    const code = c.charCodeAt(0);

    if (escaped) {
      if (c === 'n') value += '\n';
      else if (c === 'r') value += '\r';
      else if (c === 't') value += '\t';
      else if (c === '"') value += '"';
      else if (c === '\\') value += '\\';
      else if (c === '/') value += '/';
      else value += '\\' + c;
      escaped = false;
      i++;
      continue;
    }

    if (c === '\\') { escaped = true; i++; continue; }
    if (c === '"') return value; // closing quote
    if (code < 0x20) return value; // control char = end of corrupted string

    value += c;
    i++;
  }
  return value;
}

/**
 * Find the start of a JSON array/object and extract it.
 * Returns parsed value or null if extraction fails.
 */
function extractJsonValue(text, fieldName) {
  const keyPattern = `"${fieldName}"`;
  const keyIdx = text.indexOf(keyPattern);
  if (keyIdx === -1) return null;

  let i = keyIdx + keyPattern.length;
  while (i < text.length && /[\s:]/.test(text[i])) i++;

  const opener = text[i];
  const closer = opener === '{' ? '}' : opener === '[' ? ']' : null;
  if (!closer) return null;

  let depth = 1;
  i++;
  const start = i - 1;
  while (i < text.length && depth > 0) {
    const c = text[i];
    if (c === opener) depth++;
    else if (c === closer) depth--;
    else if (c === '"') {
      // Skip string to avoid counting braces inside strings
      i++;
      while (i < text.length && text[i] !== '"') {
        if (text[i] === '\\') i++;
        i++;
      }
    }
    i++;
  }

  const chunk = text.substring(start, i);
  try {
    return JSON.parse(chunk);
  } catch (_) {
    return null;
  }
}

const files = [
  'src/frontend/public/content/educazione-civica.json',
  'src/frontend/public/content/filosofia.json',
  'src/frontend/public/content/fisica.json',
  'src/frontend/public/content/italiano.json',
];

for (const file of files) {
  const raw = readFileSync(file, 'utf8');

  console.log(`\nProcessing ${file} (${raw.length} bytes)...`);

  // First check if already valid
  try {
    const parsed = JSON.parse(raw);
    console.log(`  Already valid JSON with ${parsed.topics?.length} topics, skipping.`);
    continue;
  } catch (_) {
    // Continue with fix
  }

  // Extract subjectName
  const subjectNameMatch = raw.match(/"subjectName"\s*:\s*"([^"]+)"/);
  const subjectName = subjectNameMatch ? subjectNameMatch[1] : 'Unknown';

  // Find topic-level objects only.
  // Topic IDs match: 2-4 lowercase letters + dash + 2 digits (no trailing -mc/-tf suffix)
  // Pattern: "id": "xx-dd" where xx = 2-4 letters, dd = exactly 2 digits
  const topicIdRe = /"id"\s*:\s*"([a-z]{2,4}-\d{2})"/g;
  
  // Find all positions where topic-level IDs appear
  const topicPositions = [];
  let m;
  while ((m = topicIdRe.exec(raw)) !== null) {
    // Walk back to find the { that opens this object
    let openBrace = m.index;
    while (openBrace > 0 && raw[openBrace] !== '{') openBrace--;
    topicPositions.push({ blockStart: openBrace, id: m[1] });
  }

  console.log(`  Found ${topicPositions.length} topic-level IDs`);

  const topics = [];

  for (let ti = 0; ti < topicPositions.length; ti++) {
    const { blockStart, id } = topicPositions[ti];
    const blockEnd = ti + 1 < topicPositions.length
      ? topicPositions[ti + 1].blockStart
      : raw.length;
    const block = raw.substring(blockStart, blockEnd);

    const title = extractStringField(block, 'title') || id;
    const difficulty = extractStringField(block, 'difficulty') || 'media';
    let summary = extractStringField(block, 'summary') || '';

    // Remove truncation marker artifact if present
    const markerIdx = summary.indexOf(TRUNCATION_MARKER);
    if (markerIdx !== -1) {
      summary = summary.substring(0, markerIdx).trim();
    }

    // Extract quiz questions
    // Try Format A: "quiz": { "multipleChoice": [...], "trueFalse": [...] }
    const quizObj = extractJsonValue(block, 'quiz');
    // Try Format B: "quizQuestions": [...]
    const quizQArr = extractJsonValue(block, 'quizQuestions');

    // Determine which to use
    const quizAHasContent = quizObj
      && ((quizObj.multipleChoice?.length ?? 0) > 0 || (quizObj.trueFalse?.length ?? 0) > 0);

    const topic = {
      id,
      title,
      difficulty,
      summary,
    };

    if (quizAHasContent) {
      topic.quiz = quizObj;
    } else if (quizQArr && quizQArr.length > 0) {
      topic.quiz = { multipleChoice: [], trueFalse: [] };
      topic.quizQuestions = quizQArr;
    } else if (quizObj) {
      topic.quiz = quizObj;
    } else {
      topic.quiz = { multipleChoice: [], trueFalse: [] };
    }

    topics.push(topic);
  }

  const output = { subjectName, topics };
  const outputJson = JSON.stringify(output, null, 2);

  try {
    JSON.parse(outputJson);
    writeFileSync(file, outputJson, 'utf8');
    console.log(`  FIXED: ${topics.length} topics`);
    topics.slice(0, 3).forEach((t, i) => {
      console.log(`  [${i+1}] id=${t.id}, summary=${t.summary?.length || 0} chars, quiz mc=${t.quiz?.multipleChoice?.length ?? 0} tf=${t.quiz?.trueFalse?.length ?? 0} qQ=${t.quizQuestions?.length ?? 0}`);
    });
  } catch (e) {
    console.error(`  STILL BROKEN: ${e.message}`);
  }
}

console.log('\nAll done.');
