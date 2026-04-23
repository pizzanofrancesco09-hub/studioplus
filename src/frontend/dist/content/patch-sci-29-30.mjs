import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dir = __dirname;

// Load the backup which has valid JSON with all 70 summaries but minimal quiz data
const bakPath = join(dir, 'scienze.json.bak');
const bakData = JSON.parse(readFileSync(bakPath, 'utf8'));
console.log('Backup loaded. Topics:', bakData.topics.length);

// The current file is broken JSON due to truncation artifacts in summaries.
// We need to extract quiz data from it using regex since we cannot parse it as JSON.
const currentRaw = readFileSync(join(dir, 'scienze.json'), 'utf8');

// Extract quiz blocks for each topic by finding the multipleChoice arrays
// Strategy: for each topic in backup, try to extract its quiz data from the raw string
// by locating "id": "sci-XX" and then finding the quiz block

function extractQuizForTopic(raw, topicId) {
  // Find the id marker
  const idPattern = `"id": "${topicId}"`;
  const idIdx = raw.indexOf(idPattern);
  if (idIdx === -1) return null;

  // Find "quiz": { after this id
  const quizStart = raw.indexOf('"quiz": {', idIdx);
  if (quizStart === -1) return null;

  // Check there's no other topic id between idIdx and quizStart
  const nextIdIdx = raw.indexOf('"id": "sci-', idIdx + idPattern.length);
  if (nextIdIdx !== -1 && nextIdIdx < quizStart) return null;

  // Now extract the quiz object by counting braces
  let depth = 0;
  let start = quizStart + '"quiz": '.length;
  let end = -1;
  for (let i = start; i < raw.length; i++) {
    if (raw[i] === '{') depth++;
    else if (raw[i] === '}') {
      depth--;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  if (end === -1) return null;

  const quizStr = raw.substring(start, end);
  try {
    const quiz = JSON.parse(quizStr);
    return quiz;
  } catch {
    return null;
  }
}

// Apply quiz data from current file to backup topics
let extractedCount = 0;
for (const topic of bakData.topics) {
  const quiz = extractQuizForTopic(currentRaw, topic.id);
  if (quiz && (quiz.multipleChoice.length > 0 || quiz.trueFalse.length > 0)) {
    topic.quiz = quiz;
    extractedCount++;
    console.log(`Extracted quiz for ${topic.id}: MC=${quiz.multipleChoice.length} TF=${quiz.trueFalse.length}`);
  }
}
console.log(`Extracted quiz data for ${extractedCount} topics from current file.`);

// Now add quiz data for sci-29 and sci-30
const newQuizData = {
  'sci-29': {
    multipleChoice: [
      {
        question: "Che cos'e il ciclo del carbonio?",
        options: [
          "Il percorso del carbonio solo attraverso gli organismi viventi",
          "Il percorso del carbonio attraverso biosfera, atmosfera, idrosfera e litosfera",
          "La trasformazione del carbonio in ossigeno durante la fotosintesi",
          "Il trasferimento del carbonio solo tra predatori e prede"
        ],
        correctAnswer: 1,
        explanation: "Il ciclo del carbonio descrive il percorso che l'elemento carbonio compie attraverso i componenti viventi e non viventi degli ecosistemi: biosfera, atmosfera, idrosfera e litosfera."
      },
      {
        question: "Come le piante incorporano il carbonio atmosferico nelle molecole organiche?",
        options: [
          "Attraverso la respirazione cellulare",
          "Tramite la decomposizione della materia organica",
          "Attraverso la fotosintesi, fissando la CO2",
          "Assorbendo carbonio dal suolo tramite le radici"
        ],
        correctAnswer: 2,
        explanation: "Le piante fissano il carbonio atmosferico (CO2) attraverso la fotosintesi, incorporandolo nelle molecole organiche come il glucosio."
      },
      {
        question: "Cosa fanno i batteri azotofissatori nel ciclo dell'azoto?",
        options: [
          "Convertono i nitrati in azoto molecolare (N2)",
          "Trasformano l'azoto molecolare (N2) in ammoniaca (NH3) assimilabile",
          "Decompongono le proteine degli organismi morti",
          "Assorbono l'azoto atmosferico e lo trasferiscono direttamente alle piante"
        ],
        correctAnswer: 1,
        explanation: "I batteri azotofissatori convertono l'azoto molecolare (N2) atmosferico in ammoniaca (NH3), una forma assimilabile dalle piante."
      },
      {
        question: "Quale caratteristica distingue il ciclo del fosforo dagli altri cicli biogeochimici principali?",
        options: [
          "Il fosforo non viene mai riciclato in natura",
          "Il ciclo del fosforo non coinvolge organismi viventi",
          "Il ciclo del fosforo non ha una fase gassosa significativa",
          "Il fosforo si muove solo attraverso l'atmosfera"
        ],
        correctAnswer: 2,
        explanation: "A differenza del carbonio e dell'azoto, il ciclo del fosforo non ha una fase gassosa significativa: si muove principalmente tra suolo, acqua e organismi viventi."
      },
      {
        question: "In che modo la combustione dei combustibili fossili altera il ciclo del carbonio?",
        options: [
          "Aumentando la fotosintesi delle piante coltivate",
          "Riducendo la quantita di CO2 nell'atmosfera",
          "Liberando grandi quantita di CO2 accumulata per milioni di anni",
          "Favorendo la decomposizione dei detriti organici"
        ],
        correctAnswer: 2,
        explanation: "La combustione di combustibili fossili libera nell'atmosfera grandi quantita di CO2 accumulata per milioni di anni, alterando l'equilibrio del ciclo e contribuendo all'effetto serra."
      }
    ],
    trueFalse: [
      {
        question: "La maggior parte degli organismi viventi puo utilizzare direttamente l'azoto molecolare (N2) atmosferico.",
        isTrue: false,
        explanation: "Solo batteri specializzati (azotofissatori) possono convertire l'N2 atmosferico in forme assimilabili. La maggior parte degli organismi non puo usare direttamente l'azoto molecolare."
      },
      {
        question: "I cicli biogeochimici consentono il riciclo continuo degli elementi chimici essenziali per la vita.",
        isTrue: true,
        explanation: "I cicli biogeochimici permettono agli elementi come carbonio, azoto, ossigeno e fosforo di essere continuamente riciclati tra componenti viventi e non viventi degli ecosistemi."
      },
      {
        question: "I batteri denitrificanti convertono i nitrati in azoto molecolare (N2) restituendolo all'atmosfera.",
        isTrue: true,
        explanation: "I batteri denitrificanti completano il ciclo dell'azoto convertendo i nitrati di nuovo in azoto molecolare (N2) che viene rilasciato nell'atmosfera."
      },
      {
        question: "La combustione dei combustibili fossili riduce la quantita di CO2 nell'atmosfera.",
        isTrue: false,
        explanation: "Al contrario, la combustione dei combustibili fossili aumenta la CO2 atmosferica, liberando carbonio accumulato per milioni di anni e contribuendo all'effetto serra."
      },
      {
        question: "Il ciclo del fosforo include una fase gassosa importante che porta il fosforo dall'atmosfera al suolo.",
        isTrue: false,
        explanation: "Il ciclo del fosforo non ha una fase gassosa significativa. Il fosforo si muove principalmente tra suolo, acqua e organismi viventi attraverso l'erosione delle rocce fosfatiche e la decomposizione."
      }
    ]
  },
  'sci-30': {
    multipleChoice: [
      {
        question: "A quanti livelli si misura la biodiversita?",
        options: [
          "Due livelli: specie e ecosistemi",
          "Cinque livelli: cellule, organismi, popolazioni, specie ed ecosistemi",
          "Tre livelli: diversita genetica, diversita di specie e diversita degli ecosistemi",
          "Un unico livello: il numero totale di specie"
        ],
        correctAnswer: 2,
        explanation: "La biodiversita si misura a tre livelli: diversita genetica (variazione all'interno di una specie), diversita di specie e diversita degli ecosistemi."
      },
      {
        question: "Come si chiamano le zone con la maggiore concentrazione di biodiversita sul pianeta?",
        options: [
          "Aree protette",
          "Hotspot di biodiversita",
          "Riserve naturali integrali",
          "Corridoi ecologici"
        ],
        correctAnswer: 1,
        explanation: "Le zone con la maggiore concentrazione di biodiversita sono chiamate hotspot di biodiversita, come le foreste tropicali e i reef corallini."
      },
      {
        question: "Quale dei seguenti e il principale fattore di perdita di biodiversita?",
        options: [
          "Il turismo ecologico nelle aree protette",
          "L'agricoltura biologica",
          "La distruzione e frammentazione degli habitat per deforestazione e urbanizzazione",
          "La creazione di parchi nazionali"
        ],
        correctAnswer: 2,
        explanation: "La distruzione e la frammentazione degli habitat, principalmente dovuta a deforestazione e urbanizzazione, e il principale fattore di perdita di biodiversita."
      },
      {
        question: "Cosa si intende per conservazione ex situ della biodiversita?",
        options: [
          "La protezione degli habitat naturali tramite riserve e parchi",
          "La custodia di specie fuori dal loro habitat naturale in orti botanici, zoo e banche dei semi",
          "La reintroduzione di specie estinte tramite clonazione",
          "La creazione di corridoi ecologici tra aree protette"
        ],
        correctAnswer: 1,
        explanation: "La conservazione ex situ comprende la custodia di specie al di fuori del loro habitat naturale, in strutture come orti botanici, zoo e banche dei semi."
      },
      {
        question: "Cosa sono i servizi ecosistemici forniti dalla biodiversita?",
        options: [
          "I prodotti di lusso derivati dagli animali selvatici",
          "I benefici che gli ecosistemi forniscono agli esseri umani come purificazione dell'acqua e impollinazione",
          "I servizi offerti dalle agenzie di ecoturismo",
          "Le funzioni svolte solo dalle specie protette per legge"
        ],
        correctAnswer: 1,
        explanation: "I servizi ecosistemici sono i benefici che la biodiversita fornisce agli esseri umani: purificazione dell'acqua, impollinazione delle colture, controllo dei parassiti e regolazione del clima."
      }
    ],
    trueFalse: [
      {
        question: "Secondo molti scienziati, la velocita di estinzione delle specie oggi e centinaia di volte superiore al tasso naturale.",
        isTrue: true,
        explanation: "Siamo nella cosiddetta sesta estinzione di massa: la velocita con cui le specie scompaiono e centinaia di volte superiore al tasso naturale, principalmente a causa delle attivita umane."
      },
      {
        question: "La conservazione in situ prevede la protezione delle specie fuori dal loro habitat naturale.",
        isTrue: false,
        explanation: "La conservazione in situ prevede la protezione delle specie nel loro habitat naturale. La conservazione fuori dall'habitat e detta ex situ (zoo, orti botanici, banche dei semi)."
      },
      {
        question: "La biodiversita fornisce servizi ecosistemici indispensabili come l'impollinazione delle colture agricole.",
        isTrue: true,
        explanation: "La biodiversita fornisce numerosi servizi ecosistemici essenziali, tra cui l'impollinazione delle colture agricole svolta da insetti come api e farfalle."
      },
      {
        question: "L'introduzione di specie invasive non rappresenta una minaccia per la biodiversita locale.",
        isTrue: false,
        explanation: "Le specie invasive sono una delle principali minacce alla biodiversita: competono con le specie autoctone, possono predare su di esse e alterare gli equilibri degli ecosistemi locali."
      },
      {
        question: "Gli hotspot di biodiversita comprendono le foreste tropicali e i reef corallini.",
        isTrue: true,
        explanation: "Le foreste tropicali e i reef corallini sono tra gli hotspot di biodiversita piu importanti del pianeta, ospitando un'altissima concentrazione di specie."
      }
    ]
  }
};

let addedCount = 0;
for (const topic of bakData.topics) {
  if (newQuizData[topic.id]) {
    topic.quiz = newQuizData[topic.id];
    addedCount++;
    console.log(`Added quiz for ${topic.id}: ${topic.title}`);
  }
}
console.log(`Added quiz data for ${addedCount} new topics.`);

// Write the fixed file
const outputPath = join(dir, 'scienze.json');
writeFileSync(outputPath, JSON.stringify(bakData, null, 2), 'utf8');
console.log('\nFile written successfully.');

// Verify it parses back correctly
const verifyData = JSON.parse(readFileSync(outputPath, 'utf8'));
console.log('Verification parse OK. Topics:', verifyData.topics.length);
['sci-21','sci-22','sci-23','sci-24','sci-25','sci-26','sci-27','sci-28','sci-29','sci-30'].forEach(id => {
  const t = verifyData.topics.find(x => x.id === id);
  if (t) {
    console.log(`  ${id}: MC=${t.quiz.multipleChoice.length} TF=${t.quiz.trueFalse.length} - ${t.title}`);
  } else {
    console.log(`  ${id}: NOT FOUND`);
  }
});
