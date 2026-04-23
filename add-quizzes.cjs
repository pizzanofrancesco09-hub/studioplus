const fs = require('fs');
const filePath = './src/frontend/public/content/educazione-civica.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const quizzes = {
  'ec-50': {
    multipleChoice: [
      {id:'ec-50-mc-1',questionText:'Come si chiama il regolamento europeo sull\'intelligenza artificiale approvato nel 2024?',options:['GDPR','DSA','AI Act','DMA'],correctOptionIndex:2},
      {id:'ec-50-mc-2',questionText:'Come si chiama la sottocategoria del machine learning basata su reti neurali?',options:['Deep learning','Supervised learning','Reinforcement learning','Generative AI'],correctOptionIndex:0},
      {id:'ec-50-mc-3',questionText:'Cosa sono i "bias algoritmici"?',options:['Errori tecnici del software','Pregiudizi umani amplificati dall\'IA','Manipolazioni intenzionali','Problemi di sicurezza'],correctOptionIndex:1},
      {id:'ec-50-mc-4',questionText:'Come si chiamano i modelli linguistici di grandi dimensioni come ChatGPT?',options:['Machine learning','Deep learning','LLM (Large Language Model)','Neural network'],correctOptionIndex:2},
      {id:'ec-50-mc-5',questionText:'Quale tipo di sistema IA è soggetto a requisiti più stringenti secondo l\'AI Act UE?',options:['IA di intrattenimento','IA ad alto rischio','IA per il testo','IA per le immagini'],correctOptionIndex:1},
      {id:'ec-50-mc-6',questionText:'Quale questione etica fondamentale riguarda gli algoritmi che prendono decisioni importanti?',options:['La velocità di elaborazione','La trasparenza e la spiegabilità','Il costo computazionale','La connessione a Internet'],correctOptionIndex:1},
      {id:'ec-50-mc-7',questionText:'Quale uso dell\'IA è vietato o soggetto a requisiti stringenti dall\'AI Act?',options:['Traduzione automatica','Riconoscimento facciale in spazi pubblici','Raccomandazione musicale','Assistenti virtuali'],correctOptionIndex:1},
      {id:'ec-50-mc-8',questionText:'L\'IA impara da grandi quantità di dati in modo:',options:['Solo tramite programmazione esplicita','Attraverso il machine learning senza programmazione esplicita per ogni compito','Solo tramite regole scritte da umani','Attraverso sensori fisici'],correctOptionIndex:1},
      {id:'ec-50-mc-9',questionText:'Quale rischio rappresenta l\'automazione dell\'IA per il mercato del lavoro?',options:['Crea solo nuovi posti di lavoro','Elimina alcuni posti di lavoro','Non ha alcun impatto','Riduce la produttività'],correctOptionIndex:1},
      {id:'ec-50-mc-10',questionText:'Cosa chiede l\'etica digitale agli utenti?',options:['Di usare la tecnologia il più possibile','Di usarla in modo responsabile, critico e consapevole','Di evitare qualsiasi tecnologia','Di affidarsi completamente all\'IA'],correctOptionIndex:1}
    ],
    trueFalse: [
      {id:'ec-50-tf-1',questionText:'L\'AI Act UE è il primo quadro normativo globale sull\'intelligenza artificiale.',isTrue:true},
      {id:'ec-50-tf-2',questionText:'I bias algoritmici amplificano i pregiudizi umani presenti nei dati di addestramento.',isTrue:true},
      {id:'ec-50-tf-3',questionText:'Il deep learning è basato su reti neurali artificiali.',isTrue:true},
      {id:'ec-50-tf-4',questionText:'I sistemi di IA ad alto rischio sono soggetti a requisiti meno stringenti.',isTrue:false},
      {id:'ec-50-tf-5',questionText:'La trasparenza degli algoritmi è una questione etica fondamentale.',isTrue:true},
      {id:'ec-50-tf-6',questionText:'Il riconoscimento facciale in spazi pubblici è vietato o soggetto a forti limitazioni dall\'AI Act.',isTrue:true},
      {id:'ec-50-tf-7',questionText:'I modelli linguistici come ChatGPT sono esempi di LLM.',isTrue:true},
      {id:'ec-50-tf-8',questionText:'L\'automazione dell\'IA non ha alcun impatto sul mercato del lavoro.',isTrue:false},
      {id:'ec-50-tf-9',questionText:'Il machine learning permette all\'IA di imparare da enormi quantità di dati.',isTrue:true},
      {id:'ec-50-tf-10',questionText:'L\'etica digitale non riguarda i cittadini comuni, solo le aziende.',isTrue:false}
    ]
  },
  'ec-51': {
    multipleChoice: [
      {id:'ec-51-mc-1',questionText:'Cosa è la corruzione?',options:['Una forma di risparmio fiscale','L\'abuso di un ruolo per ottenere vantaggi personali indebiti','Una forma di protesta politica','Un tipo di elusione fiscale'],correctOptionIndex:1},
      {id:'ec-51-mc-2',questionText:'Come si chiama il reato in cui un funzionario si appropria di risorse pubbliche per uso privato?',options:['Corruzione','Peculato','Concussione','Turbativa d\'asta'],correctOptionIndex:1},
      {id:'ec-51-mc-3',questionText:'In quale anno è stata istituita l\'ANAC (Autorità Nazionale Anticorruzione)?',options:['2010','2012','2014','2016'],correctOptionIndex:2},
      {id:'ec-51-mc-4',questionText:'Come si chiama il reato in cui è il funzionario a costringere il cittadino a pagare?',options:['Corruzione','Peculato','Concussione','Traffico di influenze'],correctOptionIndex:2},
      {id:'ec-51-mc-5',questionText:'Come si chiama la legge anticorruzione del 2012?',options:['Legge Mancino','Legge Severino','Legge Rognoni-La Torre','Legge Legge Cirinnà'],correctOptionIndex:1},
      {id:'ec-51-mc-6',questionText:'Quale organizzazione internazionale misura la percezione della corruzione?',options:['OMS','OCSE','Transparency International','Banca Mondiale'],correctOptionIndex:2},
      {id:'ec-51-mc-7',questionText:'Dove si colloca l\'Italia nell\'indice di percezione della corruzione di Transparency International?',options:['Tra i più virtuosi (top 10)','Intorno al 10° posto','Intorno al 40° posto','Tra i più corrotti'],correctOptionIndex:2},
      {id:'ec-51-mc-8',questionText:'Come si chiama il reato di manipolare gare pubbliche?',options:['Corruzione','Peculato','Turbativa d\'asta','Frode fiscale'],correctOptionIndex:2},
      {id:'ec-51-mc-9',questionText:'Quanti miliardi si stimano persi ogni anno in Italia per corruzione?',options:['Alcuni miliardi','Decine di miliardi','Centinaia di miliardi','Migliaia di miliardi'],correctOptionIndex:1},
      {id:'ec-51-mc-10',questionText:'Dove si costruisce principalmente la cultura della legalità?',options:['Solo nelle tribunali','Solo nelle forze dell\'ordine','A partire dalla scuola e dalla famiglia','Solo nelle istituzioni politiche'],correctOptionIndex:2}
    ],
    trueFalse: [
      {id:'ec-51-tf-1',questionText:'L\'ANAC è l\'autorità italiana che contrasta la corruzione nella PA.',isTrue:true},
      {id:'ec-51-tf-2',questionText:'Il peculato consiste nell\'appropriarsi di risorse pubbliche per uso privato.',isTrue:true},
      {id:'ec-51-tf-3',questionText:'La legge Severino del 2012 ha rafforzato il sistema di prevenzione della corruzione.',isTrue:true},
      {id:'ec-51-tf-4',questionText:'Transparency International classifica l\'Italia tra i Paesi più virtuosi in Europa.',isTrue:false},
      {id:'ec-51-tf-5',questionText:'La concussione è il reato in cui il funzionario costringe il cittadino a pagare.',isTrue:true},
      {id:'ec-51-tf-6',questionText:'La corruzione non ha costi economici significativi per lo Stato.',isTrue:false},
      {id:'ec-51-tf-7',questionText:'La turbativa d\'asta consiste nel manipolare gare pubbliche.',isTrue:true},
      {id:'ec-51-tf-8',questionText:'La cultura della legalità si costruisce a partire dalla scuola e dalla famiglia.',isTrue:true},
      {id:'ec-51-tf-9',questionText:'Si stimano decine di miliardi di euro di corruzione l\'anno in Italia.',isTrue:true},
      {id:'ec-51-tf-10',questionText:'Rispettare le regole anche quando nessuno guarda è parte della cultura della legalità.',isTrue:true}
    ]
  },
  'ec-52': {
    multipleChoice: [
      {id:'ec-52-mc-1',questionText:'Quale organizzazione mafiosa opera principalmente in Calabria?',options:['Cosa Nostra','Camorra','\'Ndrangheta','Sacra Corona Unita'],correctOptionIndex:2},
      {id:'ec-52-mc-2',questionText:'Quale organizzazione mafiosa opera principalmente in Campania?',options:['Cosa Nostra','Camorra','\'Ndrangheta','Sacra Corona Unita'],correctOptionIndex:1},
      {id:'ec-52-mc-3',questionText:'Quale articolo del Codice penale punisce l\'associazione di tipo mafioso?',options:['Art. 416','Art. 416-bis','Art. 270','Art. 280'],correctOptionIndex:1},
      {id:'ec-52-mc-4',questionText:'In quale anno fu assassinato il giudice Giovanni Falcone?',options:['1990','1991','1992','1993'],correctOptionIndex:2},
      {id:'ec-52-mc-5',questionText:'In quale anno fu assassinato il giudice Paolo Borsellino?',options:['1991','1992','1993','1994'],correctOptionIndex:1},
      {id:'ec-52-mc-6',questionText:'Come si chiama la legge del 1982 che introdusse la confisca dei beni ai mafiosi?',options:['Legge La Torre','Legge Rognoni-La Torre','Legge Cossiga','Legge Mancino'],correctOptionIndex:1},
      {id:'ec-52-mc-7',questionText:'Chi ha fondato Libera, l\'associazione antimafia?',options:['Giovanni Falcone','Paolo Borsellino','Don Luigi Ciotti','Leonardo Sciascia'],correctOptionIndex:2},
      {id:'ec-52-mc-8',questionText:'In quale anno è stata fondata Libera?',options:['1990','1992','1995','2000'],correctOptionIndex:2},
      {id:'ec-52-mc-9',questionText:'Quale è l\'organizzazione mafiosa considerata oggi la più potente per volume d\'affari?',options:['Cosa Nostra','Camorra','\'Ndrangheta','Sacra Corona Unita'],correctOptionIndex:2},
      {id:'ec-52-mc-10',questionText:'Qual è il principale traffico che ha arricchito la \'Ndrangheta?',options:['Traffico di armi','Traffico internazionale di cocaina','Traffico di rifiuti','Traffico di valuta',''],correctOptionIndex:1}
    ],
    trueFalse: [
      {id:'ec-52-tf-1',questionText:'La \'Ndrangheta opera principalmente in Calabria.',isTrue:true},
      {id:'ec-52-tf-2',questionText:'L\'art. 416-bis del Codice penale punisce l\'associazione di tipo mafioso.',isTrue:true},
      {id:'ec-52-tf-3',questionText:'Il giudice Falcone è stato assassinato il 23 maggio 1992.',isTrue:true},
      {id:'ec-52-tf-4',questionText:'Il giudice Borsellino è stato assassinato il 19 luglio 1992.',isTrue:true},
      {id:'ec-52-tf-5',questionText:'La legge Rognoni-La Torre del 1982 ha introdotto la confisca dei beni mafiosi.',isTrue:true},
      {id:'ec-52-tf-6',questionText:'Libera è un\'associazione antimafia fondata da Don Luigi Ciotti nel 1995.',isTrue:true},
      {id:'ec-52-tf-7',questionText:'La Camorra opera principalmente in Sicilia.',isTrue:false},
      {id:'ec-52-tf-8',questionText:'La \'Ndrangheta è oggi considerata la più potente organizzazione mafiosa al mondo per volume d\'affari.',isTrue:true},
      {id:'ec-52-tf-9',questionText:'Combattere la mafia include non essere omertosi e segnalare le estorsioni.',isTrue:true},
      {id:'ec-52-tf-10',questionText:'Cosa Nostra opera principalmente in Calabria.',isTrue:false}
    ]
  },
  'ec-53': {
    multipleChoice: [
      {id:'ec-53-mc-1',questionText:'Quanti enti registrati compone il Terzo Settore italiano?',options:['Circa 50.000','Circa 100.000','Oltre 350.000','Circa 1 milione'],correctOptionIndex:2},
      {id:'ec-53-mc-2',questionText:'Quanti volontari attivi esistono in Italia?',options:['500.000','1 milione','5 milioni','10 milioni'],correctOptionIndex:2},
      {id:'ec-53-mc-3',questionText:'Quale articolo della Costituzione richiede l\'adempimento dei doveri di solidarietà?',options:['Art. 1','Art. 2','Art. 3','Art. 4'],correctOptionIndex:1},
      {id:'ec-53-mc-4',questionText:'Come si chiama il Codice del Terzo Settore?',options:['D.Lgs. 300/1970','D.Lgs. 117/2017','D.Lgs. 81/2015','D.Lgs. 52/2004'],correctOptionIndex:1},
      {id:'ec-53-mc-5',questionText:'Come si chiama la principale organizzazione italiana per la donazione di sangue?',options:['AIDO','AVIS','CRI','LILT'],correctOptionIndex:1},
      {id:'ec-53-mc-6',questionText:'Quanti mesi dura il Servizio Civile Universale?',options:['6 mesi','9 mesi','12 mesi','18 mesi'],correctOptionIndex:2},
      {id:'ec-53-mc-7',questionText:'Quanti volontari di protezione civile ci sono in Italia?',options:['100.000','500.000','1 milione','3 milioni'],correctOptionIndex:2},
      {id:'ec-53-mc-8',questionText:'Quale fascia di età può partecipare al Servizio Civile Universale?',options:['16-24 anni','18-28 anni','18-35 anni','20-30 anni'],correctOptionIndex:1},
      {id:'ec-53-mc-9',questionText:'Quale organizzazione ambientalista è attiva nel volontariato in Italia?',options:['AVIS','Legambiente','LILT','Caritas'],correctOptionIndex:1},
      {id:'ec-53-mc-10',questionText:'Quale è l\'effetto personale del volontariato su chi lo pratica?',options:['Aumenta la solitudine','Riduce il benessere psicologico','Aumenta il senso di appartenenza e il benessere','Non ha effetti sulla persona'],correctOptionIndex:2}
    ],
    trueFalse: [
      {id:'ec-53-tf-1',questionText:'In Italia ci sono circa 5 milioni di volontari attivi.',isTrue:true},
      {id:'ec-53-tf-2',questionText:'L\'art. 2 della Costituzione richiede i doveri di solidarietà.',isTrue:true},
      {id:'ec-53-tf-3',questionText:'Il Codice del Terzo Settore è il D.Lgs. 117/2017.',isTrue:true},
      {id:'ec-53-tf-4',questionText:'L\'AVIS è la principale organizzazione per la donazione di sangue.',isTrue:true},
      {id:'ec-53-tf-5',questionText:'Il Servizio Civile Universale dura 12 mesi.',isTrue:true},
      {id:'ec-53-tf-6',questionText:'Il volontariato ha solo benefici per la comunità, non per chi lo pratica.',isTrue:false},
      {id:'ec-53-tf-7',questionText:'In Italia operano oltre un milione di volontari di protezione civile.',isTrue:true},
      {id:'ec-53-tf-8',questionText:'Il Terzo Settore italiano conta oltre 350.000 enti registrati.',isTrue:true},
      {id:'ec-53-tf-9',questionText:'Il Servizio Civile Universale è aperto ai giovani dai 18 ai 28 anni.',isTrue:true},
      {id:'ec-53-tf-10',questionText:'Legambiente è un\'organizzazione ambientalista che opera nel volontariato.',isTrue:true}
    ]
  },
  'ec-54': {
    multipleChoice: [
      {id:'ec-54-mc-1',questionText:'Quanti cittadini stranieri regolari vivono in Italia circa?',options:['1 milione','3 milioni','5 milioni','8 milioni'],correctOptionIndex:2},
      {id:'ec-54-mc-2',questionText:'Quale percentuale della popolazione italiana è composta da stranieri?',options:['2%','5%','8%','12%'],correctOptionIndex:2},
      {id:'ec-54-mc-3',questionText:'Quanti alunni con cittadinanza non italiana ci sono nelle scuole italiane?',options:['Circa 200.000','Circa 500.000','Circa 870.000','Circa 2 milioni'],correctOptionIndex:2},
      {id:'ec-54-mc-4',questionText:'Quale percentuale del totale rappresentano gli alunni stranieri nelle scuole italiane?',options:['Circa 5%','Circa 10%','Circa 15%','Circa 20%'],correctOptionIndex:1},
      {id:'ec-54-mc-5',questionText:'Quale modello di gestione delle diversità culturali mantiene le comunità separate?',options:['Integrazione','Assimilazione','Segregazione','Multiculturalismo'],correctOptionIndex:2},
      {id:'ec-54-mc-6',questionText:'Quale articolo della Costituzione vieta le discriminazioni basate su razza, lingua e religione?',options:['Art. 2','Art. 3','Art. 10','Art. 18'],correctOptionIndex:1},
      {id:'ec-54-mc-7',questionText:'Quale modello di gestione richiede l\'abbandono della propria identità culturale?',options:['Integrazione','Assimilazione','Segregazione','Multiculturalismo'],correctOptionIndex:1},
      {id:'ec-54-mc-8',questionText:'Da quanti Paesi diversi provengono gli stranieri in Italia?',options:['50','100','150','195'],correctOptionIndex:3},
      {id:'ec-54-mc-9',questionText:'Quale luogo privilegiato di integrazione viene indicato nel testo?',options:['Il posto di lavoro','La scuola','Il quartiere','La famiglia'],correctOptionIndex:1},
      {id:'ec-54-mc-10',questionText:'Quale è un beneficio di una società multiculturale ben integrata?',options:['Maggiore omogeneità culturale','Creatività, innovazione e arricchimento culturale','Riduzione degli immigrati','Eliminazione delle diversità'],correctOptionIndex:1}
    ],
    trueFalse: [
      {id:'ec-54-tf-1',questionText:'In Italia vivono oltre 5 milioni di cittadini stranieri regolari.',isTrue:true},
      {id:'ec-54-tf-2',questionText:'Gli stranieri rappresentano circa l\'8% della popolazione italiana.',isTrue:true},
      {id:'ec-54-tf-3',questionText:'L\'art. 3 della Costituzione vieta le discriminazioni.',isTrue:true},
      {id:'ec-54-tf-4',questionText:'L\'assimilazione richiede l\'abbandono della propria identità culturale.',isTrue:true},
      {id:'ec-54-tf-5',questionText:'La segregazione favorisce l\'integrazione delle comunità diverse.',isTrue:false},
      {id:'ec-54-tf-6',questionText:'La scuola è il luogo privilegiato di integrazione secondo il testo.',isTrue:true},
      {id:'ec-54-tf-7',questionText:'Gli alunni stranieri nelle scuole italiane sono circa 870.000.',isTrue:true},
      {id:'ec-54-tf-8',questionText:'L\'integrazione richiede che gli immigrati rispettino le leggi della società di accoglienza.',isTrue:true},
      {id:'ec-54-tf-9',questionText:'La multiculturalità non porta alcun beneficio alla società.',isTrue:false},
      {id:'ec-54-tf-10',questionText:'In Italia vivono stranieri da circa 195 Paesi diversi.',isTrue:true}
    ]
  },
  'ec-55': {
    multipleChoice: [
      {id:'ec-55-mc-1',questionText:'Di quanto guadagnano in media le donne in meno degli uomini a parità di ruolo?',options:['5%','10%','18%','30%'],correctOptionIndex:2},
      {id:'ec-55-mc-2',questionText:'Come si chiama il fenomeno che impedisce alle donne di raggiungere le posizioni di vertice?',options:['Tetto di marmo','Soffitto di cristallo','Muro di vetro','Barriera rosa'],correctOptionIndex:1},
      {id:'ec-55-mc-3',questionText:'Quale è il tasso di occupazione femminile in Italia?',options:['Circa 40%','Circa 51%','Circa 65%','Circa 75%'],correctOptionIndex:1},
      {id:'ec-55-mc-4',questionText:'Come si chiama la convenzione ONU sull\'eliminazione delle discriminazioni contro le donne?',options:['CRC','CRPD','CEDAW','CERD'],correctOptionIndex:2},
      {id:'ec-55-mc-5',questionText:'Quale SDG dell\'Agenda 2030 riguarda la parità di genere?',options:['SDG 3','SDG 4','SDG 5','SDG 6'],correctOptionIndex:2},
      {id:'ec-55-mc-6',questionText:'In quale anno è stata firmata la CEDAW?',options:['1975','1979','1985','1990'],correctOptionIndex:1},
      {id:'ec-55-mc-7',questionText:'Quali articoli della Costituzione garantiscono la parità di genere?',options:['Art. 1 e Art. 11','Art. 3 e Art. 37','Art. 9 e Art. 41','Art. 29 e Art. 32'],correctOptionIndex:1},
      {id:'ec-55-mc-8',questionText:'Come si chiama il Piano governativo italiano sulla parità di genere 2021-2026?',options:['Piano Nazionale Donna','Piano Strategico Nazionale sulla Parità di Genere','Agenda Rosa','Piano Pari Opportunità'],correctOptionIndex:1},
      {id:'ec-55-mc-9',questionText:'Cosa sono i "congedi parentali paritari"?',options:['Congedi solo per le madri','Congedi uguali per entrambi i genitori','Congedi solo per i padri','Congedi scolastici'],correctOptionIndex:1},
      {id:'ec-55-mc-10',questionText:'Chi sono le "Consigliere di Parità" in Italia?',options:['Funzionarie che vigilano sull\'applicazione delle norme anti-discriminazione','Consiglieri politici del Governo','Giudici del Tribunale per le famiglie','Rappresentanti delle aziende'],correctOptionIndex:0}
    ],
    trueFalse: [
      {id:'ec-55-tf-1',questionText:'Le donne guadagnano in media il 18% in meno degli uomini a parità di ruolo.',isTrue:true},
      {id:'ec-55-tf-2',questionText:'Il "soffitto di cristallo" indica le barriere che impediscono alle donne di raggiungere posizioni di vertice.',isTrue:true},
      {id:'ec-55-tf-3',questionText:'Il tasso di occupazione femminile in Italia è tra i più alti in Europa.',isTrue:false},
      {id:'ec-55-tf-4',questionText:'La CEDAW è la convenzione ONU del 1979 sull\'eliminazione delle discriminazioni contro le donne.',isTrue:true},
      {id:'ec-55-tf-5',questionText:'Il SDG 5 dell\'Agenda 2030 riguarda la parità di genere.',isTrue:true},
      {id:'ec-55-tf-6',questionText:'L\'art. 37 della Costituzione garantisce la parità retributiva tra uomo e donna.',isTrue:true},
      {id:'ec-55-tf-7',questionText:'Le quote di genere nelle liste elettorali sono uno strumento per le pari opportunità.',isTrue:true},
      {id:'ec-55-tf-8',questionText:'Il lavoro di cura non retribuito ricade principalmente sugli uomini.',isTrue:false},
      {id:'ec-55-tf-9',questionText:'I congedi parentali paritari mirano a dividere equamente il lavoro di cura tra i genitori.',isTrue:true},
      {id:'ec-55-tf-10',questionText:'La parità di genere è già completamente realizzata in Italia.',isTrue:false}
    ]
  },
  'ec-56': {
    multipleChoice: [
      {id:'ec-56-mc-1',questionText:'In quale anno è stata approvata negli USA la legge sui diritti civili che abolì la segregazione razziale?',options:['1954','1960','1964','1968'],correctOptionIndex:2},
      {id:'ec-56-mc-2',questionText:'In quale anno è stato abolito l\'apartheid in Sudafrica?',options:['1990','1992','1994','1996'],correctOptionIndex:2},
      {id:'ec-56-mc-3',questionText:'Come si chiama in Italia la legge che punisce la propaganda di idee fondate sull\'odio razziale?',options:['Legge Severino','Legge Mancino','Legge Bassanini','Legge Cirinnà'],correctOptionIndex:1},
      {id:'ec-56-mc-4',questionText:'Quale articolo del Codice penale vieta l\'istigazione all\'odio razziale?',options:['Art. 416-bis','Art. 604-bis','Art. 615-ter','Art. 270'],correctOptionIndex:1},
      {id:'ec-56-mc-5',questionText:'Quanti ebrei furono uccisi nell\'Olocausto nazista?',options:['1 milione','3 milioni','6 milioni','10 milioni'],correctOptionIndex:2},
      {id:'ec-56-mc-6',questionText:'Quale articolo della Costituzione italiana vieta le discriminazioni basate su razza?',options:['Art. 1','Art. 2','Art. 3','Art. 10'],correctOptionIndex:2},
      {id:'ec-56-mc-7',questionText:'Quale tipo di razzismo consiste in normative o pratiche di sistema che discriminano certi gruppi?',options:['Razzismo individuale','Razzismo istituzionale','Razzismo strutturale','Razzismo culturale'],correctOptionIndex:1},
      {id:'ec-56-mc-8',questionText:'Quando è stata approvata la legge Mancino in Italia?',options:['1968','1975','1990','1993'],correctOptionIndex:1},
      {id:'ec-56-mc-9',questionText:'Quale strumento educativo è più efficace per prevenire il razzismo?',options:['La limitazione dell\'immigrazione','L\'educazione, la storia e la promozione dell\'empatia','La segregazione controllata','Il divieto di culture diverse'],correctOptionIndex:1},
      {id:'ec-56-mc-10',questionText:'La divisione degli esseri umani in "razze" ha basi scientifiche?',options:['Sì, è dimostrata dalla genetica','No, è una pseudoscienza smentita dalla biologia moderna','Solo in alcuni contesti','Dipende dall\'origine geografica'],correctOptionIndex:1}
    ],
    trueFalse: [
      {id:'ec-56-tf-1',questionText:'Il razzismo non ha basi scientifiche ed è smentito dalla biologia moderna.',isTrue:true},
      {id:'ec-56-tf-2',questionText:'La legge Mancino vieta la propaganda di idee fondate sull\'odio razziale.',isTrue:true},
      {id:'ec-56-tf-3',questionText:'L\'apartheid in Sudafrica è stato abolito nel 1994.',isTrue:true},
      {id:'ec-56-tf-4',questionText:'La legge sui diritti civili negli USA è stata approvata nel 1964.',isTrue:true},
      {id:'ec-56-tf-5',questionText:'L\'art. 604-bis del Codice penale vieta l\'incitamento all\'odio razziale.',isTrue:true},
      {id:'ec-56-tf-6',questionText:'L\'Olocausto ha causato la morte di 6 milioni di ebrei.',isTrue:true},
      {id:'ec-56-tf-7',questionText:'Il razzismo istituzionale consiste solo in comportamenti individuali.',isTrue:false},
      {id:'ec-56-tf-8',questionText:'L\'art. 3 della Costituzione italiana vieta le discriminazioni basate sulla razza.',isTrue:true},
      {id:'ec-56-tf-9',questionText:'La prevenzione del razzismo passa attraverso l\'educazione e la promozione dell\'empatia.',isTrue:true},
      {id:'ec-56-tf-10',questionText:'La rappresentazione positiva delle diversità nei media aiuta a combattere il razzismo.',isTrue:true}
    ]
  }
};

for (const [id, quiz] of Object.entries(quizzes)) {
  const topicIndex = data.topics.findIndex(t => t.id === id);
  if (topicIndex !== -1) {
    data.topics[topicIndex].quiz = quiz;
    console.log('Added quiz for ' + id);
  } else {
    console.log('ERROR: topic ' + id + ' not found');
  }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log('Done batch 8');
