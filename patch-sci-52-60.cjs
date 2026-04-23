#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/frontend/public/content/scienze.json');
const tmpPath = filePath + '.tmp';

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const quizData = {
  'sci-52': {
    multipleChoice: [
      {
        question: "Come si chiama la scala usata per misurare la durezza dei minerali?",
        options: ["Scala Richter", "Scala di Mohs", "Scala Mercalli", "Scala Beaufort"],
        correctAnswer: 1,
        explanation: "La scala di Mohs misura la durezza dei minerali su una scala da 1 (talco) a 10 (diamante), basandosi sulla capacità di graffiare altri minerali."
      },
      {
        question: "Quale tipo di roccia si forma dalla solidificazione del magma in profondità?",
        options: ["Roccia sedimentaria", "Roccia metamorfica", "Roccia intrusiva (magmatica)", "Roccia effusiva"],
        correctAnswer: 2,
        explanation: "Le rocce intrusive si formano quando il magma si raffredda lentamente in profondità, formando cristalli grandi e visibili come nel granito."
      },
      {
        question: "Quale delle seguenti rocce è di origine sedimentaria?",
        options: ["Granito", "Marmo", "Basalto", "Calcare"],
        correctAnswer: 3,
        explanation: "Il calcare è una roccia sedimentaria che si forma per accumulo di carbonato di calcio da resti di organismi marini o per precipitazione chimica."
      },
      {
        question: "Il marmo è un esempio di roccia metamorfica derivata da quale roccia originaria?",
        options: ["Granito", "Arenaria", "Calcare", "Basalto"],
        correctAnswer: 2,
        explanation: "Il marmo è una roccia metamorfica che deriva dalla trasformazione del calcare sotto alte temperature e pressioni, che ne modificano la struttura cristallina."
      },
      {
        question: "Quale gruppo di minerali è il più abbondante nella crosta terrestre?",
        options: ["Carbonati", "Solfuri", "Silicati", "Ossidi"],
        correctAnswer: 2,
        explanation: "I silicati, che contengono silicio e ossigeno, sono il gruppo di minerali più abbondante nella crosta terrestre. Includono feldspato, quarzo, mica e olivina."
      }
    ],
    trueFalse: [
      {
        question: "I minerali sono sostanze naturali con una composizione chimica definita e una struttura cristallina ordinata.",
        isTrue: true,
        explanation: "Per definizione, i minerali sono sostanze naturali, solide, con composizione chimica definita e struttura cristallina ordinata. Sono i mattoni fondamentali delle rocce."
      },
      {
        question: "Le rocce magmatiche effusive si formano dal raffreddamento lento del magma in profondità.",
        isTrue: false,
        explanation: "Le rocce effusive si formano dal raffreddamento rapido della lava in superficie, formando cristalli piccoli o assenti (es. basalto). Il raffreddamento lento in profondità produce rocce intrusive come il granito."
      },
      {
        question: "Le rocce sedimentarie contengono spesso fossili perché si formano per accumulo di sedimenti.",
        isTrue: true,
        explanation: "Le rocce sedimentarie si formano per accumulo di sedimenti in ambienti acquatici o superficiali; durante questo processo possono intrappolare resti di organismi, formando fossili."
      },
      {
        question: "Il diamante è il minerale più morbido nella scala di Mohs.",
        isTrue: false,
        explanation: "Il diamante è il minerale più duro nella scala di Mohs, con valore 10. Il minerale più morbido è il talco, con valore 1."
      },
      {
        question: "Le rocce metamorfiche si formano quando rocce esistenti vengono sottoposte a elevate temperature e pressioni senza fondersi completamente.",
        isTrue: true,
        explanation: "Il metamorfismo trasforma rocce già esistenti (magmatiche, sedimentarie o altre metamorfiche) mediante alte temperature e pressioni, modificandone la struttura minerale senza una fusione completa."
      }
    ]
  },
  'sci-53': {
    multipleChoice: [
      {
        question: "Qual è il punto di partenza del ciclo delle rocce?",
        options: ["Le rocce sedimentarie", "Il magma", "Le rocce metamorfiche", "I sedimenti"],
        correctAnswer: 1,
        explanation: "Il ciclo delle rocce ha inizio con il magma, roccia fusa che si trova nel mantello. Quando si raffredda e solidifica, forma le rocce magmatiche da cui si avvia il ciclo."
      },
      {
        question: "Come si chiama il processo per cui i sedimenti si comprimono e si cementano formando rocce sedimentarie?",
        options: ["Metamorfismo", "Diagenesi", "Erosione", "Subduzione"],
        correctAnswer: 1,
        explanation: "La diagenesi è il processo per cui i sedimenti accumulati in strati si comprimono e si cementano con il tempo, trasformandosi in rocce sedimentarie."
      },
      {
        question: "Quale fonte di energia NON guida il ciclo delle rocce?",
        options: ["Energia solare", "Calore interno della Terra", "Energia nucleare delle stelle vicine", "Energia derivata dal decadimento radioattivo"],
        correctAnswer: 2,
        explanation: "Il ciclo delle rocce è guidato dall'energia solare (che alimenta erosione e ciclo dell'acqua) e dal calore interno della Terra (vulcanismo, tettonica, metamorfismo). Le stelle vicine non hanno influenza."
      },
      {
        question: "Cosa accade alle rocce metamorfiche se vengono portate a profondità molto elevate con temperature abbastanza alte?",
        options: ["Si trasformano in rocce sedimentarie", "Si raffreddano e diventano granito", "Si fondono e tornano a essere magma", "Si comprimono ulteriormente senza cambiare"],
        correctAnswer: 2,
        explanation: "Se le rocce metamorfiche vengono portate a profondità e temperature sufficienti, si fondono nuovamente trasformandosi in magma, chiudendo così il ciclo delle rocce."
      },
      {
        question: "Quanti anni ci vogliono tipicamente per completare un ciclo delle rocce?",
        options: ["Centinaia di anni", "Decine di migliaia di anni", "Milioni o miliardi di anni", "Solo poche migliaia di anni"],
        correctAnswer: 2,
        explanation: "I tempi del ciclo delle rocce sono enormi: milioni o addirittura miliardi di anni. È un processo geologico lentissimo che opera su scale temporali molto superiori alla vita umana."
      }
    ],
    trueFalse: [
      {
        question: "Il ciclo delle rocce è un processo continuo in cui i tre tipi di rocce si trasformano l'una nell'altra.",
        isTrue: true,
        explanation: "Il ciclo delle rocce descrive come rocce magmatiche, sedimentarie e metamorfiche si trasformino continuamente l'una nell'altra attraverso processi geologici come erosione, sedimentazione, fusione e metamorfismo."
      },
      {
        question: "L'erosione e l'alterazione sono processi che trasformano immediatamente le rocce in magma.",
        isTrue: false,
        explanation: "L'erosione e l'alterazione frantumano le rocce in sedimenti, non in magma. I sedimenti vengono poi trasportati e depositati, dando origine alle rocce sedimentarie attraverso la diagenesi."
      },
      {
        question: "Le rocce effusive come il basalto si formano quando la lava si raffredda rapidamente in superficie.",
        isTrue: true,
        explanation: "Le rocce effusive si formano dalla lava che fuoriesce da un vulcano e si raffredda rapidamente a contatto con l'atmosfera o l'acqua, formando cristalli piccoli o struttura vetrosa."
      },
      {
        question: "Il metamorfismo può trasformare sia rocce magmatiche che sedimentarie.",
        isTrue: true,
        explanation: "Il metamorfismo può agire su qualsiasi tipo di roccia preesistente: rocce magmatiche, sedimentarie o già metamorfiche vengono trasformate da alte temperature e pressioni."
      },
      {
        question: "Il ciclo delle rocce si può completare in modo lineare, seguendo sempre lo stesso percorso.",
        isTrue: false,
        explanation: "Il ciclo delle rocce non è lineare: una roccia magmatica può diventare direttamente metamorfica senza passare per la fase sedimentaria, e le rocce metamorfiche possono essere erose e diventare sedimentarie."
      }
    ]
  },
  'sci-54': {
    multipleChoice: [
      {
        question: "Come si chiama l'apertura sommitale di un vulcano da cui fuoriescono i materiali eruttivi?",
        options: ["Camera magmatica", "Condotto vulcanico", "Cratere", "Cono vulcanico"],
        correctAnswer: 2,
        explanation: "Il cratere è l'apertura sommitale del vulcano da cui avviene l'eruzione. È il punto di uscita dei materiali vulcanici verso la superficie."
      },
      {
        question: "Cosa determina se un'eruzione vulcanica è effusiva o esplosiva?",
        options: ["La profondità della camera magmatica", "La viscosità del magma e il contenuto di gas", "La dimensione del vulcano", "La temperatura esterna"],
        correctAnswer: 1,
        explanation: "La viscosità del magma e il contenuto di gas determinano il tipo di eruzione. Magma fluido e poco gassoso dà eruzioni effusive; magma viscoso e ricco di gas dà eruzioni esplosive."
      },
      {
        question: "Come si chiama la zona del Pacifico ricca di vulcani e terremoti?",
        options: ["Dorsale Medio-Atlantica", "Anello di fuoco", "Zona di subduzione atlantica", "Catena dell'Himalaya"],
        correctAnswer: 1,
        explanation: "L'Anello di fuoco è la cintura che circonda l'Oceano Pacifico dove si concentrano la maggior parte dei vulcani e dei terremoti mondiali, lungo i margini delle placche tettoniche."
      },
      {
        question: "Cosa sono i 'punti caldi' (hot spots) in vulcanologia?",
        options: ["Zone di subduzione particolarmente attive", "Zone dove il magma sale da una fonte fissa nel mantello indipendentemente dalle placche", "Aree ad alta temperatura sulla superficie terrestre", "Vulcani spenti molto caldi"],
        correctAnswer: 1,
        explanation: "I punti caldi sono zone dove il magma sale da una fonte fissa nel mantello indipendentemente dal movimento delle placche. Le Isole Hawaii ne sono un esempio classico."
      },
      {
        question: "Quale effetto hanno le grandi eruzioni vulcaniche sulla temperatura globale?",
        options: ["La aumentano sempre", "Non hanno effetti significativi", "Le nubi di cenere possono abbassarla per anni", "La stabilizzano al livello attuale"],
        correctAnswer: 2,
        explanation: "Le grandi eruzioni vulcaniche rilasciano nubi di cenere e biossido di zolfo nell'atmosfera che riflettono la luce solare, causando un abbassamento temporaneo delle temperature globali che può durare anni."
      }
    ],
    trueFalse: [
      {
        question: "La lava è il nome del magma una volta fuoriuscito dal vulcano in superficie.",
        isTrue: true,
        explanation: "Il magma prende il nome di lava quando fuoriesce dalla camera magmatica attraverso il condotto vulcanico e raggiunge la superficie terrestre."
      },
      {
        question: "Le eruzioni vulcaniche effusive sono le più pericolose e distruttive.",
        isTrue: false,
        explanation: "Le eruzioni esplosive sono generalmente le più pericolose, poiché proiettano cenere, lapilli e bombe vulcaniche a grande distanza. Le eruzioni effusive sono più lente e prevedibili, pur potendo distruggere abitazioni con la colata lavica."
      },
      {
        question: "I vulcani si trovano prevalentemente lungo i margini delle placche tettoniche.",
        isTrue: true,
        explanation: "La maggior parte dei vulcani si trova lungo i margini delle placche tettoniche, in particolare nelle zone di subduzione e lungo le dorsali oceaniche. Esistono eccezioni come i punti caldi."
      },
      {
        question: "L'attività vulcanica è solo dannosa per l'ambiente e non porta nessun beneficio.",
        isTrue: false,
        explanation: "L'attività vulcanica ha anche effetti positivi: arricchisce il suolo di minerali rendendolo molto fertile, fornisce energia geotermica e ha contribuito alla formazione dell'atmosfera e degli oceani primordiali."
      },
      {
        question: "Il Vesuvio è un vulcano italiano che eruttò catastroficamente nel 79 d.C. distruggendo Pompei.",
        isTrue: true,
        explanation: "L'eruzione del Vesuvio nel 79 d.C. fu una delle più distruttive della storia, seppellendo le città di Pompei ed Ercolano sotto strati di cenere e lapilli. È un esempio di eruzione di tipo pliniano."
      }
    ]
  },
  'sci-55': {
    multipleChoice: [
      {
        question: "Come si chiama il punto in superficie direttamente sopra dove si origina un terremoto?",
        options: ["Ipocentro", "Epicentro", "Faglia", "Sismografo"],
        correctAnswer: 1,
        explanation: "L'epicentro è il punto sulla superficie terrestre direttamente sopra l'ipocentro (il punto di origine del terremoto in profondità). È dove in genere si avvertono gli effetti più intensi."
      },
      {
        question: "Quale tipo di onde sismiche NON riesce ad attraversare i liquidi?",
        options: ["Onde P (primarie)", "Onde S (secondarie)", "Onde L (superficiali)", "Onde di compressione"],
        correctAnswer: 1,
        explanation: "Le onde S (secondarie o trasversali) non riescono ad attraversare i liquidi. Questa proprietà ha permesso agli scienziati di capire che il nucleo esterno della Terra è liquido."
      },
      {
        question: "Cosa misura la scala Richter?",
        options: ["Gli effetti percepiti in superficie", "L'energia rilasciata all'ipocentro", "La durata del terremoto", "La profondità dell'ipocentro"],
        correctAnswer: 1,
        explanation: "La scala Richter (o scala delle magnitudini) misura l'energia rilasciata all'ipocentro del terremoto. È una scala logaritmica: ogni unità corrisponde a un aumento di energia di circa 30 volte."
      },
      {
        question: "Cosa causa principalmente i terremoti?",
        options: ["L'attività vulcanica in superficie", "Il movimento del materiale nel nucleo terrestre", "Il rilascio improvviso di energia accumulata lungo le faglie", "Le variazioni di pressione atmosferica"],
        correctAnswer: 2,
        explanation: "I terremoti sono causati principalmente dal rilascio improvviso di energia elastica accumulata nella crosta terrestre lungo le faglie, dove due blocchi di roccia si muovono l'uno rispetto all'altro."
      },
      {
        question: "Quale tipo di onde sismiche causa generalmente i danni maggiori agli edifici?",
        options: ["Onde P", "Onde S", "Onde superficiali (L e R)", "Onde di compressione profonde"],
        correctAnswer: 2,
        explanation: "Le onde superficiali (onde L e onde R) si propagano lungo la superficie terrestre e, pur essendo più lente delle onde interne, hanno ampiezza maggiore e causano i danni strutturali più gravi."
      }
    ],
    trueFalse: [
      {
        question: "L'ipocentro è il punto sulla superficie terrestre dove si originano le scosse più forti di un terremoto.",
        isTrue: false,
        explanation: "L'ipocentro (o fuoco) è il punto in profondità nella crosta terrestre dove si origina la rottura. Il punto in superficie direttamente sopra si chiama epicentro."
      },
      {
        question: "La scala Mercalli misura gli effetti del terremoto percepiti in superficie, non l'energia rilasciata.",
        isTrue: true,
        explanation: "La scala Mercalli è una scala qualitativa che va da I a XII e descrive gli effetti del terremoto percepiti in superficie (dalla quasi impercettibilità alla distruzione totale)."
      },
      {
        question: "Lo studio delle onde sismiche ha permesso agli scienziati di comprendere la struttura interna della Terra.",
        isTrue: true,
        explanation: "Analizzando come le onde sismiche cambiano velocità e direzione attraversando diversi materiali, i sismologi hanno potuto ricostruire la struttura interna della Terra (crosta, mantello, nucleo)."
      },
      {
        question: "I terremoti si verificano solo nelle zone vicine ai vulcani.",
        isTrue: false,
        explanation: "I terremoti si verificano principalmente lungo le faglie e ai margini delle placche tettoniche, indipendentemente dalla presenza di vulcani. Molte aree sismiche non hanno vulcani attivi nelle vicinanze."
      },
      {
        question: "I terremoti con ipocentro superficiale (pochi km) tendono a causare danni maggiori rispetto a quelli profondi della stessa magnitudo.",
        isTrue: true,
        explanation: "I terremoti superficiali tendono ad essere più distruttivi in superficie rispetto a quelli profondi della stessa magnitudo, perché le onde hanno percorso meno distanza e hanno perso meno energia prima di raggiungerla."
      }
    ]
  },
  'sci-56': {
    multipleChoice: [
      {
        question: "Come si chiama il processo per cui una placca oceanica scende sotto una placca continentale?",
        options: ["Deriva dei continenti", "Subduzione", "Espansione del fondo oceanico", "Trasformazione"],
        correctAnswer: 1,
        explanation: "La subduzione è il processo per cui una placca oceanica (più densa) scende sotto una placca continentale nei margini convergenti, formando fosse oceaniche e spesso vulcani e terremoti."
      },
      {
        question: "Chi propose per primo l'idea della deriva dei continenti?",
        options: ["Charles Darwin", "Isaac Newton", "Alfred Wegener", "Albert Einstein"],
        correctAnswer: 2,
        explanation: "Alfred Wegener propose nel 1912 la teoria della deriva dei continenti, osservando che i profili dei continenti sembravano combaciare e che fossili simili si trovavano su continenti oggi distanti."
      },
      {
        question: "Cosa si forma quando due placche continentali si scontrano?",
        options: ["Una fossa oceanica", "Una dorsale oceanica", "Una catena montuosa", "Una zona di subduzione"],
        correctAnswer: 2,
        explanation: "Quando due placche continentali si scontrano, nessuna delle due scende sotto l'altra (hanno densità simile), quindi la crosta si accartoccia e si solleva, formando catene montuose come le Alpi o l'Himalaya."
      },
      {
        question: "Qual è il principale motore del movimento delle placche tettoniche?",
        options: ["La rotazione terrestre", "La convezione del mantello", "L'attrazione gravitazionale della Luna", "Il vento solare"],
        correctAnswer: 1,
        explanation: "Il motore principale del movimento delle placche è la convezione del mantello: il materiale caldo sale, si sposta orizzontalmente, si raffredda e ridiscende, trascinando le placche sovrastanti."
      },
      {
        question: "Lungo quale tipo di margine si formano le dorsali oceaniche con nuova crosta?",
        options: ["Margine convergente", "Margine trasformo", "Margine divergente", "Margine di subduzione"],
        correctAnswer: 2,
        explanation: "Lungo i margini divergenti le placche si allontanano, il magma sale colmando il vuoto e solidifica, formando nuova crosta oceanica. La Dorsale Medio-Atlantica è l'esempio più noto."
      }
    ],
    trueFalse: [
      {
        question: "La teoria della tettonica delle placche spiega la formazione di terremoti, vulcani e catene montuose.",
        isTrue: true,
        explanation: "La tettonica delle placche è il modello unificante della geologia moderna: spiega i terremoti, i vulcani, le catene montuose, le fosse oceaniche e la distribuzione dei continenti come conseguenza del movimento delle placche litosferiche."
      },
      {
        question: "La faglia di Sant'Andrea in California è un esempio di margine divergente.",
        isTrue: false,
        explanation: "La faglia di Sant'Andrea è un esempio di margine trasformo, dove due placche scorrono lateralmente l'una rispetto all'altra. I margini divergenti sono invece dove le placche si allontanano."
      },
      {
        question: "La litosfera è suddivisa in circa 15 placche principali e numerose placche minori.",
        isTrue: true,
        explanation: "La litosfera terrestre è divisa in circa 15 placche principali (come quella euroasiatica, africana, nordamericana e del Pacifico) e numerose placche minori."
      },
      {
        question: "Alfred Wegener aveva prove geologiche e paleontologiche a supporto della sua teoria della deriva dei continenti.",
        isTrue: true,
        explanation: "Wegener portò diverse prove: la corrispondenza dei profili costieri (Africa-Sudamerica), la presenza di fossili simili su continenti oggi separati e la continuità di catene montuose tra continenti diversi."
      },
      {
        question: "Nelle zone di subduzione la placca continentale scende sempre sotto quella oceanica.",
        isTrue: false,
        explanation: "È il contrario: nelle zone di subduzione è la placca oceanica (più densa) che scende sotto quella continentale (meno densa). Per questo le fosse oceaniche si trovano ai margini dei continenti."
      }
    ]
  },
  'sci-57': {
    multipleChoice: [
      {
        question: "Quale strato dell'atmosfera contiene quasi tutti i fenomeni meteorologici?",
        options: ["Stratosfera", "Mesosfera", "Troposfera", "Termosfera"],
        correctAnswer: 2,
        explanation: "La troposfera è lo strato più basso dell'atmosfera (0-12 km circa) dove avvengono quasi tutti i fenomeni meteorologici come nuvole, piogge, venti e temporali."
      },
      {
        question: "Qual è la funzione principale dello strato di ozono nell'atmosfera?",
        options: ["Produrre ossigeno per la respirazione", "Proteggere la vita terrestre dalle radiazioni ultraviolette", "Regolare la temperatura globale tramite l'effetto serra", "Permettere la propagazione delle onde radio"],
        correctAnswer: 1,
        explanation: "Lo strato di ozono (ozonosfera), situato nella stratosfera tra 15 e 35 km di altezza, protegge la vita terrestre assorbendo le radiazioni ultraviolette dannose provenienti dal Sole."
      },
      {
        question: "Quale gas costituisce circa il 78% dell'atmosfera terrestre?",
        options: ["Ossigeno", "Anidride carbonica", "Azoto", "Vapore acqueo"],
        correctAnswer: 2,
        explanation: "L'azoto (N₂) costituisce circa il 78% dell'atmosfera terrestre. L'ossigeno è al secondo posto con circa il 21%."
      },
      {
        question: "Cosa sarebbe la temperatura media terrestre senza l'effetto serra naturale?",
        options: ["Uguale a quella attuale, circa +15°C", "Molto più alta, oltre +50°C", "Molto più bassa, circa -18°C", "Non cambierebbe in modo significativo"],
        correctAnswer: 2,
        explanation: "Senza l'effetto serra naturale, la temperatura media della Terra sarebbe di circa -18°C invece degli attuali +15°C. I gas serra trattengono il calore solare riflesso dalla superficie."
      },
      {
        question: "Quale sostanza ha causato l'assottigliamento dello strato di ozono?",
        options: ["Anidride carbonica (CO₂)", "Metano (CH₄)", "Clorofluorocarburi (CFC)", "Ossidi di azoto (NOₓ)"],
        correctAnswer: 2,
        explanation: "I clorofluorocarburi (CFC), usati in frigoriferi, condizionatori e aerosol, reagiscono con l'ozono distruggendolo. Il loro utilizzo è stato drasticamente ridotto dal Protocollo di Montreal del 1987."
      }
    ],
    trueFalse: [
      {
        question: "La troposfera è lo strato atmosferico dove la temperatura aumenta con l'altitudine.",
        isTrue: false,
        explanation: "Nella troposfera la temperatura diminuisce con l'altitudine (circa 6,5°C per km). È nella stratosfera che la temperatura aumenta con l'altitudine, grazie all'assorbimento dei raggi UV da parte dell'ozono."
      },
      {
        question: "L'atmosfera è composta principalmente da azoto e ossigeno.",
        isTrue: true,
        explanation: "L'atmosfera è composta per circa il 78% da azoto (N₂) e il 21% da ossigeno (O₂). Il restante 1% è principalmente argo e altri gas in traccia."
      },
      {
        question: "L'effetto serra è un fenomeno esclusivamente artificiale causato dall'attività umana.",
        isTrue: false,
        explanation: "L'effetto serra è un fenomeno naturale indispensabile per la vita: senza di esso la temperatura media sarebbe -18°C. Il problema è l'intensificazione dell'effetto serra causata dalle emissioni umane di gas serra."
      },
      {
        question: "La mesosfera è la zona dell'atmosfera dove bruciano la maggior parte dei meteoriti.",
        isTrue: true,
        explanation: "La mesosfera (50-80 km di altitudine) è la zona atmosferica più fredda, ma dove la densità dell'aria è sufficiente a far bruciare per attrito la maggior parte dei meteoriti prima che raggiungano la superficie."
      },
      {
        question: "L'ionosfera si trova nella termosfera ed è importante per la propagazione delle onde radio.",
        isTrue: true,
        explanation: "L'ionosfera è uno strato ionizzato che si trova nella termosfera (80-500 km). Riflette le onde radio permettendone la propagazione su grandi distanze, ed è anche dove si producono le aurore boreali."
      }
    ]
  },
  'sci-58': {
    multipleChoice: [
      {
        question: "Qual è la differenza principale tra 'tempo meteorologico' e 'clima'?",
        options: ["Il tempo riguarda zone geografiche diverse, il clima riguarda un solo luogo", "Il tempo descrive condizioni atmosferiche istantanee, il clima descrive le medie a lungo termine", "Il clima cambia ogni giorno, il tempo è stabile per decenni", "Non c'è differenza sostanziale"],
        correctAnswer: 1,
        explanation: "Il tempo meteorologico indica le condizioni atmosferiche di un luogo in un dato momento, mentre il clima descrive le condizioni atmosferiche medie nel lungo periodo (almeno 30 anni)."
      },
      {
        question: "Cosa porta tipicamente un fronte freddo?",
        options: ["Precipitazioni diffuse e graduali per giorni", "Temporali intensi e precipitazioni di breve durata", "Bel tempo e temperature stabili", "Nebbia e umidità alta"],
        correctAnswer: 1,
        explanation: "Il fronte freddo porta temporali e precipitazioni intense ma di breve durata, con un rapido abbassamento della temperatura. Il fronte caldo porta invece precipitazioni più diffuse e graduali."
      },
      {
        question: "Quale fattore NON influenza il clima di una zona?",
        options: ["La latitudine", "La distanza dal mare", "Il colore del suolo in superficie", "Le correnti oceaniche"],
        correctAnswer: 2,
        explanation: "Il colore del suolo ha effetti trascurabili sul clima di una zona. I fattori climatici principali sono latitudine, altitudine, distanza dal mare, correnti oceaniche, venti dominanti e catene montuose."
      },
      {
        question: "Come si chiama il tipo di clima caratterizzato da estati secche e calde e inverni miti e piovosi?",
        options: ["Clima equatoriale", "Clima continentale", "Clima mediterraneo", "Clima tropicale"],
        correctAnswer: 2,
        explanation: "Il clima mediterraneo si caratterizza per estati calde e secche e inverni miti e piovosi. È tipico delle zone costiere intorno al Mar Mediterraneo, ma anche in California, Cile centrale e Sudafrica."
      },
      {
        question: "Come si chiama la zona di bassa pressione intorno alla quale l'aria ruota in senso antiorario (emisfero nord)?",
        options: ["Anticiclone", "Ciclone extratropicale", "Fronte caldo", "Isobara"],
        correctAnswer: 1,
        explanation: "I cicloni extratropicali (o depressioni) sono zone di bassa pressione attorno alle quali l'aria ruota in senso antiorario nell'emisfero nord. Portano condizioni di maltempo."
      }
    ],
    trueFalse: [
      {
        question: "La pressione atmosferica si misura con il barometro in ettopascal.",
        isTrue: true,
        explanation: "La pressione atmosferica si misura con il barometro e l'unità di misura più usata in meteorologia è l'ettopascal (hPa), dove la pressione standard al livello del mare è di circa 1013 hPa."
      },
      {
        question: "Il vento si sposta sempre dalle zone di bassa pressione verso quelle di alta pressione.",
        isTrue: false,
        explanation: "È il contrario: il vento si sposta da zone di alta pressione verso zone di bassa pressione. Questo flusso d'aria è causato dalla differenza di pressione atmosferica tra le due zone."
      },
      {
        question: "Il clima equatoriale è caratterizzato da caldo e umidità costanti tutto l'anno.",
        isTrue: true,
        explanation: "Il clima equatoriale, tipico delle zone vicine all'Equatore, è caratterizzato da temperature elevate (25-30°C) e abbondanti precipitazioni tutto l'anno, senza stagioni marcate."
      },
      {
        question: "L'altitudine non influenza il tipo di clima di una zona.",
        isTrue: false,
        explanation: "L'altitudine è un fattore climatico importante: la temperatura diminuisce con l'aumentare dell'altitudine (circa 0,65°C ogni 100 m), modificando significativamente il clima delle zone montuose."
      },
      {
        question: "Il cambiamento climatico causato dall'uomo sta alterando i pattern climatici globali.",
        isTrue: true,
        explanation: "L'aumento delle emissioni di gas serra da attività umane sta intensificando l'effetto serra, causando il riscaldamento globale che altera precipitazioni, temperature e frequenza degli eventi meteorologici estremi."
      }
    ]
  },
  'sci-59': {
    multipleChoice: [
      {
        question: "Quale percentuale dell'acqua terrestre è salata negli oceani e nei mari?",
        options: ["Circa il 3%", "Circa il 50%", "Circa il 97%", "Circa il 70%"],
        correctAnswer: 2,
        explanation: "Circa il 97% di tutta l'acqua terrestre è salata e si trova negli oceani e nei mari. Solo il 3% è acqua dolce."
      },
      {
        question: "Dove si trova la maggior parte dell'acqua dolce terrestre?",
        options: ["Nei fiumi e nei laghi", "Nelle falde sotterranee", "Nei ghiacciai e nelle calotte polari", "Nel vapore acqueo atmosferico"],
        correctAnswer: 2,
        explanation: "Circa il 69% dell'acqua dolce terrestre è intrappolata nei ghiacciai e nelle calotte polari di Groenlandia e Antartide. Solo una piccola percentuale è accessibile in fiumi, laghi e falde."
      },
      {
        question: "Come si chiama il continuo movimento dell'acqua tra oceani, atmosfera e superficie terrestre?",
        options: ["Ciclo idrogeologico", "Ciclo delle rocce", "Ciclo idrologico (o ciclo dell'acqua)", "Ciclo biogeochimico"],
        correctAnswer: 2,
        explanation: "Il ciclo idrologico (o ciclo dell'acqua) descrive il continuo movimento dell'acqua tra oceani, atmosfera e superficie terrestre, attraverso evaporazione, condensazione, precipitazione e scorrimento."
      },
      {
        question: "Qual è l'oceano più grande del mondo?",
        options: ["Oceano Atlantico", "Oceano Indiano", "Oceano Pacifico", "Oceano Artico"],
        correctAnswer: 2,
        explanation: "L'Oceano Pacifico è il più grande, coprendo circa un terzo dell'intera superficie terrestre. È delimitato dall'Asia e dall'Australia a ovest e dalle Americhe a est."
      },
      {
        question: "Come si chiamano le acque sotterranee profonde e in pressione?",
        options: ["Falde freatiche", "Falde artesiane", "Acque di run-off", "Acque interstiziali"],
        correctAnswer: 1,
        explanation: "Le falde artesiane sono falde acquifere profonde e in pressione, confinata tra due strati impermeabili. Le falde freatiche sono invece più superficiali e a pressione atmosferica."
      }
    ],
    trueFalse: [
      {
        question: "L'idrosfera comprende tutta l'acqua presente sulla Terra, sia liquida che solida che gassosa.",
        isTrue: true,
        explanation: "L'idrosfera è l'insieme di tutte le acque presenti sulla Terra in tutte le loro forme: liquida (oceani, fiumi, laghi), solida (ghiacciai, calotte polari) e gassosa (vapore acqueo atmosferico)."
      },
      {
        question: "I laghi possono avere origini molto diverse: glaciale, vulcanica, tettonica o artificiale.",
        isTrue: true,
        explanation: "I laghi si formano in vari modi: per escavazione glaciale (laghi alpini), in crateri vulcanici, in depressioni tettoniche (come il Lago Vittoria), o per costruzione di dighe artificiali."
      },
      {
        question: "Meno dell'1% dell'acqua dolce terrestre è direttamente accessibile in fiumi e laghi, ma è vitale per gli ecosistemi.",
        isTrue: true,
        explanation: "Nonostante rappresenti meno dell'1% dell'acqua dolce totale, l'acqua di fiumi e laghi è la più accessibile e vitale per gli ecosistemi terrestri, l'agricoltura e il consumo umano."
      },
      {
        question: "Gli oceani non svolgono alcun ruolo nella regolazione del clima terrestre.",
        isTrue: false,
        explanation: "Gli oceani hanno un ruolo fondamentale nella regolazione del clima: assorbono calore e CO₂, redistribuiscono il calore attraverso le correnti oceaniche e sono alla base del ciclo dell'acqua."
      },
      {
        question: "La salinità media degli oceani è di circa 35 grammi di sali per litro d'acqua.",
        isTrue: true,
        explanation: "La salinità media degli oceani è di circa 35 g/L (o 35 parti per mille), dovuta principalmente al cloruro di sodio (sale da cucina) e altri sali minerali."
      }
    ]
  },
  'sci-60': {
    multipleChoice: [
      {
        question: "Quale gas prodotto dalla combustione di carburanti è il principale responsabile dell'effetto serra potenziato?",
        options: ["Ossigeno (O₂)", "Anidride carbonica (CO₂)", "Azoto (N₂)", "Vapore acqueo (H₂O)"],
        correctAnswer: 1,
        explanation: "L'anidride carbonica (CO₂) è il principale gas serra prodotto dalla combustione di combustibili fossili. Il suo aumento in atmosfera intensifica l'effetto serra e il riscaldamento globale."
      },
      {
        question: "Cosa si intende per eutrofizzazione delle acque?",
        options: ["La purificazione naturale dei corsi d'acqua", "L'eccessiva proliferazione di alghe causata da nutrienti in eccesso", "L'aumento della salinità dei laghi", "La riduzione dell'ossigeno dovuta al freddo"],
        correctAnswer: 1,
        explanation: "L'eutrofizzazione è l'eccessiva proliferazione di alghe in corsi d'acqua e laghi causata dall'eccesso di nutrienti (azoto e fosforo) provenienti da fertilizzanti agricoli. Impoverisce l'ossigeno dell'acqua."
      },
      {
        question: "Come si chiamano le particelle microscopiche di plastica che inquinano gli oceani?",
        options: ["Nanoplastiche superficiali", "Microplastiche", "Polveri sottili", "Polimeri flottanti"],
        correctAnswer: 1,
        explanation: "Le microplastiche sono frammenti di plastica di dimensioni inferiori a 5 mm che si formano dalla degradazione di oggetti plastici più grandi o che vengono rilasciate direttamente (es. microfibbre)."
      },
      {
        question: "Quale sigla indica le particelle inquinanti atmosferiche più piccole e pericolose per la salute?",
        options: ["CO₂", "NOₓ", "PM2.5", "CFC"],
        correctAnswer: 2,
        explanation: "Le PM2.5 sono particelle con diametro inferiore a 2,5 micrometri. Sono le più pericolose perché penetrano in profondità nei polmoni e possono entrare nel flusso sanguigno, causando gravi danni alla salute."
      },
      {
        question: "Qual è una delle principali soluzioni all'inquinamento ambientale?",
        options: ["Aumentare l'uso dei combustibili fossili", "La transizione verso energie rinnovabili", "Costruire più discariche", "Ridurre il riciclo dei materiali"],
        correctAnswer: 1,
        explanation: "La transizione verso le energie rinnovabili riduce drasticamente le emissioni di gas serra e degli altri inquinanti atmosferici prodotti dalla combustione di combustibili fossili."
      }
    ],
    trueFalse: [
      {
        question: "L'inquinamento del suolo può contaminare le falde acquifere e entrare nella catena alimentare.",
        isTrue: true,
        explanation: "Le sostanze inquinanti nel suolo (pesticidi, metalli pesanti, idrocarburi) possono infiltrarsi nelle falde acquifere, raggiungere le piante e poi entrare nella catena alimentare attraverso gli animali che le mangiano."
      },
      {
        question: "L'inquinamento luminoso è causato dall'eccesso di luce artificiale notturna e non ha effetti sugli ecosistemi.",
        isTrue: false,
        explanation: "L'inquinamento luminoso ha effetti reali sugli ecosistemi: disturba i ritmi circadiani degli animali notturni, confonde gli uccelli migratori, interferisce con la riproduzione di alcune specie e riduce la biodiversità."
      },
      {
        question: "Le piogge acide sono causate dall'emissione di biossido di zolfo e ossidi di azoto nell'atmosfera.",
        isTrue: true,
        explanation: "Il biossido di zolfo (SO₂) e gli ossidi di azoto (NOₓ) emessi dalla combustione di combustibili fossili reagiscono con l'acqua atmosferica formando acidi che precipitano come piogge acide, danneggiando foreste e ecosistemi acquatici."
      },
      {
        question: "L'inquinamento marino da plastica è un problema minore che non danneggia significativamente la fauna marina.",
        isTrue: false,
        explanation: "L'inquinamento da plastica negli oceani è un grave problema: milioni di tonnellate entrano ogni anno nei mari, soffocando e intossicando la fauna marina, entrando nelle catene alimentari e formando enormi isole di rifiuti."
      },
      {
        question: "La produzione di energia rinnovabile, il riciclo e la riduzione dei consumi sono strategie efficaci per ridurre l'inquinamento.",
        isTrue: true,
        explanation: "Queste strategie agiscono sia sulle cause (riducendo la produzione di inquinanti) che sugli effetti dell'inquinamento. La transizione energetica verso le rinnovabili è considerata la leva più importante per ridurre l'inquinamento atmosferico e il cambiamento climatico."
      }
    ]
  }
};

let updatedCount = 0;

data.topics.forEach(topic => {
  if (quizData[topic.id]) {
    const existing = topic.quiz;
    const alreadyHasData = existing &&
      existing.multipleChoice &&
      existing.multipleChoice.length > 0;

    if (alreadyHasData) {
      console.log(`SKIP ${topic.id} (${topic.title}) — already has quiz data`);
    } else {
      topic.quiz = quizData[topic.id];
      updatedCount++;
      console.log(`UPDATED ${topic.id} (${topic.title})`);
    }
  }
});

const json = JSON.stringify(data, null, 2);
fs.writeFileSync(tmpPath, json, 'utf8');
fs.renameSync(tmpPath, filePath);

console.log(`\nDone. Updated ${updatedCount} topics.`);
