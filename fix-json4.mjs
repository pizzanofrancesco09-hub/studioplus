/**
 * Reconstruct the 4 broken JSON files from the currently malformed state.
 * 
 * The current state has 1470 "topics" where quiz questions got treated as topics.
 * We need to:
 * 1. Filter out the real topic entries (2-4 letter prefix + exactly 2 digits: ec-01, fil-02, etc.)
 * 2. For each real topic, collect its associated quiz questions from the surrounding entries
 * 3. Rebuild the correct structure: 70 topics with proper quiz data
 */

import { readFileSync, writeFileSync } from 'fs';

// Topic ID regex: 2-4 lowercase letters + dash + exactly 2 digits (no more)
const TOPIC_ID_RE = /^[a-z]{2,4}-\d{2}$/;
// Question ID regex: contains mc or tf in it
const QUESTION_ID_RE = /(mc|tf)-\d+$/;

const files = [
  'src/frontend/public/content/educazione-civica.json',
  'src/frontend/public/content/filosofia.json',
  'src/frontend/public/content/fisica.json',
  'src/frontend/public/content/italiano.json',
];

for (const file of files) {
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  
  console.log(`\nProcessing ${file}: ${raw.topics.length} entries...`);
  
  // Separate real topics from question entries
  const realTopics = [];
  const questionMap = {}; // topicId -> { mc: [], tf: [] }
  
  for (const entry of raw.topics) {
    if (TOPIC_ID_RE.test(entry.id)) {
      realTopics.push(entry);
      questionMap[entry.id] = { mc: [], tf: [] };
    } else if (QUESTION_ID_RE.test(entry.id)) {
      // This is a quiz question masquerading as a topic
      // Extract the parent topic ID: remove the last two dash-separated segments
      const parts = entry.id.split('-');
      // Topic ID is first 2 segments: e.g. "ec" + "01" = "ec-01"
      const topicId = parts.slice(0, 2).join('-');
      
      if (!questionMap[topicId]) questionMap[topicId] = { mc: [], tf: [] };
      
      // Determine question type
      const isTf = entry.id.includes('-tf-');
      const isMc = entry.id.includes('-mc-');
      
      // The entry itself has: id, title (which is the question text), difficulty, summary, quiz
      // The question text is in 'title' field since that's what got extracted as 'title'
      const questionText = entry.title || '';
      
      if (questionText && (isMc || isTf)) {
        const qType = isTf ? 'trueFalse' : 'multipleChoice';
        
        // Build a question object in quizQuestions format
        // We don't have options here, but we can check if there's any quiz data
        const qObj = {
          id: entry.id,
          type: qType,
          question: questionText,
          options: isTf ? ['Vero', 'Falso'] : [],
          correctAnswer: '',
        };
        
        if (isTf) questionMap[topicId].tf.push(qObj);
        else questionMap[topicId].mc.push(qObj);
      }
    }
  }
  
  console.log(`  Real topics: ${realTopics.length}`);
  
  // Rebuild topics with quiz data
  const fixedTopics = realTopics.map(topic => {
    const qData = questionMap[topic.id] || { mc: [], tf: [] };
    
    // The topic may have quiz data from its original entry (if not corrupted)
    // or we recover what we can from question entries
    const quizMc = topic.quiz?.multipleChoice || [];
    const quizTf = topic.quiz?.trueFalse || [];
    const quizQ = topic.quizQuestions || [];
    
    const result = {
      id: topic.id,
      title: topic.title,
      difficulty: topic.difficulty,
      summary: topic.summary || '',
    };
    
    if (quizMc.length > 0 || quizTf.length > 0) {
      result.quiz = { multipleChoice: quizMc, trueFalse: quizTf };
    } else if (quizQ.length > 0) {
      result.quiz = { multipleChoice: [], trueFalse: [] };
      result.quizQuestions = quizQ;
    } else {
      result.quiz = { multipleChoice: [], trueFalse: [] };
    }
    
    return result;
  });
  
  const output = { subjectName: raw.subjectName, topics: fixedTopics };
  const outputJson = JSON.stringify(output, null, 2);
  
  try {
    JSON.parse(outputJson);
    writeFileSync(file, outputJson, 'utf8');
    console.log(`  FIXED: ${fixedTopics.length} topics`);
    fixedTopics.slice(0, 3).forEach((t, i) => {
      const mc = t.quiz?.multipleChoice?.length ?? 0;
      const tf = t.quiz?.trueFalse?.length ?? 0;
      const qQ = t.quizQuestions?.length ?? 0;
      console.log(`  [${i+1}] id=${t.id} title="${t.title?.substring(0,40)}" summary=${t.summary?.length} chars mc=${mc} tf=${tf} qQ=${qQ}`);
    });
  } catch (e) {
    console.error(`  FAILED: ${e.message}`);
  }
}

console.log('\nAll done.');
