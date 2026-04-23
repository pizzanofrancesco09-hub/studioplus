/**
 * Fix corrupted JSON files where summary strings were truncated by a tool
 * that inserted "(line truncated to 2000 chars)\n" directly into the JSON string,
 * breaking the JSON structure. This script:
 * 1. Reads the raw file as text
 * 2. Detects the truncation artifact pattern
 * 3. Rebuilds each topic by reading the fields separately using regex on the raw text
 * 4. Replaces the summaries with truncated (but valid) versions
 * 5. Writes valid JSON back
 */

import { readFileSync, writeFileSync } from 'fs';

const TRUNCATION_MARKER = ' (line truncated to 2000 chars)';

/**
 * Safely extract a field value from a raw JSON-like text fragment
 * using a simple state machine that handles the actual corrupted files.
 */
function extractStringField(text, fieldName) {
  // Find the field key
  const keyPattern = `"${fieldName}"`;
  const keyIdx = text.indexOf(keyPattern);
  if (keyIdx === -1) return null;
  
  // Find the colon after the key
  let colonIdx = keyIdx + keyPattern.length;
  while (colonIdx < text.length && (text[colonIdx] === ' ' || text[colonIdx] === '\t')) colonIdx++;
  if (text[colonIdx] !== ':') return null;
  colonIdx++;
  
  // Skip whitespace after colon
  while (colonIdx < text.length && (text[colonIdx] === ' ' || text[colonIdx] === '\t' || text[colonIdx] === '\n' || text[colonIdx] === '\r')) colonIdx++;
  
  // Must start with a quote
  if (text[colonIdx] !== '"') return null;
  
  // Extract string value - read until unescaped closing quote or end of "safe" text
  let value = '';
  let i = colonIdx + 1;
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
      else value += '\\' + c;
      escaped = false;
      i++;
      continue;
    }
    
    if (c === '\\') {
      escaped = true;
      i++;
      continue;
    }
    
    if (c === '"') {
      // Closing quote
      return value;
    }
    
    // STOP at control characters (they break JSON) — the string is truncated here
    if (code < 0x20) {
      // Truncation point — return what we have
      return value;
    }
    
    value += c;
    i++;
  }
  
  return value;
}

const files = [
  'src/frontend/public/content/educazione-civica.json',
  'src/frontend/public/content/filosofia.json',
  'src/frontend/public/content/fisica.json',
  'src/frontend/public/content/italiano.json',
];

for (const file of files) {
  const raw = readFileSync(file, 'utf8');
  
  console.log(`Processing ${file}...`);
  
  // First check if already valid
  try {
    JSON.parse(raw);
    console.log(`  Already valid JSON, skipping.`);
    continue;
  } catch (_) {
    // Continue with fix
  }
  
  // Strategy: we need to parse the corrupted JSON.
  // The problem: summary strings contain literal control chars followed by
  // what should be JSON structure (quiz fields etc.) that got embedded in the string.
  //
  // We'll use a two-pass approach:
  // 1. First find all topic boundaries by looking for the "id" field pattern
  // 2. For each topic, extract fields using our safe extractor
  // 3. For quiz/quizQuestions, we need to find valid JSON chunks
  
  // Split into topic blocks by finding pattern: {"id": "
  // We look for the pattern that starts each topic object
  const topicPattern = /\{\s*\n?\s*"id"\s*:/g;
  const topicStarts = [];
  let m;
  while ((m = topicPattern.exec(raw)) !== null) {
    topicStarts.push(m.index);
  }
  
  console.log(`  Found ${topicStarts.length} topic starts`);
  
  const topics = [];
  
  for (let ti = 0; ti < topicStarts.length; ti++) {
    const start = topicStarts[ti];
    const end = ti + 1 < topicStarts.length ? topicStarts[ti + 1] : raw.length;
    const block = raw.substring(start, end);
    
    // Extract basic string fields
    const id = extractStringField(block, 'id');
    const title = extractStringField(block, 'title');
    const difficulty = extractStringField(block, 'difficulty');
    let summary = extractStringField(block, 'summary');
    
    if (!id) {
      console.log(`  Skip block at ${start}: no id`);
      continue;
    }
    
    // Remove truncation marker if present
    if (summary && summary.includes(TRUNCATION_MARKER)) {
      summary = summary.substring(0, summary.indexOf(TRUNCATION_MARKER)).trim();
    }
    
    // Now extract quiz/quizQuestions
    // These might be valid JSON if the summary corruption doesn't bleed into them
    // Find the quiz section after the summary truncation point
    
    let quizData = null;
    let quizQuestionsData = null;
    
    // Look for "quiz": { in the block
    const quizIdx = block.indexOf('"quiz"');
    const quizQIdx = block.indexOf('"quizQuestions"');
    
    if (quizIdx !== -1) {
      // Try to extract the quiz object
      const quizStart = block.indexOf('{', quizIdx + 6);
      if (quizStart !== -1) {
        // Find matching closing brace
        let depth = 1;
        let i = quizStart + 1;
        while (i < block.length && depth > 0) {
          if (block[i] === '{') depth++;
          else if (block[i] === '}') depth--;
          i++;
        }
        const quizJson = block.substring(quizStart, i);
        try {
          quizData = JSON.parse(quizJson);
        } catch (_) {
          // Quiz JSON is also corrupted, use empty
          quizData = { multipleChoice: [], trueFalse: [] };
        }
      }
    }
    
    if (quizQIdx !== -1) {
      // Try to extract the quizQuestions array
      const arrStart = block.indexOf('[', quizQIdx + 15);
      if (arrStart !== -1) {
        let depth = 1;
        let i = arrStart + 1;
        while (i < block.length && depth > 0) {
          if (block[i] === '[' || block[i] === '{') depth++;
          else if (block[i] === ']' || block[i] === '}') depth--;
          i++;
        }
        const arrJson = block.substring(arrStart, i);
        try {
          quizQuestionsData = JSON.parse(arrJson);
        } catch (e) {
          // Array also corrupted — try to recover valid portion
          quizQuestionsData = [];
        }
      }
    }
    
    const topic = {
      id,
      title: title || id,
      difficulty: difficulty || 'media',
      summary: summary || '',
    };
    
    if (quizData && (quizData.multipleChoice?.length > 0 || quizData.trueFalse?.length > 0)) {
      topic.quiz = quizData;
    } else if (quizQuestionsData && quizQuestionsData.length > 0) {
      topic.quiz = { multipleChoice: [], trueFalse: [] };
      topic.quizQuestions = quizQuestionsData;
    } else if (quizData) {
      topic.quiz = quizData;
    } else {
      topic.quiz = { multipleChoice: [], trueFalse: [] };
    }
    
    topics.push(topic);
  }
  
  // Reconstruct the subject JSON
  // Extract subjectName from the start of the file
  const subjectNameMatch = raw.match(/"subjectName"\s*:\s*"([^"]+)"/);
  const subjectName = subjectNameMatch ? subjectNameMatch[1] : 'Unknown';
  
  const output = {
    subjectName,
    topics,
  };
  
  const outputJson = JSON.stringify(output, null, 2);
  
  // Final validation
  try {
    JSON.parse(outputJson);
    writeFileSync(file, outputJson, 'utf8');
    console.log(`  FIXED: ${topics.length} topics, subjectName="${subjectName}"`);
    
    // Check a few summaries
    for (let i = 0; i < Math.min(3, topics.length); i++) {
      const t = topics[i];
      console.log(`  Topic ${i+1}: id=${t.id}, summary length=${t.summary?.length || 0}`);
    }
  } catch (e) {
    console.error(`  STILL BROKEN: ${e.message}`);
  }
}

console.log('\nDone.');
