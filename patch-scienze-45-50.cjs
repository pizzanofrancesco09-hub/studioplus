/**
 * Patch script: adds quiz data for sci-45 through sci-50 in scienze.json
 * sci-41 to sci-44 already have quiz data and are left untouched.
 */

const fs = require('fs');
const path = require('path');

const FILE_PATH = path.join(__dirname, 'src/frontend/public/content/scienze.json');

const quizData = {
  'sci-45': {
    multipleChoice: [
      {
        question: "Come si chiama la sostanza presente in quantità maggiore in una soluzione?",
        options: ["Soluto", "Solvente", "Miscuglio", "Concentrato"],
        correctAnswer: 1,
        explanation: "Il solvente è la sostanza presente in quantità maggiore nella soluzione, mentre il soluto è la sostanza disciolta in quantità minore."
      },
      {
        question: "Cosa misura la molarità (M) di una soluzione?",
        options: [
          "I grammi di soluto ogni 100 g di soluzione",
          "Le moli di soluto per chilogrammo di solvente",
          "Il numero di moli di soluto per litro di soluzione",
          "Il volume di soluto per litro di solvente"
        ],
        correctAnswer: 2,
        explanation: "La molarità (M) indica il numero di moli di soluto disciolte in un litro di soluzione ed è la misura di concentrazione più utilizzata in chimica."
      },
      {
        question: "Come varia la solubilità dei gas al crescere della temperatura?",
        options: [
          "Aumenta sempre",
          "Rimane costante",
          "Diminuisce",
          "Dipende solo dalla pressione"
        ],
        correctAnswer: 2,
        explanation: "Per i gas, la solubilità diminuisce all'aumentare della temperatura. Per i solidi avviene il contrario: la solubilità aumenta con la temperatura."
      },
      {
        question: "Cosa si intende per soluzione satura?",
        options: [
          "Una soluzione molto diluita",
          "Una soluzione che contiene la massima quantità di soluto scioglibile a quella temperatura",
          "Una soluzione con pH neutro",
          "Una soluzione in cui il soluto ha reagito con il solvente"
        ],
        correctAnswer: 1,
        explanation: "Una soluzione satura contiene la quantità massima di soluto che può essere disciolta in un determinato solvente a una data temperatura."
      },
      {
        question: "Come si chiama il fenomeno per cui l'aggiunta di soluto innalza il punto di ebollizione del solvente?",
        options: [
          "Abbassamento crioscopico",
          "Osmosi",
          "Innalzamento ebullioscopico",
          "Pressione osmotica"
        ],
        correctAnswer: 2,
        explanation: "L'innalzamento ebullioscopico è la proprietà colligativa per cui l'aggiunta di un soluto non volatile aumenta il punto di ebollizione del solvente."
      }
    ],
    trueFalse: [
      {
        question: "Il solvente è la sostanza disciolta presente in quantità minore nella soluzione.",
        isTrue: false,
        explanation: "Il solvente è la sostanza presente in quantità maggiore; è il soluto ad essere presente in quantità minore e a essere disciolto."
      },
      {
        question: "La molarità si esprime in moli per litro di soluzione (mol/L).",
        isTrue: true,
        explanation: "La molarità (M) è il numero di moli di soluto disciolte in un litro di soluzione, quindi si esprime in mol/L (o M)."
      },
      {
        question: "Le proprietà colligative di una soluzione dipendono dalla natura chimica del soluto.",
        isTrue: false,
        explanation: "Le proprietà colligative dipendono solo dal numero di particelle di soluto disciolte, non dalla loro natura chimica."
      },
      {
        question: "L'osmosi è il movimento del solvente da una zona a bassa concentrazione di soluto verso una zona ad alta concentrazione, attraverso una membrana semipermeabile.",
        isTrue: true,
        explanation: "L'osmosi è la diffusione del solvente (solitamente acqua) attraverso una membrana semipermeabile, dal compartimento meno concentrato a quello più concentrato di soluto."
      },
      {
        question: "Aggiungendo soluto all'acqua il suo punto di congelamento si abbassa.",
        isTrue: true,
        explanation: "L'abbassamento crioscopico è una proprietà colligativa: l'aggiunta di un soluto abbassa il punto di congelamento del solvente. Per questo il sale viene usato per sciogliere il ghiaccio stradale."
      }
    ]
  },

  'sci-46': {
    multipleChoice: [
      {
        question: "Secondo la definizione di Arrhenius, cos'è un acido?",
        options: [
          "Una sostanza che in acqua libera ioni idrossido (OH⁻)",
          "Una sostanza che in acqua libera ioni idrogeno (H⁺)",
          "Una sostanza che accetta protoni",
          "Una sostanza con pH superiore a 7"
        ],
        correctAnswer: 1,
        explanation: "Secondo Arrhenius, un acido è una sostanza che in soluzione acquosa libera ioni H⁺, mentre una base libera ioni OH⁻."
      },
      {
        question: "Quale valore di pH indica una soluzione neutra a 25°C?",
        options: ["0", "7", "14", "3.5"],
        correctAnswer: 1,
        explanation: "Il pH di 7 indica una soluzione neutra (come l'acqua pura a 25°C). Valori inferiori a 7 indicano acidità, valori superiori a 7 indicano basicità."
      },
      {
        question: "Qual è il pH approssimativo del sangue umano?",
        options: ["5,5", "7,0", "7,4", "8,5"],
        correctAnswer: 2,
        explanation: "Il sangue umano è mantenuto a un pH tra 7,35 e 7,45 (circa 7,4) grazie a sistemi tampone. Questo pH leggermente basico è essenziale per le funzioni vitali."
      },
      {
        question: "Cosa si produce quando un acido reagisce con una base (reazione di neutralizzazione)?",
        options: [
          "Solo acqua",
          "Solo sale",
          "Sale e acqua",
          "Un ossido e acqua"
        ],
        correctAnswer: 2,
        explanation: "In una reazione di neutralizzazione, acido e base reagiscono producendo sempre sale e acqua. Ad esempio: HCl + NaOH → NaCl + H₂O."
      },
      {
        question: "Cosa caratterizza una soluzione tampone?",
        options: [
          "Ha sempre pH = 7",
          "Resiste alle variazioni di pH quando si aggiungono piccole quantità di acido o base",
          "Cambia colore con gli indicatori",
          "Precipita a contatto con gli acidi forti"
        ],
        correctAnswer: 1,
        explanation: "Le soluzioni tampone resistono alle variazioni di pH quando vengono aggiunte piccole quantità di acido o base. Il sangue utilizza sistemi tampone per mantenere pH tra 7,35 e 7,45."
      }
    ],
    trueFalse: [
      {
        question: "Un acido forte come HCl si dissocia completamente in acqua.",
        isTrue: true,
        explanation: "Gli acidi forti come l'acido cloridrico (HCl) e l'acido solforico (H₂SO₄) si dissociano completamente in ioni in soluzione acquosa."
      },
      {
        question: "Il succo di limone ha un pH superiore a 7.",
        isTrue: false,
        explanation: "Il succo di limone è acido e ha un pH di circa 2, quindi inferiore a 7. I valori di pH inferiori a 7 indicano soluzioni acide."
      },
      {
        question: "Secondo la teoria di Brønsted-Lowry, un acido è un donatore di protoni (H⁺).",
        isTrue: true,
        explanation: "La teoria di Brønsted-Lowry definisce gli acidi come donatori di protoni (H⁺) e le basi come accettori di protoni, estendendo la definizione di Arrhenius."
      },
      {
        question: "Più il pH è alto, più la soluzione è acida.",
        isTrue: false,
        explanation: "È il contrario: più il pH è basso (vicino a 0), più la soluzione è acida; più è alto (vicino a 14), più è basica. pH = 7 è la neutralità."
      },
      {
        question: "L'ammoniaca (NH₃) è una base debole.",
        isTrue: true,
        explanation: "L'ammoniaca è una base debole perché si dissocia solo parzialmente in acqua, al contrario delle basi forti come NaOH che si dissociano completamente."
      }
    ]
  },

  'sci-47': {
    multipleChoice: [
      {
        question: "In una reazione redox, cosa si intende per ossidazione?",
        options: [
          "L'acquisto di elettroni da parte di un atomo",
          "La perdita di elettroni da parte di un atomo",
          "La formazione di ossidi",
          "La riduzione del numero di massa"
        ],
        correctAnswer: 1,
        explanation: "L'ossidazione è la perdita di elettroni: l'atomo che si ossida aumenta il proprio numero di ossidazione. La riduzione è invece l'acquisto di elettroni."
      },
      {
        question: "Come si chiama la sostanza che, ossidandosi, permette la riduzione dell'altra?",
        options: [
          "Agente ossidante",
          "Catalizzatore",
          "Agente riducente",
          "Elettrolita"
        ],
        correctAnswer: 2,
        explanation: "L'agente riducente è la sostanza che si ossida (perde elettroni) cedendoli all'agente ossidante, permettendone la riduzione."
      },
      {
        question: "Qual è il numero di ossidazione di un elemento in forma pura (es. Fe, O₂, Zn)?",
        options: [
          "Dipende dall'elemento",
          "+1",
          "0",
          "-1"
        ],
        correctAnswer: 2,
        explanation: "Per convenzione, il numero di ossidazione di un elemento in forma pura (non combinato con altri elementi) è sempre zero."
      },
      {
        question: "Qual è un esempio quotidiano di reazione redox?",
        options: [
          "La dissoluzione del sale in acqua",
          "La formazione di ruggine sul ferro",
          "La neutralizzazione acido-base",
          "La vaporizzazione dell'acqua"
        ],
        correctAnswer: 1,
        explanation: "La formazione della ruggine (Fe₂O₃) è una reazione redox: il ferro si ossida (perde elettroni) e l'ossigeno si riduce (acquista elettroni)."
      },
      {
        question: "Come funziona una pila elettrochimica?",
        options: [
          "Converte energia elettrica in energia chimica",
          "Sfrutta una reazione redox per produrre corrente elettrica",
          "Genera calore da una reazione acido-base",
          "Decompone l'acqua tramite calore"
        ],
        correctAnswer: 1,
        explanation: "Le pile elettrochimiche sfruttano reazioni redox spontanee: l'ossidazione avviene all'anodo e la riduzione al catodo, generando una corrente elettrica nel circuito esterno."
      }
    ],
    trueFalse: [
      {
        question: "In una reazione redox, l'ossidazione e la riduzione avvengono sempre contemporaneamente.",
        isTrue: true,
        explanation: "Ossidazione e riduzione sono processi inseparabili: non si può perdere elettroni senza che qualcos'altro li acquisti. Per questo si parla di reazioni redox (ossido-riduzione)."
      },
      {
        question: "L'agente ossidante è la sostanza che perde elettroni.",
        isTrue: false,
        explanation: "È l'agente riducente a perdere elettroni (ossidarsi). L'agente ossidante acquista gli elettroni (si riduce)."
      },
      {
        question: "La respirazione cellulare è un esempio di reazione redox biologica.",
        isTrue: true,
        explanation: "Nella respirazione cellulare, il glucosio viene ossidato e l'ossigeno viene ridotto, con produzione di energia (ATP), CO₂ e acqua."
      },
      {
        question: "Il bilanciamento delle equazioni redox si effettua con lo stesso metodo usato per le reazioni acido-base.",
        isTrue: false,
        explanation: "Le equazioni redox richiedono metodi specifici (variazione del numero di ossidazione o metodo delle semireazioni) perché bisogna bilanciare sia gli atomi che le cariche."
      },
      {
        question: "Nell'elettrolisi, l'energia elettrica viene usata per far avvenire reazioni redox non spontanee.",
        isTrue: true,
        explanation: "L'elettrolisi usa corrente elettrica per forzare reazioni redox che non avvengono spontaneamente, come la decomposizione dell'acqua in idrogeno e ossigeno."
      }
    ]
  },

  'sci-48': {
    multipleChoice: [
      {
        question: "Perché il carbonio è la base della chimica organica?",
        options: [
          "Perché è il più abbondante sulla Terra",
          "Perché ha quattro elettroni di valenza e può formare lunghe catene",
          "Perché è l'elemento più leggero",
          "Perché forma solo legami ionici"
        ],
        correctAnswer: 1,
        explanation: "Il carbonio ha quattro elettroni di valenza che gli permettono di formare quattro legami covalenti, di concatenarsi con altri carboni in catene lunghe e cicli, e di legarsi a molti elementi diversi."
      },
      {
        question: "Come si chiama un insieme di atomi che conferisce proprietà chimiche caratteristiche a una molecola organica?",
        options: [
          "Isomero",
          "Catena carboniosa",
          "Gruppo funzionale",
          "Polimero"
        ],
        correctAnswer: 2,
        explanation: "Il gruppo funzionale è un atomo o insieme di atomi nella molecola organica che ne determina le proprietà chimiche tipiche (es. -OH degli alcoli, -COOH degli acidi carbossilici)."
      },
      {
        question: "Cosa dimostro Friedrich Wöhler nel 1828?",
        options: [
          "Che i composti organici sono sempre tossici",
          "Che è possibile sintetizzare un composto organico (urea) da sostanze inorganiche",
          "Che il carbonio forma solo composti gassosi",
          "Che i legami organici non possono rompersi"
        ],
        correctAnswer: 1,
        explanation: "Wöhler sintetizzò l'urea (composto organico) a partire da cianato di ammonio (sostanza inorganica), abbattendo il concetto di forza vitale e fondando la chimica organica moderna."
      },
      {
        question: "Cosa sono gli isomeri in chimica organica?",
        options: [
          "Molecole con la stessa struttura ma elementi diversi",
          "Molecole con la stessa formula molecolare ma struttura diversa",
          "Molecole identiche con masse diverse",
          "Polimeri dello stesso monomero"
        ],
        correctAnswer: 1,
        explanation: "Gli isomeri sono molecole con la stessa formula molecolare ma struttura differente, e quindi proprietà fisiche e chimiche diverse. L'isomeria è molto comune nei composti organici."
      },
      {
        question: "Qual è il gruppo funzionale caratteristico degli alcoli?",
        options: [
          "-COOH",
          "-NH₂",
          "-OH",
          "-COO-"
        ],
        correctAnswer: 2,
        explanation: "Il gruppo idrossile (-OH) è il gruppo funzionale caratteristico degli alcoli. Gli acidi carbossilici hanno -COOH, le ammine -NH₂, e gli esteri -COO-."
      }
    ],
    trueFalse: [
      {
        question: "La chimica organica studia esclusivamente i composti prodotti dagli organismi viventi.",
        isTrue: false,
        explanation: "In passato si credeva questo, ma dal 1828 (sintesi dell'urea da parte di Wöhler) sappiamo che i composti organici possono essere sintetizzati in laboratorio a partire da sostanze inorganiche."
      },
      {
        question: "Una molecola organica con solo legami singoli C-C si dice satura.",
        isTrue: true,
        explanation: "Una catena carboniosa satura contiene solo legami singoli C-C e non può aggiungere altri atomi di idrogeno. Se presenta doppi o tripli legami, si dice insatura."
      },
      {
        question: "Gli isomeri hanno sempre le stesse proprietà fisiche.",
        isTrue: false,
        explanation: "Gli isomeri hanno la stessa formula molecolare ma struttura diversa, e di conseguenza hanno proprietà fisiche (punto di fusione, punto di ebollizione, solubilità) e chimiche differenti."
      },
      {
        question: "Il carbonio può formare legami singoli, doppi e tripli con altri atomi.",
        isTrue: true,
        explanation: "Grazie ai suoi quattro elettroni di valenza, il carbonio può formare legami singoli (C-C), doppi (C=C) e tripli (C≡C), dando origine alla grande varietà dei composti organici."
      },
      {
        question: "Le molecole organiche contengono sempre atomi di carbonio.",
        isTrue: true,
        explanation: "Per definizione, i composti organici sono composti del carbonio. Quasi tutti contengono anche idrogeno, e spesso ossigeno, azoto, zolfo e altri elementi."
      }
    ]
  },

  'sci-49': {
    multipleChoice: [
      {
        question: "Quali elementi compongono gli idrocarburi?",
        options: [
          "Carbonio e ossigeno",
          "Carbonio e azoto",
          "Carbonio e idrogeno",
          "Carbonio, idrogeno e ossigeno"
        ],
        correctAnswer: 2,
        explanation: "Gli idrocarburi sono composti organici formati esclusivamente da atomi di carbonio e idrogeno. La presenza di altri elementi caratterizza altre classi di composti organici."
      },
      {
        question: "Come si chiamano gli idrocarburi saturi con soli legami singoli C-C?",
        options: [
          "Alcheni",
          "Alchini",
          "Alcani",
          "Areni"
        ],
        correctAnswer: 2,
        explanation: "Gli alcani (o paraffine) sono idrocarburi saturi con solo legami singoli C-C. Seguono la formula CₙH₂ₙ₊₂. Esempi: metano, etano, propano, butano."
      },
      {
        question: "Qual è il composto capostipite degli idrocarburi aromatici?",
        options: [
          "Metano",
          "Etilene",
          "Acetilene",
          "Benzene"
        ],
        correctAnswer: 3,
        explanation: "Il benzene (C₆H₆) è il composto capostipite degli idrocarburi aromatici, caratterizzato da un anello di 6 carboni con elettroni delocalizzati che gli conferisce particolare stabilità."
      },
      {
        question: "Cosa si ottiene dalla distillazione frazionata del petrolio?",
        options: [
          "Solo benzina e gasolio",
          "Un unico tipo di carburante",
          "Varie frazioni (gas, benzina, kerosene, gasolio, ecc.) con diversi intervalli di ebollizione",
          "Solo gas naturale e residui solidi"
        ],
        correctAnswer: 2,
        explanation: "La distillazione frazionata separa il petrolio grezzo in frazioni diverse in base ai punti di ebollizione: gas, benzina, kerosene, gasolio, oli lubrificanti e paraffine."
      },
      {
        question: "Gli alcheni differiscono dagli alcani per la presenza di:",
        options: [
          "Almeno un triplo legame C≡C",
          "Almeno un doppio legame C=C",
          "Un anello aromatico",
          "Atomi di ossigeno nella catena"
        ],
        correctAnswer: 1,
        explanation: "Gli alcheni sono idrocarburi insaturi che contengono almeno un doppio legame C=C (formula CₙH₂ₙ). Gli alchini hanno invece almeno un triplo legame C≡C."
      }
    ],
    trueFalse: [
      {
        question: "Gli alcani sono idrocarburi molto reattivi chimicamente.",
        isTrue: false,
        explanation: "Gli alcani sono chimicamente poco reattivi (detti anche paraffine, dal latino 'parum affinis'). Reagiscono principalmente con la combustione, producendo CO₂ e H₂O."
      },
      {
        question: "L'acetilene (C₂H₂) è un alchino che brucia con fiamma molto calda, usato per la saldatura.",
        isTrue: true,
        explanation: "L'acetilene è un alchino (contiene un triplo legame C≡C) che produce una fiamma ad altissima temperatura quando brucia con ossigeno, rendendolo ideale per la saldatura dei metalli."
      },
      {
        question: "Il benzene è un composto alifatico con catena lineare di carboni.",
        isTrue: false,
        explanation: "Il benzene è un composto aromatico con struttura ciclica (anello a 6 carboni) con elettroni delocalizzati. I composti alifatici hanno invece catene lineari o ramificate senza struttura aromatica."
      },
      {
        question: "Il metano è il principale componente del gas naturale.",
        isTrue: true,
        explanation: "Il gas naturale è composto principalmente da metano (CH₄), l'alcano più semplice. È un importante combustibile fossile usato per riscaldamento e produzione di energia."
      },
      {
        question: "Gli alcheni sono composti saturi perché non possono aggiungere altri atomi.",
        isTrue: false,
        explanation: "Gli alcheni sono composti insaturi perché contengono doppi legami C=C che possono reagire con altri atomi (reazioni di addizione). Sono quindi più reattivi degli alcani saturi."
      }
    ]
  },

  'sci-50': {
    multipleChoice: [
      {
        question: "Come si chiama l'unità ripetitiva che costituisce un polimero?",
        options: ["Isomero", "Monomero", "Catalizzatore", "Polipeptide"],
        correctAnswer: 1,
        explanation: "Il monomero è l'unità molecolare semplice che si ripete per formare il polimero. Ad esempio, il glucosio è il monomero della cellulosa e dell'amido."
      },
      {
        question: "Qual è la differenza tra polimeri termoplastici e termoindurenti?",
        options: [
          "I termoplastici sono naturali, i termoindurenti sono sintetici",
          "I termoplastici si ammorbidiscono con il calore e sono riciclabili; i termoindurenti indurano irreversibilmente",
          "I termoplastici si dissolvono in acqua; i termoindurenti no",
          "Non c'è differenza pratica tra i due tipi"
        ],
        correctAnswer: 1,
        explanation: "I polimeri termoplastici (come PE, PVC) si ammorbidiscono con il calore e possono essere rifusi e riciclati. I termoindurenti (come la bachelite) indurano irreversibilmente e non possono essere rifusi."
      },
      {
        question: "Quale dei seguenti è un esempio di polimero naturale?",
        options: [
          "Polietilene (PE)",
          "PVC",
          "Cellulosa",
          "Nylon"
        ],
        correctAnswer: 2,
        explanation: "La cellulosa è un polimero naturale composto da unità di glucosio, presente nelle pareti delle cellule vegetali. Polietilene, PVC e nylon sono invece polimeri sintetici."
      },
      {
        question: "Cosa si intende per microplastiche?",
        options: [
          "Plastiche usate per componenti elettronici miniaturizzati",
          "Polimeri con bassa massa molecolare",
          "Frammenti minuscoli derivanti dalla degradazione delle plastiche nell'ambiente",
          "Plastiche biodegradabili di nuova generazione"
        ],
        correctAnswer: 2,
        explanation: "Le microplastiche sono piccoli frammenti (< 5 mm) che si formano dalla degradazione fisica e chimica dei materiali plastici nell'ambiente. Inquinano oceani, suoli e catena alimentare."
      },
      {
        question: "Come avviene la polimerizzazione per addizione?",
        options: [
          "I monomeri si uniscono con eliminazione di piccole molecole come acqua",
          "I monomeri con doppi legami si aprono e si uniscono senza perdita di atomi",
          "Il polimero viene formato riscaldando il monomero ad alte pressioni",
          "Due polimeri diversi si fondono insieme"
        ],
        correctAnswer: 1,
        explanation: "Nella polimerizzazione per addizione, i monomeri contenenti doppi legami C=C si aprono e si uniscono senza perdere alcun atomo. Esempio: etilene → polietilene."
      }
    ],
    trueFalse: [
      {
        question: "Il DNA è un polimero naturale.",
        isTrue: true,
        explanation: "Il DNA è un polimero naturale i cui monomeri sono i nucleotidi. È uno dei biopolimeri più importanti, responsabile della conservazione e trasmissione dell'informazione genetica."
      },
      {
        question: "Le materie plastiche sono facilmente biodegradabili e si decompongono in pochi anni.",
        isTrue: false,
        explanation: "La maggior parte delle materie plastiche sintetiche non è biodegradabile e può persistere nell'ambiente per centinaia o migliaia di anni, causando grave inquinamento."
      },
      {
        question: "Il nylon è prodotto attraverso la polimerizzazione per condensazione.",
        isTrue: true,
        explanation: "Il nylon (poliammide) si forma per polimerizzazione per condensazione, in cui i monomeri si legano con eliminazione di piccole molecole (come acqua), formando legami ammidici."
      },
      {
        question: "I polimeri sintetici sono stati sviluppati nel XIX secolo e sono in uso da oltre 200 anni.",
        isTrue: false,
        explanation: "La produzione industriale di plastiche sintetiche è iniziata nel XX secolo. La bachelite, considerata la prima plastica sintetica commerciale, fu sviluppata nel 1907."
      },
      {
        question: "Le plastiche termoplastiche possono essere riciclate perché si ammorbidiscono e rifondono con il calore.",
        isTrue: true,
        explanation: "Le plastiche termoplastiche (PE, PVC, polistirene, nylon, PET) si ammorbidiscono con il calore e possono essere rifuse e riformate più volte, rendendole riciclabili."
      }
    ]
  }
};

// Read the current file
console.log('Reading scienze.json...');
const raw = fs.readFileSync(FILE_PATH, 'utf8');
const data = JSON.parse(raw);

let updatedCount = 0;
let skippedCount = 0;

// Update quiz data for sci-45 to sci-50
for (const topic of data.topics) {
  if (quizData[topic.id]) {
    const existing = topic.quiz;
    const alreadyHasData =
      existing &&
      existing.multipleChoice &&
      existing.multipleChoice.length > 0;

    if (alreadyHasData) {
      console.log(`SKIP ${topic.id} (${topic.title}) - already has quiz data`);
      skippedCount++;
    } else {
      topic.quiz = quizData[topic.id];
      console.log(`UPDATED ${topic.id} (${topic.title}) - added ${topic.quiz.multipleChoice.length} MC + ${topic.quiz.trueFalse.length} TF questions`);
      updatedCount++;
    }
  }
}

// Write atomically using a temp file
const tmpPath = FILE_PATH + '.tmp';
fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
fs.renameSync(tmpPath, FILE_PATH);

console.log(`\nDone! Updated: ${updatedCount} topics, Skipped: ${skippedCount} topics (already had data).`);
