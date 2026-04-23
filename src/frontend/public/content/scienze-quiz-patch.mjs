import fs from 'fs';

const filePath = '/home/ubuntu/workspace/app/src/frontend/public/content/scienze.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const quizData = {
  'sci-11': {
    multipleChoice: [
      {"question": "Cosa si intende per sito attivo di un enzima?", "options": ["La regione dove l'enzima si lega al prodotto", "La regione tridimensionale dove avviene il legame con il substrato", "Il centro dell'enzima privo di attivita catalitica", "La parte che si denatura per prima"], "correctAnswer": 1, "explanation": "Il sito attivo e la regione tridimensionale dell'enzima dove il substrato si lega e avviene la catalisi."},
      {"question": "Come si chiama il processo metabolico che degrada molecole complesse rilasciando energia?", "options": ["Anabolismo", "Biosintesi", "Catabolismo", "Metabolismo basale"], "correctAnswer": 2, "explanation": "Il catabolismo degrada molecole complesse in molecole piu semplici con rilascio di energia, come nella respirazione cellulare."},
      {"question": "Qual e la molecola energetica universale della cellula prodotta dal catabolismo?", "options": ["ADP", "NADH", "FADH2", "ATP"], "correctAnswer": 3, "explanation": "L'ATP (adenosina trifosfato) e la principale molecola energetica della cellula, prodotta dal catabolismo."},
      {"question": "Cosa descrive il modello dell'adattamento indotto per gli enzimi?", "options": ["Il sito attivo ha forma rigida", "L'enzima si consuma durante la catalisi", "Il sito attivo si modifica per adattarsi al substrato", "L'enzima cambia substrato in base alla temperatura"], "correctAnswer": 2, "explanation": "Il modello dell'adattamento indotto: il sito attivo si modifica leggermente per adattarsi al substrato."},
      {"question": "Un inibitore competitivo blocca l'enzima perche:", "options": ["Distrugge il sito attivo", "Si lega al substrato", "Si lega al sito attivo occupando il posto del substrato", "Aumenta la temperatura ottimale"], "correctAnswer": 2, "explanation": "L'inibitore competitivo ha struttura simile al substrato e si lega al sito attivo, impedendo al substrato reale di legarsi."}
    ],
    trueFalse: [
      {"question": "Gli enzimi vengono consumati e distrutti durante le reazioni chimiche che catalizzano.", "isTrue": false, "explanation": "Gli enzimi NON vengono consumati: sono catalizzatori che accelerano le reazioni senza essere distrutti."},
      {"question": "La denaturazione di un enzima ne distrugge la struttura tridimensionale causando la perdita di funzione.", "isTrue": true, "explanation": "La denaturazione altera la struttura tridimensionale dell'enzima, rendendo il sito attivo non funzionale."},
      {"question": "L'anabolismo produce energia rilasciando molecole complesse.", "isTrue": false, "explanation": "L'anabolismo sintetizza molecole complesse CONSUMANDO energia. E il catabolismo che libera energia."},
      {"question": "Ogni enzima ha una temperatura e un pH ottimali ai quali funziona con massima efficienza.", "isTrue": true, "explanation": "Ogni enzima ha condizioni ottimali specifiche, es. la pepsina funziona meglio a pH acido."},
      {"question": "Il metabolismo comprende sia il catabolismo che l'anabolismo.", "isTrue": true, "explanation": "Il metabolismo e l'insieme di tutte le reazioni chimiche cellulari, sia cataboliche che anaboliche."}
    ]
  },
  'sci-12': {
    multipleChoice: [
      {"question": "Quale dei seguenti e un polisaccaride di riserva energetica nelle piante?", "options": ["Cellulosa", "Glicogeno", "Amido", "Chitina"], "correctAnswer": 2, "explanation": "L'amido e il polisaccaride di riserva delle piante; il glicogeno svolge la stessa funzione negli animali. La cellulosa e strutturale."},
      {"question": "Qual e la funzione principale dei fosfolipidi nelle cellule?", "options": ["Riserva energetica", "Costituire il doppio strato della membrana cellulare", "Trasmissione degli impulsi nervosi", "Catalisi delle reazioni metaboliche"], "correctAnswer": 1, "explanation": "I fosfolipidi costituiscono il doppio strato lipidico della membrana cellulare grazie alla loro struttura anfipatica (testa idrofila, code idrofobe)."},
      {"question": "Come si chiama il disaccaride presente nel latte?", "options": ["Saccarosio", "Maltosio", "Lattosio", "Fruttosio"], "correctAnswer": 2, "explanation": "Il lattosio e il disaccaride del latte, composto da glucosio e galattosio. Il saccarosio (glucosio + fruttosio) e lo zucchero comune."},
      {"question": "I trigliceridi sono la principale forma di:", "options": ["Catalisi enzimatica negli animali", "Riserva energetica negli animali", "Struttura delle membrane", "Trasporto dell'ossigeno"], "correctAnswer": 1, "explanation": "I trigliceridi sono la principale forma di riserva energetica negli animali, contenendo il doppio dell'energia per grammo rispetto ai carboidrati."},
      {"question": "Quale classe di biomolecole comprende il colesterolo e gli ormoni sessuali?", "options": ["Carboidrati", "Proteine", "Acidi nucleici", "Steroidi (lipidi)"], "correctAnswer": 3, "explanation": "Il colesterolo e gli ormoni sessuali (testosterone, estrogeni) sono steroidi, una classe di lipidi con struttura a quattro anelli."}
    ],
    trueFalse: [
      {"question": "I grassi insaturi di origine vegetale sono solidi a temperatura ambiente.", "isTrue": false, "explanation": "I grassi insaturi di origine vegetale sono LIQUIDI a temperatura ambiente (oli). I grassi saturi di origine animale sono invece solidi."},
      {"question": "Il glucosio e la principale fonte di energia per le cellule e viene usato nella respirazione cellulare.", "isTrue": true, "explanation": "Il glucosio e il monosaccaride principale come fonte energetica, ossidato nella respirazione cellulare per produrre ATP."},
      {"question": "I carboidrati sono composti formati solo da carbonio e idrogeno.", "isTrue": false, "explanation": "I carboidrati sono composti da carbonio, idrogeno E ossigeno. La formula generale e (CH2O)n."},
      {"question": "La cellulosa e un polisaccaride strutturale che forma la parete cellulare vegetale.", "isTrue": true, "explanation": "Corretto: la cellulosa e il principale componente della parete cellulare delle piante, fornendo rigidita e sostegno strutturale."},
      {"question": "I lipidi sono molecole idrofile, cioe solubili in acqua.", "isTrue": false, "explanation": "I lipidi sono IDROFOBI (poco solubili in acqua). Questa proprieta e fondamentale per la formazione delle membrane cellulari."}
    ]
  },
  'sci-13': {
    multipleChoice: [
      {"question": "Quale zucchero e presente nell'RNA ma non nel DNA?", "options": ["Desossiribosio", "Glucosio", "Ribosio", "Fruttosio"], "correctAnswer": 2, "explanation": "L'RNA contiene ribosio, mentre il DNA contiene desossiribosio (manca un ossidrile in posizione 2). Questa e la principale differenza strutturale tra i due acidi nucleici."},
      {"question": "Quale base azotata del DNA e complementare alla adenina (A)?", "options": ["Guanina (G)", "Citosina (C)", "Uracile (U)", "Timina (T)"], "correctAnswer": 3, "explanation": "Nel DNA, l'adenina (A) si accoppia sempre con la timina (T) tramite 2 legami idrogeno. Guanina e citosina formano 3 legami idrogeno."},
      {"question": "Quale tipo di RNA porta gli amminoacidi al ribosoma durante la sintesi proteica?", "options": ["mRNA", "rRNA", "tRNA", "snRNA"], "correctAnswer": 2, "explanation": "Il tRNA (RNA di trasporto) porta gli amminoacidi specifici al ribosoma. Ogni tRNA ha un anticodone complementare al codone dell'mRNA."},
      {"question": "Come viene chiamato il principio che descrive il flusso dell'informazione genetica?", "options": ["Legge di Mendel", "Dogma centrale della biologia molecolare", "Principio di complementarita", "Legge di Watson-Crick"], "correctAnswer": 1, "explanation": "Il dogma centrale descrive il flusso: DNA -> RNA -> Proteina. L'informazione genetica fluisce dal DNA all'mRNA (trascrizione) e dall'mRNA alla proteina (traduzione)."},
      {"question": "Quale base azotata dell'RNA sostituisce la timina presente nel DNA?", "options": ["Adenina", "Guanina", "Citosina", "Uracile"], "correctAnswer": 3, "explanation": "L'RNA usa l'uracile (U) al posto della timina (T). L'uracile si accoppia con l'adenina, esattamente come fa la timina nel DNA."}
    ],
    trueFalse: [
      {"question": "Il DNA e una molecola a doppio filamento a forma di doppia elica.", "isTrue": true, "explanation": "Corretto: il DNA ha struttura a doppia elica con due catene polinucleotidiche complementari e antiparallele, tenute insieme da legami idrogeno tra le basi."},
      {"question": "L'RNA e strutturalmente identico al DNA, tranne per la lunghezza.", "isTrue": false, "explanation": "L'RNA differisce dal DNA per: e a singolo filamento, usa ribosio invece del desossiribosio, e usa uracile invece della timina."},
      {"question": "Nel DNA, la guanina si accoppia sempre con la citosina.", "isTrue": true, "explanation": "Corretto: G-C e una delle due coppie di basi complementari nel DNA (l'altra e A-T). G-C forma 3 legami idrogeno, A-T ne forma 2."},
      {"question": "Gli acidi nucleici si trovano solo nel nucleo cellulare.", "isTrue": false, "explanation": "Gli acidi nucleici si trovano anche nei mitocondri e nei cloroplasti, organelli che possiedono un proprio DNA circolare."},
      {"question": "I codoni sono triplette di basi dell'mRNA che codificano per specifici amminoacidi.", "isTrue": true, "explanation": "Esatto: ogni codone e una tripletta di 3 nucleotidi dell'mRNA che specifica un determinato amminoacido o un segnale di stop."}
    ]
  },
  'sci-14': {
    multipleChoice: [
      {"question": "Dove avviene la trascrizione del DNA in mRNA nelle cellule eucariotiche?", "options": ["Nel citoplasma", "Nei ribosomi", "Nel nucleo", "Nel reticolo endoplasmatico"], "correctAnswer": 2, "explanation": "La trascrizione avviene nel nucleo della cellula, dove l'RNA polimerasi legge il DNA e produce l'mRNA complementare."},
      {"question": "Quale enzima produce l'mRNA durante la trascrizione?", "options": ["DNA polimerasi", "RNA polimerasi", "Ligasi", "Elicasi"], "correctAnswer": 1, "explanation": "L'RNA polimerasi legge il filamento stampo del DNA e sintetizza l'mRNA complementare in direzione 5' to 3'."},
      {"question": "Come si chiama il codone di inizio della traduzione?", "options": ["UAA", "UGA", "AUG", "UAG"], "correctAnswer": 2, "explanation": "AUG e il codone di inizio (start codon) che codifica per la metionina. UAA, UAG e UGA sono invece codoni di stop."},
      {"question": "Come si chiama il processo di rimozione degli introni dall'mRNA negli eucarioti?", "options": ["Trascrizione", "Traduzione", "Splicing", "Replicazione"], "correctAnswer": 2, "explanation": "Lo splicing rimuove gli introni (sequenze non codificanti) e unisce gli esoni (sequenze codificanti) nell'mRNA maturo, prima che esca dal nucleo."},
      {"question": "Dove avviene la traduzione dell'mRNA in proteina?", "options": ["Nel nucleo", "Nei mitocondri", "Nei ribosomi nel citoplasma", "Nell'apparato di Golgi"], "correctAnswer": 2, "explanation": "La traduzione avviene nei ribosomi, strutture presenti nel citoplasma o sul reticolo endoplasmatico rugoso."}
    ],
    trueFalse: [
      {"question": "La traduzione avviene nel nucleo della cellula.", "isTrue": false, "explanation": "La traduzione avviene nel CITOPLASMA, sui ribosomi. E la trascrizione che avviene nel nucleo."},
      {"question": "Il tRNA porta gli amminoacidi al ribosoma durante la traduzione.", "isTrue": true, "explanation": "Corretto: ogni tRNA ha un anticodone complementare al codone dell'mRNA e trasporta lo specifico amminoacido corrispondente."},
      {"question": "Gli esoni sono le sequenze non codificanti che vengono rimosse durante lo splicing.", "isTrue": false, "explanation": "Gli esoni sono le sequenze CODIFICANTI che vengono mantenute. Gli introni sono le sequenze non codificanti che vengono rimosse durante lo splicing."},
      {"question": "Il codone AUG sull'mRNA segnala l'inizio della traduzione.", "isTrue": true, "explanation": "AUG e il codone di inizio (start codon) che codifica per la metionina e segnala il punto in cui la traduzione deve iniziare."},
      {"question": "La sintesi proteica produce aminoacidi a partire dalle proteine esistenti.", "isTrue": false, "explanation": "E il contrario: la sintesi proteica produce PROTEINE (catene polipeptidiche) a partire dagli aminoacidi, seguendo le istruzioni dell'mRNA."}
    ]
  },
  'sci-15': {
    multipleChoice: [
      {"question": "Quale tipo di mutazione causa uno slittamento del quadro di lettura?", "options": ["Sostituzione di una base", "Inserzione o delezione di una base", "Traslocazione cromosomica", "Inversione di un segmento"], "correctAnswer": 1, "explanation": "Le inserzioni e le delezioni di una o piu basi causano uno slittamento del quadro di lettura (frameshift), alterando tutti i codoni a valle del punto di mutazione."},
      {"question": "Cosa causa la sindrome di Down?", "options": ["Delezione del cromosoma 21", "Trisomia del cromosoma 21", "Inversione del cromosoma 21", "Traslocazione del cromosoma 21"], "correctAnswer": 1, "explanation": "La sindrome di Down e causata dalla presenza di tre copie del cromosoma 21 (trisomia 21) invece di due, solitamente per non-disgiunzione durante la meiosi."},
      {"question": "Come si chiamano gli agenti esterni che causano mutazioni indotte?", "options": ["Fattori di trascrizione", "Agenti mutageni", "Anticorpi", "Catalizzatori"], "correctAnswer": 1, "explanation": "Gli agenti mutageni sono sostanze o radiazioni che aumentano la frequenza delle mutazioni, come raggi UV, raggi X, alcune sostanze chimiche e certi virus."},
      {"question": "Una mutazione silente:", "options": ["Causa la morte della cellula", "Non cambia l'amminoacido codificato", "Introduce un codone di stop prematuro", "Cambia un amminoacido in un altro"], "correctAnswer": 1, "explanation": "Una mutazione silente cambia un nucleotide ma non altera l'amminoacido codificato, grazie alla degenerazione del codice genetico (piu codoni codificano per lo stesso amminoacido)."},
      {"question": "Come si chiama la variazione nel numero di cromosomi?", "options": ["Traslocazione", "Inversione", "Aneuploidia", "Delezione"], "correctAnswer": 2, "explanation": "L'aneuploidia e una condizione in cui il numero di cromosomi differisce dal normale. La trisomia (un cromosoma in piu) e la monosomia (un cromosoma in meno) sono esempi di aneuploidia."}
    ],
    trueFalse: [
      {"question": "Le mutazioni spontanee si verificano per errori durante la replicazione del DNA.", "isTrue": true, "explanation": "Corretto: le mutazioni spontanee si verificano naturalmente, principalmente per errori nella replicazione del DNA non corretti dai meccanismi di riparazione."},
      {"question": "Tutte le mutazioni sono dannose per l'organismo.", "isTrue": false, "explanation": "Non tutte le mutazioni sono dannose: alcune sono neutrali (non cambiano la funzione), altre possono essere addirittura vantaggiose in certi ambienti, favorendo l'adattamento."},
      {"question": "Le mutazioni cromosomiche possono includere delezioni, duplicazioni, inversioni e traslocazioni.", "isTrue": true, "explanation": "Esatto: le mutazioni cromosomiche strutturali includono delezioni (perdita di segmento), duplicazioni, inversioni e traslocazioni (spostamento di segmento)."},
      {"question": "Una mutazione nonsenso introduce un cambiamento nella sequenza aminoacidica ma non interrompe la proteina.", "isTrue": false, "explanation": "Una mutazione nonsenso introduce un codone di STOP prematuro, interrompendo la sintesi proteica e producendo una proteina troncata, solitamente non funzionale."},
      {"question": "Le radiazioni ultraviolette (UV) possono causare mutazioni nel DNA.", "isTrue": true, "explanation": "Corretto: i raggi UV sono agenti mutageni che possono causare dimerizzazione delle basi timina nel DNA, portando a mutazioni se non riparate."}
    ]
  },
  'sci-16': {
    multipleChoice: [
      {"question": "Chi e il padre della genetica moderna?", "options": ["Charles Darwin", "Gregor Mendel", "Thomas Morgan", "James Watson"], "correctAnswer": 1, "explanation": "Gregor Mendel (1822-1884), monaco austriaco, condusse esperimenti sulle piante di pisello e formulo le leggi fondamentali dell'ereditarieta."},
      {"question": "Cosa afferma la prima legge di Mendel (legge della segregazione)?", "options": ["I geni si trasmettono in modo indipendente", "I due alleli di ogni gene si separano durante la formazione dei gameti", "Il carattere dominante e sempre presente in F1", "Gli alleli dominanti mascherano quelli recessivi"], "correctAnswer": 1, "explanation": "La legge della segregazione afferma che ogni individuo possiede due alleli per ogni gene e che durante la formazione dei gameti i due alleli si separano, ogni gamete ne riceve solo uno."},
      {"question": "In una croce Aa x Aa, quale proporzione fenotipica ci si aspetta in F2?", "options": ["1:1", "2:1", "3:1", "1:2:1"], "correctAnswer": 2, "explanation": "In F2 da Aa x Aa si ottiene 1 AA : 2 Aa : 1 aa per il genotipo, ma 3 dominante : 1 recessivo per il fenotipo, poiche sia AA che Aa mostrano il carattere dominante."},
      {"question": "Come si chiama il termine che indica la costituzione genetica di un individuo?", "options": ["Fenotipo", "Aplotipo", "Genotipo", "Omozigosi"], "correctAnswer": 2, "explanation": "Il genotipo e la costituzione genetica (es. AA, Aa, aa), mentre il fenotipo descrive le caratteristiche osservabili che risultano dall'espressione del genotipo."},
      {"question": "Cosa si intende per eterozigote?", "options": ["Individuo con due alleli identici", "Individuo con due alleli diversi per lo stesso gene", "Individuo con un solo allele", "Individuo con alleli su cromosomi diversi"], "correctAnswer": 1, "explanation": "Un individuo eterozigote (es. Aa) ha due alleli diversi per un dato gene. Un omozigote (AA o aa) ha invece due alleli identici."}
    ],
    trueFalse: [
      {"question": "Mendel studio l'ereditarieta usando esperimenti sulle piante di pisello.", "isTrue": true, "explanation": "Corretto: Mendel scelse le piante di pisello (Pisum sativum) per i suoi esperimenti perche crescono rapidamente, producono molti discendenti e hanno caratteri facilmente distinguibili."},
      {"question": "Il carattere recessivo si esprime nel fenotipo sia in omozigosi che in eterozigosi.", "isTrue": false, "explanation": "Il carattere recessivo si esprime nel fenotipo SOLO in omozigosi (aa). In eterozigosi (Aa) il carattere dominante maschera quello recessivo."},
      {"question": "La terza legge di Mendel afferma che i geni per caratteri diversi si trasmettono in modo indipendente.", "isTrue": true, "explanation": "Corretto: la legge dell'assortimento indipendente vale per geni su cromosomi diversi o lontani sullo stesso cromosoma, e produce tutte le combinazioni possibili dei caratteri."},
      {"question": "Il quadrato di Punnett permette di prevedere le proporzioni genotipiche e fenotipiche attese.", "isTrue": true, "explanation": "Esatto: il quadrato di Punnett e uno strumento grafico che mostra tutte le possibili combinazioni di alleli tra i gameti dei due genitori."},
      {"question": "Nella genetica mendeliana, il carattere dominante elimina permanentemente quello recessivo dalla popolazione.", "isTrue": false, "explanation": "Il carattere recessivo non viene eliminato: rimane 'nascosto' negli individui eterozigoti (portatori) e puo ricomparire nelle generazioni successive quando due portatori si incrociano."}
    ]
  },
  'sci-17': {
    multipleChoice: [
      {"question": "In cosa consiste la dominanza incompleta?", "options": ["Il carattere dominante si manifesta sempre completamente", "L'eterozigote mostra un fenotipo intermedio tra i due omozigoti", "Entrambi i caratteri si esprimono pienamente nell'eterozigote", "Il carattere recessivo maschera quello dominante"], "correctAnswer": 1, "explanation": "Nella dominanza incompleta l'eterozigote mostra un fenotipo INTERMEDIO tra i due omozigoti. Es. bocca di leone: rosso (RR) x bianco (rr) = rosa (Rr)."},
      {"question": "Quale e un esempio di carattere poligenico nell'uomo?", "options": ["Gruppo sanguigno ABO", "Colore degli occhi solo", "Altezza umana", "Malattia genetica da singolo gene"], "correctAnswer": 2, "explanation": "L'altezza umana e un carattere poligenico, determinato dall'interazione di molti geni. Mostra una distribuzione continua nella popolazione con molti valori intermedi."},
      {"question": "Cosa si intende per eredita legata al sesso?", "options": ["Caratteri presenti solo nei maschi", "Geni localizzati sui cromosomi sessuali (X o Y)", "Caratteri trasmessi solo dalla madre", "Malattie presenti solo nelle femmine"], "correctAnswer": 1, "explanation": "L'eredita legata al sesso riguarda i geni localizzati sui cromosomi sessuali, principalmente il cromosoma X. Es. emofilia e daltonismo sono malattie recessive legate all'X."},
      {"question": "Perche le malattie recessive legate all'X si manifestano piu frequentemente nei maschi?", "options": ["I maschi hanno due cromosomi X", "I maschi hanno un solo cromosoma X e non possono avere l'allele dominante che maschera il recessivo", "Le femmine sono immuni alle malattie genetiche", "I maschi producono piu gameti"], "correctAnswer": 1, "explanation": "I maschi (XY) hanno un solo cromosoma X: se portano l'allele recessivo legato all'X, la malattia si manifesta. Le femmine (XX) hanno due copie e possono essere portatrici sane."},
      {"question": "Come si chiama il fenomeno in cui un gene influenza o maschera l'espressione di un altro gene?", "options": ["Codominanza", "Pleiotropia", "Epistasi", "Poligenismo"], "correctAnswer": 2, "explanation": "L'epistasi si verifica quando un gene (epistatico) influenza o maschera l'espressione di un altro gene non allelico. E un esempio di interazione genica non mendeliana."}
    ],
    trueFalse: [
      {"question": "Nella codominanza, l'eterozigote mostra un fenotipo intermedio tra i due omozigoti.", "isTrue": false, "explanation": "Nella codominanza entrambi i caratteri si esprimono PIENAMENTE nell'eterozigote (es. gruppo sanguigno AB). E nella dominanza incompleta che si ha un fenotipo intermedio."},
      {"question": "Il gruppo sanguigno AB e un esempio di codominanza.", "isTrue": true, "explanation": "Corretto: nel gruppo sanguigno AB, entrambi gli alleli IA e IB si esprimono completamente, producendo sia antigeni A che B sulla superficie dei globuli rossi."},
      {"question": "L'eredita citoplasmatica si trasmette quasi esclusivamente per via materna.", "isTrue": true, "explanation": "Corretto: i geni dei mitocondri e dei cloroplasti si trasmettono quasi solo per via materna, perche i mitocondri dello spermatozoo vengono eliminati dopo la fecondazione."},
      {"question": "L'imprinting genomico significa che certi geni si esprimono in modo identico sia dal padre che dalla madre.", "isTrue": false, "explanation": "L'imprinting genomico e il CONTRARIO: certi geni vengono espressi o silenziati a seconda che provengano dal padre o dalla madre, mostrando espressione differenziale per origine parentale."},
      {"question": "I caratteri poligenici mostrano tipicamente una distribuzione discontinua nella popolazione.", "isTrue": false, "explanation": "I caratteri poligenici mostrano una distribuzione CONTINUA nella popolazione (come una curva a campana), con molti valori intermedi e pochi agli estremi."}
    ]
  },
  'sci-18': {
    multipleChoice: [
      {"question": "Chi formulo la teoria dell'evoluzione per selezione naturale?", "options": ["Gregor Mendel", "Jean-Baptiste Lamarck", "Charles Darwin", "Alfred Wallace"], "correctAnswer": 2, "explanation": "Charles Darwin pubblico la teoria dell'evoluzione per selezione naturale nel 1859 nell'opera L'origine delle specie, basandola su anni di osservazioni durante il viaggio sul Beagle."},
      {"question": "Quale opera scrisse Darwin per presentare la teoria dell'evoluzione?", "options": ["Il Genoma", "L'origine delle specie", "Principia Mathematica", "La natura dei viventi"], "correctAnswer": 1, "explanation": "Darwin pubblico 'L'origine delle specie' nel 1859, dove descrisse la teoria dell'evoluzione per selezione naturale basata su variabilita, ereditarieta e selezione."},
      {"question": "Cosa osservo Darwin nelle isole Galapagos che lo aiuto a formulare la sua teoria?", "options": ["La diversita dei dinosauri", "La diversita dei fringuelli con becchi diversi adattati alle risorse locali", "La formazione delle isole vulcaniche", "Il comportamento delle tartarughe giganti"], "correctAnswer": 1, "explanation": "Darwin osservo che i fringuelli delle diverse isole Galapagos avevano becchi diversi, adattati alle risorse alimentari di ciascuna isola, suggerendo discendenza da un antenato comune con divergenza adattativa."},
      {"question": "Cosa sosteneva Lamarck sulla trasmissione dei caratteri?", "options": ["I caratteri si trasmettono in base alla selezione naturale", "I caratteri acquisiti durante la vita si trasmettono ai discendenti", "Solo i caratteri genetici si trasmettono", "L'evoluzione non esiste"], "correctAnswer": 1, "explanation": "Lamarck sosteneva che i caratteri acquisiti durante la vita (es. muscoli sviluppati) si trasmettono ai discendenti. Questo meccanismo e oggi dimostrato errato."},
      {"question": "Cosa e la teoria sintetica dell'evoluzione?", "options": ["La sola teoria di Darwin", "L'unificazione della teoria darwiniana con la genetica mendeliana e molecolare", "La teoria di Lamarck aggiornata", "Una teoria che nega la selezione naturale"], "correctAnswer": 1, "explanation": "La teoria sintetica (o neodarwinismo) integra la selezione naturale di Darwin con la genetica di Mendel e la biologia molecolare, spiegando il meccanismo delle variazioni ereditabili."}
    ],
    trueFalse: [
      {"question": "Darwin viaggio sulle isole Galapagos a bordo della nave Beagle.", "isTrue": true, "explanation": "Corretto: Darwin trascorse 5 anni (1831-1836) a bordo del Beagle come naturalista. Le osservazioni nelle Galapagos furono determinanti per lo sviluppo della sua teoria."},
      {"question": "La teoria di Darwin spiegava il meccanismo della variazione e dell'ereditarieta grazie alla genetica di Mendel.", "isTrue": false, "explanation": "Darwin NON conosceva la genetica di Mendel (i lavori di Mendel erano stati pubblicati ma non erano noti a Darwin). La teoria sintetica fu sviluppata nel XX secolo integrando le due teorie."},
      {"question": "Il fissismo sostiene che le specie cambiano continuamente nel tempo.", "isTrue": false, "explanation": "Il fissismo sostiene il CONTRARIO: le specie sono immutabili e non cambiano. Darwin si oppose a questa visione dimostrando che le specie evolvono nel tempo."},
      {"question": "Secondo Darwin, gli individui con caratteristiche piu adatte all'ambiente hanno maggiori probabilita di sopravvivere e riprodursi.", "isTrue": true, "explanation": "Esatto: questo e il principio fondamentale della selezione naturale. Gli individui piu adatti lasciano piu discendenti, trasmettendo le caratteristiche vantaggiose alla generazione successiva."},
      {"question": "Il meccanismo di Lamarck (trasmissione dei caratteri acquisiti) e oggi considerato scientificamente valido.", "isTrue": false, "explanation": "Il meccanismo di Lamarck (uso/non uso e trasmissione dei caratteri acquisiti) e oggi dimostrato errato. L'evoluzione avviene per variazione genetica casuale e selezione naturale."}
    ]
  },
  'sci-19': {
    multipleChoice: [
      {"question": "Quale tipo di selezione naturale sposta la media della popolazione verso un valore estremo?", "options": ["Selezione stabilizzante", "Selezione direzionale", "Selezione divergente", "Selezione sessuale"], "correctAnswer": 1, "explanation": "La selezione direzionale favorisce gli individui con valori estremi di un carattere in una direzione, spostando la media della popolazione. Es. resistenza agli antibiotici nei batteri."},
      {"question": "Cos'e un adattamento biologico?", "options": ["Un cambiamento volontario dell'organismo", "Un carattere che aumenta la sopravvivenza o il successo riproduttivo nell'ambiente", "Una mutazione sempre vantaggiosa", "Un comportamento appreso"], "correctAnswer": 1, "explanation": "Un adattamento e un carattere (morfologico, fisiologico o comportamentale) che aumenta la sopravvivenza o il successo riproduttivo di un organismo nel suo ambiente specifico."},
      {"question": "Quale tipo di selezione favorisce i valori intermedi di un carattere, riducendo la variabilita?", "options": ["Selezione direzionale", "Selezione stabilizzante", "Selezione divergente", "Selezione sessuale"], "correctAnswer": 1, "explanation": "La selezione stabilizzante favorisce i valori intermedi di un carattere. Es. i neonati con peso intermedio alla nascita hanno maggiori probabilita di sopravvivenza."},
      {"question": "Quali sono le tre condizioni necessarie perche la selezione naturale operi?", "options": ["Temperatura, umidita e luce", "Variabilita, ereditarieta e differenze nel successo riproduttivo", "Cibo, acqua e riparo", "Mutazioni, migrazioni e deriva genetica"], "correctAnswer": 1, "explanation": "La selezione naturale richiede: variabilita tra gli individui, che le variazioni siano ereditabili, e che diversi individui abbiano diverso successo riproduttivo in base alle loro caratteristiche."},
      {"question": "Cos'e la speciazione?", "options": ["La scomparsa di una specie", "La formazione di nuove specie da popolazioni preesistenti", "Il cambiamento del colore di una specie", "La migrazione di una popolazione", ], "correctAnswer": 1, "explanation": "La speciazione e il processo con cui si formano nuove specie. La speciazione allopatrica avviene per isolamento geografico, la speciazione simpatrica in popolazioni che condividono lo stesso territorio."}
    ],
    trueFalse: [
      {"question": "Gli individui piu adatti in senso darwiniano sono necessariamente i piu forti fisicamente.", "isTrue": false, "explanation": "Non e cosi: gli individui piu adatti sono quelli che meglio si adattano alle condizioni ambientali SPECIFICHE del momento, il che non significa necessariamente essere i piu forti."},
      {"question": "La resistenza agli antibiotici nei batteri e un esempio di selezione direzionale.", "isTrue": true, "explanation": "Corretto: quando i batteri sono esposti agli antibiotici, quelli con mutazioni che li rendono resistenti sopravvivono e si riproducono, spostando la popolazione verso la resistenza."},
      {"question": "Gli adattamenti possono essere solo morfologici (di forma).", "isTrue": false, "explanation": "Gli adattamenti possono essere morfologici (forma del becco), fisiologici (produzione di enzimi specifici, resistenza al freddo) o comportamentali (strategie di caccia, corteggiamento)."},
      {"question": "La selezione naturale agisce sulla variabilita genetica presente nelle popolazioni.", "isTrue": true, "explanation": "Corretto: la selezione naturale seleziona tra le varianti gia presenti nella popolazione; non crea nuove variazioni (quello e compito delle mutazioni e della ricombinazione genetica)."},
      {"question": "La speciazione simpatrica avviene quando le popolazioni si separano geograficamente.", "isTrue": false, "explanation": "La speciazione ALLOPATRICA avviene per separazione geografica. La speciazione SIMPATRICA avviene invece tra popolazioni che condividono lo stesso territorio, per altri meccanismi isolanti."}
    ]
  },
  'sci-20': {
    multipleChoice: [
      {"question": "Chi introdusse la nomenclatura binomiale per classificare gli organismi?", "options": ["Charles Darwin", "Gregor Mendel", "Carlo Linneo", "Aristotele"], "correctAnswer": 2, "explanation": "Carlo Linneo (1707-1778) naturalista svedese, introdusse la nomenclatura binomiale: ogni organismo ha un nome composto dal genere e dall'epiteto specifico, come Homo sapiens."},
      {"question": "Qual e l'unita di base della classificazione biologica?", "options": ["Genere", "Famiglia", "Specie", "Ordine"], "correctAnswer": 2, "explanation": "La specie e l'unita di base della classificazione: e definita come un gruppo di individui che possono incrociarsi tra loro producendo prole fertile."},
      {"question": "Quanti domini prevede la classificazione moderna degli esseri viventi?", "options": ["2 (animali e piante)", "3 (Bacteria, Archaea, Eukarya)", "5 (i cinque regni)", "6 (inclusi virus)"], "correctAnswer": 1, "explanation": "La classificazione moderna prevede 3 domini: Bacteria (batteri procarioti), Archaea (archea procarioti) ed Eukarya (organismi eucarioti, che comprende Protisti, Fungi, Plantae e Animalia)."},
      {"question": "Cosa studia la filogenesi?", "options": ["La struttura dei geni", "Le relazioni di parentela evolutiva tra le specie", "La distribuzione geografica degli organismi", "La morfologia degli organismi"], "correctAnswer": 1, "explanation": "La filogenesi studia le relazioni di parentela evolutiva tra le specie, costruendo alberi filogenetici che mostrano come le specie sono imparentate e come sono discese da antenati comuni."},
      {"question": "A quale dominio appartengono gli esseri umani?", "options": ["Bacteria", "Archaea", "Eukarya", "Protista"], "correctAnswer": 2, "explanation": "Gli esseri umani appartengono al dominio Eukarya (cellule con nucleo vero), regno Animalia, phylum Chordata, classe Mammalia, ordine Primati, famiglia Hominidae, genere Homo, specie sapiens."}
    ],
    trueFalse: [
      {"question": "Il nome scientifico Homo sapiens indica che il genere e 'sapiens' e la specie e 'Homo'.", "isTrue": false, "explanation": "E il contrario: nella nomenclatura binomiale il PRIMO termine e il GENERE (Homo) e il secondo e l'EPITETO SPECIFICO (sapiens). Il genere ha la prima lettera maiuscola."},
      {"question": "I batteri appartengono al dominio Bacteria ed sono organismi procarioti.", "isTrue": true, "explanation": "Corretto: i batteri sono procarioti (privi di nucleo delimitato da membrana) e appartengono al dominio Bacteria, separato dagli Archaea (altri procarioti) e dagli Eukarya (eucarioti)."},
      {"question": "La tassonomia moderna utilizza anche l'analisi del DNA per stabilire le relazioni evolutive.", "isTrue": true, "explanation": "Esatto: la tassonomia molecolare analizza le sequenze di DNA e RNA per determinare le relazioni evolutive tra gli organismi, spesso rivedendo le classificazioni basate solo sulla morfologia."},
      {"question": "I funghi appartengono al regno Plantae perche, come le piante, hanno pareti cellulari.", "isTrue": false, "explanation": "I funghi appartengono al regno FUNGI, separato dalle Plantae. Pur avendo pareti cellulari (di chitina, non cellulosa), i funghi hanno caratteristiche uniche: sono eterotrofi per assorbimento."},
      {"question": "La specie e l'unita di base della classificazione biologica ed e definita come un gruppo di individui che possono produrre prole fertile.", "isTrue": true, "explanation": "Corretto: la definizione biologica di specie (Mayr) e un gruppo di popolazioni naturali in grado di incrociarsi e produrre prole fertile, isolato riproduttivamente da altri gruppi."}
    ]
  }
};

let modified = 0;
for (const topic of data.topics) {
  if (quizData[topic.id]) {
    topic.quiz = quizData[topic.id];
    modified++;
    console.log('Patched: ' + topic.id + ' - ' + topic.title);
  }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
console.log('Done! Modified ' + modified + ' topics.');
