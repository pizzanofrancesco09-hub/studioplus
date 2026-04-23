/**
 * Static assistant responses for each subject / topic.
 * This file has ZERO imports from any data-fetching code (no useQueries, no contentLoader).
 * Keeping response data here ensures that modifying responses never triggers
 * re-evaluation of the subject/topic loading pipeline.
 */

export interface TopicResponses {
  /** "Non ho capito" — shorter, simpler explanation */
  explain: string;
  /** "Approfondisci" — additional important details */
  deepen: string;
  /** "Consigli di studio" — specific study tips for this topic */
  studyTips: string;
}

/** Generic fallback responses used when no topic-specific response exists */
export const GENERIC_RESPONSES: TopicResponses = {
  explain:
    "Nessun problema! Prova a rileggere il riassunto con calma, magari ad alta voce. Puoi anche provare a scrivere i concetti principali su un foglio con parole tue — questo aiuta molto a fissare le idee. Se hai ancora dubbi, segna le parti che non capisci e chiedi al tuo professore durante la prossima lezione.",
  deepen:
    "Ottimo spirito di curiosità! Per approfondire questo argomento puoi consultare il tuo libro di testo, cercare video esplicativi su YouTube oppure leggere la voce corrispondente su Wikipedia o un'enciclopedia. Anche le risorse della tua biblioteca scolastica possono essere molto utili.",
  studyTips:
    "Ecco alcuni consigli per studiare meglio: ripassa l'argomento a distanza di qualche giorno (ripetizione spaziata), fai pause regolari ogni 25-30 minuti, studia in un posto tranquillo senza distrazioni, e usa schemi o mappe concettuali per visualizzare i concetti chiave. La costanza è più importante della quantità!",
};

/**
 * Topic-specific "Non ho capito" responses for Italiano.
 * Keys are topic IDs (it-01 … it-30).
 */
export const ITALIANO_RESPONSES: Record<string, TopicResponses> = {
  "it-01": {
    explain:
      "Le parole della lingua italiana si dividono in categorie chiamate 'parti del discorso'. Le principali sono: il nome (che indica una persona, cosa o animale), il verbo (che indica un'azione o uno stato), l'aggettivo (che descrive il nome), l'avverbio (che modifica il verbo), la preposizione (che collega le parole) e la congiunzione (che unisce frasi). Ogni parola in una frase appartiene a una di queste categorie.",
    deepen:
      "Le parti del discorso si dividono in variabili (cambiano forma: nome, verbo, aggettivo, pronome, articolo) e invariabili (non cambiano forma: avverbio, preposizione, congiunzione, interiezione). Ogni categoria ha sottocategorie importanti: i nomi possono essere comuni o propri, concreti o astratti; i verbi si classificano per transitività (transitivi/intransitivi) e diatesi (attiva/passiva/riflessiva). Conoscere queste distinzioni è fondamentale per l'analisi grammaticale.",
    studyTips:
      "Crea una tabella con due colonne: parti del discorso variabili e invariabili, con esempi per ciascuna. Per memorizzare meglio, prendi una frase qualsiasi e prova a etichettare ogni parola con la sua categoria. Esercitati quotidianamente con piccole frasi prima di affrontare testi più complessi.",
  },
  "it-02": {
    explain:
      "Il verbo è la parte più importante della frase — indica un'azione o uno stato. I modi del verbo sono: indicativo (fatti certi), congiuntivo (dubbi, speranze), condizionale (ipotesi), imperativo (ordini). Ogni modo ha diversi tempi: presente, passato e futuro. Ad esempio 'mangio' è indicativo presente, 'mangerei' è condizionale presente.",
    deepen:
      "I verbi italiani si coniugano in tre coniugazioni (-are, -ere, -ire) e ognuna ha le sue desinenze specifiche. Oltre ai modi finiti (indicativo, congiuntivo, condizionale, imperativo), esistono i modi indefiniti: infinito, participio e gerundio. I verbi ausiliari 'essere' e 'avere' sono fondamentali perché si usano per formare i tempi composti (passato prossimo, trapassato, ecc.) e la forma passiva.",
    studyTips:
      "Studia le coniugazioni una alla volta, partendo dai verbi regolari prima di affrontare quelli irregolari. Scrivi le coniugazioni a mano più volte — aiuta la memorizzazione muscolare. Per i tempi composti, ricorda la regola: i verbi di moto e di stato usano 'essere', quasi tutti gli altri usano 'avere'.",
  },
  "it-03": {
    explain:
      "La frase semplice è una frase con un solo verbo. È formata da soggetto (chi fa l'azione) e predicato (il verbo che indica l'azione). Ad esempio: 'Marco mangia una mela' — Marco è il soggetto, mangia è il predicato. Attorno al verbo ci possono essere complementi che aggiungono informazioni: dove, quando, con chi, ecc.",
    deepen:
      "Il predicato può essere verbale (formato dal solo verbo: 'Marco corre') o nominale (formato dal verbo 'essere' + un nome o aggettivo: 'Marco è bravo'). I complementi si dividono in diretti (complemento oggetto, senza preposizione: 'mangia una mela') e indiretti (con preposizione: 'parla con Luigi'). Esistono oltre 20 tipi di complemento, tra cui luogo, tempo, modo, causa, fine, compagnia.",
    studyTips:
      "Per trovare il soggetto, chiediti 'chi fa l'azione?'. Per trovare il complemento oggetto, chiediti 'cosa?' o 'chi?' dopo il verbo. Fai l'analisi logica di almeno una frase al giorno, aumentando gradualmente la complessità. Usa schemi ad albero per visualizzare le relazioni tra le parti della frase.",
  },
  "it-04": {
    explain:
      "Il periodo è una frase composta da più proposizioni legate insieme. La proposizione principale è quella più importante e sta da sola. Le proposizioni secondarie dipendono dalla principale e la completano. Sono unite da congiunzioni come 'che', 'perché', 'quando', 'se'. Esempio: 'Vado a casa [principale] perché sono stanco [secondaria causale]'.",
    deepen:
      "Le proposizioni secondarie si dividono in esplicite (con verbo coniugato: 'perché sono stanco') e implicite (con infinito, participio o gerundio: 'uscendo di casa, vidi Mario'). I tipi principali di secondarie sono: causale (perché), temporale (quando, mentre), finale (affinché, per), consecutiva (così... che), concessiva (sebbene, benché), condizionale (se), relativa (che, il quale). Il periodo ipotetico (se... allora) merita attenzione speciale.",
    studyTips:
      "Per l'analisi del periodo, inizia sempre individuando il numero di verbi: ogni verbo corrisponde a una proposizione. Poi cerca le congiunzioni per capire il tipo di relazione. Disegna uno schema ad albero con la principale al centro e le secondarie come rami. Studia i connettivi logici (quindi, però, tuttavia) perché compaiono spesso nelle verifiche.",
  },
  "it-05": {
    explain:
      "L'ortografia riguarda il modo corretto di scrivere le parole: maiuscole, accenti, apostrofi e doppie. La punteggiatura serve a dividere le frasi e dare il ritmo giusto al testo. Il punto fermo chiude una frase, la virgola separa parti della frase, i due punti introducono un elenco o una spiegazione, il punto interrogativo conclude una domanda.",
    deepen:
      "L'accento grafico è obbligatorio sulle parole tronche (città, però, sarà) e su alcuni monosillabi per distinguere parole omografe (è/e, sé/se, né/ne, lì/li, là/la). L'apostrofo si usa nell'elisione (dell'amico) e nel troncamento (po' di zucchero). Le doppie consonanti cambiano il significato delle parole: 'pala/palla', 'caro/carro'. La virgola non va mai tra soggetto e verbo né tra verbo e complemento oggetto.",
    studyTips:
      "Tieni un quaderno degli errori: ogni volta che sbagli una parola, scrivila tre volte corretta. Per l'uso dell'apostrofo, ricorda 'lo, la, gli, le, uno, una' si apostrofano davanti a vocale; 'il, i' non si apostrofano mai. Leggi ad alta voce con la punteggiatura rispettata: ti aiuta a interiorizzare le pause naturali della lingua.",
  },
  "it-06": {
    explain:
      "Il testo narrativo racconta una storia con personaggi, luoghi e avvenimenti. È composto da: una situazione iniziale, uno sviluppo (con un problema o un evento), e una conclusione. Chi racconta la storia si chiama narratore — può essere interno (personaggio della storia) o esterno (fuori dalla storia). I personaggi possono essere protagonisti o secondari.",
    deepen:
      "La struttura narrativa classica segue lo schema di Propp o il modello attanziale: situazione iniziale → rottura dell'equilibrio → peripezie → scioglimento → situazione finale. Il narratore può essere onnisciente (sa tutto), limitato (sa solo ciò che vede un personaggio) o inaffidabile (mente o sbaglia). Il tempo della storia (quando accadono i fatti) e il tempo del racconto (come vengono narrati: in ordine, con flashback o anticipazioni) sono due concetti distinti fondamentali.",
    studyTips:
      "Quando leggi un testo narrativo, chiediti sempre: chi è il narratore? Da che punto di vista racconta? Qual è la sequenza degli eventi? Fai uno schema della struttura narrativa prima di analizzare i dettagli. Per le verifiche di analisi del testo, ricorda di commentare sempre voce narrante, tempo, luogo e tecniche stilistiche.",
  },
  "it-07": {
    explain:
      "Il testo descrittivo presenta in modo dettagliato una persona, un luogo o un oggetto. Usa molti aggettivi e paragoni per far immaginare al lettore quello che viene descritto. Può essere oggettivo (descrive solo i fatti) o soggettivo (include le emozioni e le impressioni di chi scrive). L'ordine della descrizione può essere dall'alto al basso, da vicino a lontano, ecc.",
    deepen:
      "Nella descrizione efficace si usano tutti e cinque i sensi: vista, udito, olfatto, tatto e gusto. Le tecniche principali sono la zoom (dal generale al particolare o viceversa), il percorso visivo (seguire uno sguardo che si muove nello spazio) e la focalizzazione emotiva (partire dai sentimenti evocati). I testi descrittivi letterari usano spesso la sinestesia (mescolare sensi diversi: 'un odore di luce') e la personificazione per creare atmosfera.",
    studyTips:
      "Esercitati descrivendo un luogo familiare usando almeno tre sensi diversi. Studia la differenza tra descrizione oggettiva e soggettiva: la prima usa termini tecnici e misurabili, la seconda include aggettivi valutativi ('bellissimo', 'inquietante'). Per le verifiche scritte, pianifica prima l'ordine della descrizione: non saltare da un punto all'altro in modo disorganizzato.",
  },
  "it-08": {
    explain:
      "Il testo argomentativo sostiene una tesi (un'opinione) usando argomenti e prove. Prima si presenta la tesi, poi si portano le prove a favore (argomenti), si considerano le opinioni contrarie e infine si conclude ribadendo la tesi. È usato nei saggi, negli editoriali e nei dibattiti. L'obiettivo è convincere il lettore della propria posizione.",
    deepen:
      "Gli argomenti in un testo argomentativo si distinguono in argomenti di autorità (citare esperti), argomenti fattuali (dati, statistiche), argomenti logici (ragionamenti causa-effetto) e argomenti emotivi (fare appello ai sentimenti del lettore). La confutazione — affrontare e smontare le obiezioni contrarie — è essenziale per un testo argomentativo efficace. I connettivi argomentativi (quindi, di conseguenza, tuttavia, eppure, nonostante) strutturano il ragionamento.",
    studyTips:
      "Prima di scrivere un testo argomentativo, elenca tutti gli argomenti pro e contro la tua tesi. Scegli i tre argomenti più forti a favore e prepara una risposta per l'obiezione più ovvia. Usa connettivi logici per collegare le idee: 'in primo luogo... in secondo luogo... infine'. Leggi editoriali di giornale per vedere come i professionisti strutturano un'argomentazione.",
  },
  "it-09": {
    explain:
      "Il testo espositivo informa su un argomento in modo chiaro e neutro, senza esprimere opinioni. È organizzato con un'introduzione, uno sviluppo e una conclusione. Usa un linguaggio preciso e tecnico adatto all'argomento. Si trova nei libri di testo, nelle enciclopedie e negli articoli scientifici. L'obiettivo è spiegare e far capire, non convincere.",
    deepen:
      "Il testo espositivo usa diverse tecniche di chiarezza: definizioni ('X è...'), esempi ('per esempio...'), classificazioni ('si distinguono tre tipi...'), confronti ('a differenza di... invece...') e riformulazioni ('in altre parole...'). Il registro è formale e impersonale: si preferiscono costruzioni passive o con 'si' impersonale ('si osserva che...') per evitare la prima persona. La coesione testuale (uso di pronomi e connettivi) e la coerenza (logica interna) sono criteri fondamentali di valutazione.",
    studyTips:
      "Per scrivere un buon testo espositivo, inizia raccogliendo le informazioni essenziali e organizzale per argomenti. Usa titoli e sottotitoli per strutturare le sezioni. Controlla sempre che non ci siano opinioni personali nel testo — se le trovi, riformulale in modo neutro. Studia la differenza con il testo argomentativo: espositivo = spiega, argomentativo = convince.",
  },
  "it-10": {
    explain:
      "Le figure retoriche sono modi particolari di usare il linguaggio per renderlo più espressivo e bello. Le principali sono: la similitudine (paragona due cose usando 'come': 'forte come un leone'), la metafora (paragona senza 'come': 'sei un leone'), la personificazione (dà qualità umane a oggetti: 'il vento piange'), l'anafora (ripete una parola all'inizio di più frasi).",
    deepen:
      "Oltre alle figure principali, è importante conoscere: l'iperbole (esagerazione: 'ti ho aspettato un'eternità'), l'ossimoro (accostamento di opposti: 'silenzio assordante'), la sinestesia (mescolare sensi diversi: 'voce calda'), il chiasmo (struttura incrociata: A-B / B-A), l'antitesi (contrasto diretto: 'veni, vidi, vici') e la litote (affermare attraverso la negazione del contrario: 'non è stupido' = è intelligente). Queste figure si trovano sia nella poesia che nella prosa letteraria.",
    studyTips:
      "Crea una scheda per ogni figura retorica con: nome, definizione, schema e almeno due esempi letterari. Per riconoscerle durante l'analisi del testo, cerca innanzitutto le comparazioni, le ripetizioni e i significati anomali o inaspettati. Non confondere similitudine e metafora: la presenza di 'come' o 'simile a' indica la similitudine, l'assenza indica la metafora.",
  },
  "it-11": {
    explain:
      "La poesia è un testo scritto in versi, con un ritmo preciso. Il verso è ogni riga della poesia. La strofa è un gruppo di versi. La rima è la ripetizione dello stesso suono alla fine dei versi. La metrica studia come sono costruiti i versi — il numero di sillabe determina il tipo di verso (endecasillabo = 11 sillabe, settenario = 7 sillabe). Le poesie usano molte figure retoriche per creare emozioni.",
    deepen:
      "La metrica italiana classica si basa sul conteggio delle sillabe (compreso il fenomeno della sinalefe: fusione di vocali tra parole) e sull'accento tonico dell'ultima parola del verso. I versi più comuni sono: il settenario (7), l'ottonario (8), il novenario (9), il decasillabo (10) e l'endecasillabo (11). Le rime si classificano in baciata (AABB), alternata (ABAB), incrociata (ABBA) e il sonetto (due quartine + due terzine) è la forma poetica italiana per eccellenza.",
    studyTips:
      "Per contare le sillabe di un verso, scandiscilo ad alta voce battendo il ritmo. Ricorda che due vocali a contatto tra parole diverse si contano come una sola sillaba (sinalefe). Studia le forme metriche più usate (sonetto, canzone, terzina dantesca) come strutture fisse: questo ti permette di riconoscerle rapidamente. Memorizza qualche verso famoso come esempio di endecasillabo.",
  },
  "it-12": {
    explain:
      "Dante Alighieri visse tra il 1265 e il 1321 ed è il più grande poeta italiano. La Divina Commedia è il suo capolavoro: un lungo poema in cui Dante immagina di fare un viaggio nell'aldilà. Il viaggio si divide in tre parti: Inferno (i dannati), Purgatorio (le anime che si purificano) e Paradiso (i beati). Il poeta Virgilio guida Dante nell'Inferno e nel Purgatorio; Beatrice nel Paradiso.",
    deepen:
      "La Divina Commedia è scritta in terzine incatenate (ABA BCB CDC...) in volgare fiorentino — una scelta rivoluzionaria per l'epoca, quando il latino era la lingua della cultura. L'opera è anche un'allegoria morale e teologica: il viaggio rappresenta il percorso dell'anima verso Dio, Virgilio simboleggia la ragione umana e Beatrice la fede e la grazia divina. La struttura numerologica è precisa: 3 cantiche × 33 canti + 1 prologo = 100 canti totali.",
    studyTips:
      "Studia la struttura della Commedia con uno schema visivo: disegna i tre regni (Inferno a imbuto, Purgatorio a montagna, Paradiso a sfere concentriche). Per i canti più importanti (Inferno V — Paolo e Francesca; Inferno XXVI — Ulisse; Purgatorio VI — Sordello; Paradiso XVII — profezia dell'esilio), impara i temi principali e due o tre citazioni. Non memorizzare senza capire: leggi la parafrasi accanto al testo.",
  },
  "it-13": {
    explain:
      "Francesco Petrarca visse tra il 1304 e il 1374. È famoso soprattutto per il Canzoniere, una raccolta di 366 poesie dedicate al suo amore impossibile per Laura. Le poesie descrivono i sentimenti contrastanti del poeta: gioia e dolore, speranza e disperazione. Petrarca è considerato il padre della lirica moderna e il suo stile ha influenzato tutta la poesia europea.",
    deepen:
      "Il Canzoniere (titolo originale Rerum Vulgarium Fragmenta) si divide in due parti: 'in vita di Laura' e 'in morte di Laura'. La figura di Laura è ambivalente: è una donna reale ma anche un simbolo — il suo nome evoca 'lauro' (alloro, simbolo di gloria poetica) e 'l'aura' (il vento, l'inafferrabile). Petrarca introduce nella lirica il conflitto interiore come tema centrale: la dilacerazione tra amore terreno e aspirazione spirituale è detta 'dissidio petrarchesco'. Il suo stile raffinato (petrarchismo) divenne il modello per secoli di poesia europea.",
    studyTips:
      "Studia almeno tre sonetti del Canzoniere (Voi ch'ascoltate, Solo et pensoso, Chiare, fresche et dolci acque) analizzando forma metrica, figure retoriche e tema. Impara a riconoscere gli ossimori e le antitesi petrarchesche — sono la sua firma stilistica. Ricorda la distinzione vita/morte di Laura come struttura dell'opera: è un dettaglio che compare spesso nelle interrogazioni.",
  },
  "it-14": {
    explain:
      "Giovanni Boccaccio visse tra il 1313 e il 1375. Il Decameron è la sua opera più famosa: una raccolta di 100 novelle raccontate da 10 giovani che si rifugiano in campagna per sfuggire alla peste del 1348. I temi principali sono l'amore, l'ingegno e la fortuna. Le novelle sono spesso divertenti e ironiche, e descrivono la società medievale in modo vivace e realistico.",
    deepen:
      "Il Decameron ha una struttura a cornice (novelle dentro una storia che fa da contenitore) ed è considerato la 'Commedia umana' in prosa, in contrasto con la Commedia divina di Dante. Le tre forze che muovono il mondo nel Decameron sono Amore (sentimento), Fortuna (caso) e Ingegno (intelligenza umana che vince gli ostacoli). Boccaccio riabilita il piacere e la sessualità, critica il clero corrotto e celebra il mercante borghese — valori del tutto nuovi rispetto al Medioevo religioso.",
    studyTips:
      "Studia almeno quattro novelle rappresentative: Andreuccio da Perugia (ingegno e fortuna), Ser Ciappelletto (ironia religiosa), Nastagio degli Onesti (amore cortese), Federigo degli Alberighi (generosità). Per ogni novella, identifica quale delle tre forze è protagonista. La struttura della cornice (brigata, 10 giorni, 10 novelle al giorno) è quasi sempre domandata nelle verifiche.",
  },
  "it-15": {
    explain:
      "Il Rinascimento è un periodo culturale tra il 1400 e il 1600 in cui si riscopre la cultura greco-romana. In letteratura si valorizza l'uomo e la sua capacità di capire il mondo. Gli autori principali sono: Ariosto (con l'Orlando Furioso, poema epico-cavalleresco), Machiavelli (con Il Principe, saggio politico), e Tasso (con la Gerusalemme Liberata). Si sviluppa anche il teatro e la prosa.",
    deepen:
      "L'Umanesimo (XV sec.) precede il Rinascimento (XVI sec.) e pone le basi: riscoperta dei testi classici, sviluppo della filologia, centralità dell'uomo ('uomo misura di tutte le cose'). Nel Cinquecento nasce la questione della lingua: Bembo propone il fiorentino trecentesco (Petrarca e Boccaccio) come modello letterario, teorizzando la separazione tra lingua scritta e parlata. Il Cortigiano di Castiglione descrive l'ideale dell'uomo di corte colto, elegante e versatile — il 'gentiluomo rinascimentale'.",
    studyTips:
      "Studia Umanesimo e Rinascimento come due fasi consecutive, non come sinonimi. Per Machiavelli, concentrati su 'Il fine giustifica i mezzi' e il concetto di virtù politica (capacità pratica, non morale). Ariosto e Tasso vanno confrontati: entrambi scrivono poemi epici ma con spirito diverso — Ariosto è ironico e distaccato, Tasso è tormentato e religioso.",
  },
  "it-16": {
    explain:
      "Alessandro Manzoni visse tra il 1785 e il 1873. I Promessi Sposi è il suo romanzo più famoso e il primo grande romanzo storico italiano. Racconta la storia di Renzo e Lucia, due giovani lombardi del 1600 che vogliono sposarsi ma sono ostacolati da Don Rodrigo. Il romanzo affronta temi come la fede, la giustizia e la Provvidenza divina. È scritto in un italiano chiaro e accessibile.",
    deepen:
      "Manzoni scrisse tre versioni dei Promessi Sposi (1821, 1827, 1840) revisionando la lingua verso il fiorentino parlato colto — contribuendo così all'unificazione linguistica italiana. La Provvidenza è il vero motore del romanzo: Dio guida gli eventi e porta bene anche dal male. I personaggi si dividono in 'storici' (il Cardinale Borromeo, i bravi) e 'inventati' (Renzo, Lucia, Don Abbondio). La figura dell'Innominato — malvagio che si converte — è uno dei ritratti psicologici più potenti della letteratura italiana.",
    studyTips:
      "Studia i personaggi principali con una scheda per ciascuno: caratteristiche fisiche e morali, ruolo nella storia, evoluzione. Impara le tre fasi della revisione linguistica e il loro significato storico. Per le citazioni, concentrati sul celebre incipit ('Quel ramo del lago di Como...') e su alcuni dialoghi chiave tra Don Abbondio e Renzo. La struttura del romanzo storico (vicenda privata su sfondo storico reale) è quasi sempre domandata.",
  },
  "it-17": {
    explain:
      "Giacomo Leopardi visse tra il 1798 e il 1837. È uno dei più grandi poeti italiani, noto per la sua visione pessimistica della vita. Le sue poesie più famose sono raccolte nei Canti. Il pensiero centrale di Leopardi è che l'uomo è destinato all'infelicità perché la natura è indifferente e la vita porta solo dolore. Nonostante questo, le sue poesie sono bellissime e piene di emozione.",
    deepen:
      "Il pensiero di Leopardi si evolve in tre fasi: pessimismo individuale (la sua infelicità personale), pessimismo storico (l'infelicità nasce dalla civiltà che distrugge le illusioni) e pessimismo cosmico (la natura è matrigna indifferente, fonte di dolore per tutti gli esseri viventi). Lo Zibaldone, il suo diario di pensieri, mostra la profondità del suo filosofare. La 'teoria del piacere' è centrale: l'uomo desidera un piacere infinito che la realtà non può mai soddisfare.",
    studyTips:
      "Studia la poesia L'Infinito come testo esemplare: analizza le tecniche (enjambement, suoni, immagini) e il tema del sublime. Per gli Idilli e le Canzoni, impara a distinguere le fasi del pessimismo. Il confronto Leopardi-Manzoni è un classico delle verifiche: uno pessimista cosmico, l'altro fiducioso nella Provvidenza. Tieni a mente le date delle opere principali.",
  },
  "it-18": {
    explain:
      "Giovanni Verga visse tra il 1840 e il 1922. È il principale esponente del Verismo, un movimento letterario che descrive la realtà in modo obiettivo, soprattutto la vita dei poveri e dei lavoratori. Le sue opere più famose sono I Malavoglia e Mastro-don Gesualdo. Il narratore verista non esprime giudizi ma lascia parlare i fatti. Lo stile imita il modo di parlare dei personaggi.",
    deepen:
      "La tecnica narrativa chiave di Verga è l'impersonalità: il narratore 'si eclissa' e il testo sembra raccontarsi da solo attraverso le voci e le prospettive dei personaggi ('straniamento' e 'regressione'). Verga progettò un grande ciclo di romanzi, il Ciclo dei Vinti, per raccontare la lotta per la sopravvivenza a tutti i livelli sociali: I Malavoglia (pescatori), Mastro-don Gesualdo (piccola borghesia), e altri non completati. La 'fiumana del progresso' è la metafora verghiana della modernità che travolge chi non si adatta.",
    studyTips:
      "Studia la differenza tra Naturalismo francese (Zola) e Verismo italiano (Verga): entrambi osservano la realtà scientificamente, ma Verga usa il punto di vista interno ai personaggi. Analizza la novella Rosso Malpelo come esempio perfetto di tecnica verista. Per I Malavoglia, impara la struttura e i temi principali (la 'roba', l'onore, la famiglia) senza necessariamente leggere tutto il romanzo.",
  },
  "it-19": {
    explain:
      "Il Decadentismo è un movimento letterario della fine dell'Ottocento che si oppone alla visione razionale e scientifica. Valorizza i sensi, le emozioni, il mistero e il bello. Gabriele D'Annunzio (1863–1938) è il principale autore decadente italiano. I suoi romanzi e poesie esaltano il piacere, la bellezza e il 'superuomo' — un individuo superiore agli altri. Lo stile è molto ricco e musicale.",
    deepen:
      "Il Decadentismo nasce in Francia con Baudelaire e i Simbolisti (Verlaine, Rimbaud, Mallarmé) e arriva in Italia con D'Annunzio e Pascoli. Caratteristiche fondamentali: il poeta come 'vate' (profeta), l'arte per l'arte (estetica pura), il simbolismo (oggetti concreti come simboli di realtà spirituali), la musicalità del verso. D'Annunzio teorizza il 'superomismo' (riprendendo Nietzsche): l'artista-eroe che vive al di sopra della morale comune. La sua vita fu uno spettacolo pubblico tanto quanto la sua opera.",
    studyTips:
      "Studia D'Annunzio in tre dimensioni: l'uomo (vita scandalosa e politica), l'ideologia (superomismo, estetismo), le opere (Il Piacere, Alcyone, La pioggia nel pineto). Per la poesia, La pioggia nel pineto è il testo più analizzato: studia le allitterazioni, le onomatopee e la fusione uomo-natura. Il confronto D'Annunzio-Pascoli è frequente nelle verifiche: edonismo contro intimismo.",
  },
  "it-20": {
    explain:
      "Giovanni Pascoli visse tra il 1855 e il 1912. È uno dei più importanti poeti italiani tra Ottocento e Novecento. Le sue poesie descrivono la natura, il mondo contadino e i ricordi dell'infanzia in modo semplice ma pieno di simboli nascosti. Pascoli aveva una visione del poeta come un 'fanciullino' — capace di meravigliarsi del mondo. Le sue raccolte principali sono Myricae e Canti di Castelvecchio.",
    deepen:
      "Il 'fanciullino' pascoliano non è solo una metafora poetica ma una vera teoria estetica: il poeta accede alla realtà con lo sguardo innocente e meravigliato di un bambino, senza filtri razionali. Pascoli usa il 'fonosimbolismo': le parole sono scelte anche per il loro suono (onomatopee, allitterazioni) in modo che il suono evochi il significato. Il trauma personale (il padre assassinato quando Pascoli aveva 12 anni) alimenta temi come la morte, il nido familiare e l'orfanezza.",
    studyTips:
      "Studia la poesia X Agosto come esempio del legame tra biografia e poesia: il giorno di San Lorenzo (morte del padre) diventa simbolo universale. Per Myricae, analizza almeno Lavandare, L'assiuolo e Novembre. Impara a riconoscere le onomatopee pascoliane (chicchirichì, fru fru, din din) — sono caratteristiche e facilmente identificabili. Studia il lessico: Pascoli mescola termini dialettali, tecnici e neologismi.",
  },
  "it-21": {
    explain:
      "Luigi Pirandello visse tra il 1867 e il 1936 e vinse il Premio Nobel per la letteratura. Il tema centrale delle sue opere è il contrasto tra 'essere' e 'apparire': ogni persona recita una maschera davanti agli altri. Le sue opere più famose sono: il romanzo Il fu Mattia Pascal (un uomo che finge di essere morto per ricominciare a vivere) e le commedie Sei personaggi in cerca d'autore e Enrico IV.",
    deepen:
      "Il pensiero di Pirandello si basa su tre concetti chiave: la 'maschera' (il ruolo sociale che recita ciascuno), la 'trappola' (la famiglia e la società che costringono in ruoli fissi) e il 'relativismo' (la verità non esiste, ogni persona vede la realtà in modo diverso). Il 'teatro nel teatro' (Sei personaggi) mette in scena la crisi del teatro stesso e della realtà. L'umorismo pirandelliano si distingue dal comico: il comico fa ridere, l'umorismo fa ridere e poi riflettere con amarezza ('avvertimento del contrario' → 'sentimento del contrario').",
    studyTips:
      "Studia Il fu Mattia Pascal come romanzo chiave: analizza il doppio (Mattia/Adriano Meis), la crisi d'identità e la conclusione amara. Per il teatro, Sei personaggi è il testo più studiato: impara la struttura metateatrale e il tema dell'identità fluida. La distinzione tra umorismo e comico è quasi sempre domandata nelle interrogazioni su Pirandello.",
  },
  "it-22": {
    explain:
      "Italo Svevo visse tra il 1861 e il 1928. È famoso soprattutto per La coscienza di Zeno, un romanzo moderno scritto come il diario di uno psicanalista. Il protagonista Zeno è un uomo inetto, incapace di agire, che analizza continuamente se stesso. Svevo è stato tra i primi autori italiani a usare la psicoanalisi di Freud nella letteratura. Il suo stile è ironico e riflessivo.",
    deepen:
      "Svevo era triestino (Trieste era austriaca fino al 1918) e scriveva in un italiano non purissimo, il che lo rese a lungo ignorato dalla critica italiana. Fu James Joyce — suo amico e insegnante di inglese a Trieste — a riconoscerne il genio e a farlo conoscere in Europa. La coscienza di Zeno è un 'romanzo-diario' inaffidabile: Zeno mente anche a se stesso, e il lettore deve interpretare ciò che il narratore non dice. Il 'bugiardo inattendibile' è una delle prime manifestazioni del narratore inaffidabile nella letteratura italiana.",
    studyTips:
      "Studia i tre romanzi di Svevo in ordine cronologico (Una vita, Senilità, La coscienza di Zeno) per capire l'evoluzione del protagonista 'inetto'. Per La coscienza di Zeno, concentrati sui capitoli del fumo e del matrimonio: sono i più famosi e mostrano l'ironia e l'autoanalisi sveviana. Il confronto con Pirandello è frequente: entrambi esplorano la crisi d'identità, ma con strumenti diversi.",
  },
  "it-23": {
    explain:
      "Eugenio Montale visse tra il 1896 e il 1981 e vinse il Premio Nobel per la letteratura nel 1975. La sua poesia esprime un senso di difficoltà e incomunicabilità del mondo moderno. Il tema centrale è il 'male di vivere' — un disagio esistenziale. La sua raccolta più famosa è Ossi di seppia. Lo stile è difficile e pieno di immagini concrete che simboleggiano sentimenti astratti.",
    deepen:
      "La poetica di Montale è legata al concetto di 'correlativo oggettivo': gli oggetti fisici (il muro, l'osso di seppia, le vespe) diventano simboli di stati d'animo. Nelle Occasioni introduce la figura femminile salvifica (Clizia), che diventa 'donna-angelo' moderna. In Satura (1971) il tono si fa più ironico e prosastico, con la celebre serie In memoria di Mosca dedicata alla moglie defunta. Montale dichiarò di sapere 'ciò che non siamo, ciò che non vogliamo' — la sua è una poetica del negativo.",
    studyTips:
      "Studia Meriggiare pallido e assorto e Spesso il male di vivere ho incontrato come poesie chiave di Ossi di seppia. Impara a riconoscere il correlativo oggettivo: cerca oggetti fisici e chiediti quale stato d'animo rappresentano. Il confronto tra le tre raccolte principali (Ossi di seppia, Le occasioni, La bufera e altro) mostra l'evoluzione del suo pensiero — utile per interrogazioni e temi.",
  },
  "it-24": {
    explain:
      "Analizzare un testo letterario significa capire non solo cosa dice, ma come lo dice e perché. Si parte leggendo il testo con attenzione, poi si individuano: il tema principale, i personaggi, il narratore, il tempo e il luogo della storia. Poi si analizzano lo stile (le parole usate, le figure retoriche) e il messaggio che l'autore vuole trasmettere. È utile fare un piano prima di scrivere l'analisi.",
    deepen:
      "L'analisi del testo si articola in tre livelli: livello del contenuto (di cosa parla, trama, personaggi, temi), livello della forma (come è scritto: metrica, figure retoriche, lessico, sintassi) e livello del significato (perché è scritto così, messaggio, contesto storico-culturale). Per i testi poetici è essenziale analizzare anche il ritmo, le rime e i suoni. La parafrasi non è l'analisi: serve come punto di partenza per capire il testo, ma l'analisi va molto oltre.",
    studyTips:
      "Usa una griglia di analisi fissa per ogni testo: 1) di cosa parla (tema), 2) chi parla (voce narrante o lirica), 3) come è strutturato (divisione, forma), 4) quali figure retoriche usa, 5) quale registro linguistico. Per i testi poetici, conta sempre le sillabe e individua il tipo di verso prima di procedere. Non scrivere mai un'analisi senza aver prima fatto la parafrasi e uno schema mentale.",
  },
  "it-25": {
    explain:
      "Il tema è un testo scritto su un argomento dato, tipicamente richiesto a scuola. Si divide in tre parti: introduzione (presentazione dell'argomento), sviluppo (analisi e discussione) e conclusione (riassunto e considerazioni finali). Prima di scrivere, è importante fare un piano con le idee principali. Il linguaggio deve essere chiaro, corretto e adatto al contesto — né troppo formale né troppo informale.",
    deepen:
      "Un tema scolastico efficace ha alcune caratteristiche precise: l'introduzione deve catturare l'attenzione e presentare la tesi, lo sviluppo deve avere almeno tre argomenti ben connessi tra loro, la conclusione deve aprire a una riflessione più ampia (non limitarsi a riassumere). I connettivi testuali (innanzitutto, in secondo luogo, tuttavia, di conseguenza, in conclusione) strutturano il ragionamento e aiutano il lettore. Evitare le frasi troppo lunghe e le ripetizioni lessicali — usare sinonimi e variazioni sintattiche.",
    studyTips:
      "Prima di scrivere, dedica 5-10 minuti a fare uno schema: tema centrale, tre argomenti principali, una conclusione. Scrivi sempre una prima bozza senza preoccuparti della perfezione, poi rileggi correggendo errori e migliorando lo stile. Controlla sempre: coerenza logica, ortografia, punteggiatura e lunghezza bilanciata tra le tre parti.",
  },
  "it-26": {
    explain:
      "L'Iliade e l'Odissea sono due grandi poemi epici dell'antica Grecia, attribuiti al poeta Omero. L'Iliade racconta gli ultimi anni della guerra di Troia e le gesta dell'eroe Achille. L'Odissea racconta il lungo viaggio di Ulisse per tornare a casa dopo la guerra. Questi poemi sono tra i più importanti della letteratura occidentale e trattano temi universali come il coraggio, la fedeltà e l'amore per la patria.",
    deepen:
      "La 'questione omerica' è il dibattito accademico sul fatto che Omero sia un singolo autore o una tradizione di aedi (cantori) che trasmettevano oralmente i poemi. I poemi omerici usano tecniche tipiche della poesia orale: epiteti fissi ('Achille piè veloce', 'Ulisse dal multiforme ingegno'), similitudini omeriche (lunghe e dettagliate), formule ripetute e scene tipiche (i banchetti, le battaglie). L'Iliade si conclude con la sepoltura di Ettore — non con il cavallo di Troia, che appartiene ad altri cicli epici.",
    studyTips:
      "Studia i due eroi a confronto: Achille (eroismo guerriero, ira, onore) vs Ulisse (ingegno, astuzia, nostalgia). Impara i canti più importanti dell'Iliade (I — la contesa, XVI — morte di Patroclo, XXIV — Priamo e Achille) e dell'Odissea (IX — Ciclope, XI — discesa agli Inferi, XXIII — riconoscimento). La differenza tra i due poemi nella visione dell'eroe è quasi sempre oggetto di confronto nelle verifiche.",
  },
  "it-27": {
    explain:
      "Il Romanticismo è un movimento culturale della prima metà dell'Ottocento. Si oppone alla razionalità illuminista e valorizza i sentimenti, la fantasia, la storia nazionale e la natura. In Italia il Romanticismo è legato al Risorgimento — il movimento per l'unità d'Italia. Gli autori principali sono Manzoni (I Promessi Sposi) e Leopardi (i Canti). Caratteristiche tipiche: temi storici, passione, malinconia e amore per la patria.",
    deepen:
      "Il Romanticismo italiano ha caratteristiche specifiche rispetto a quello europeo: è più moderato, cattolico e civile, legato alla causa risorgimentale. La polemica classicismo-romanticismo in Italia fu accesa dalla pubblicazione dell'articolo di Madame de Staël (1816) che invitava gli italiani ad aggiornarsi con le letterature straniere. Il Romanticismo europeo ha due anime: quella 'titanica' (ribellione, individualismo — Byron, Shelley) e quella 'intimista' (natura, sentimento, nostalgia — Wordsworth, Keats). In Italia prevale la seconda.",
    studyTips:
      "Studia il Romanticismo in contrasto con l'Illuminismo (ragione vs sentimento) e il Neoclassicismo (ideale antico vs storia moderna). Per il Romanticismo italiano, ricorda sempre il legame con il Risorgimento: letteratura come strumento civile e patriottico. Il confronto tra Romanticismo italiano ed europeo è un tema frequente nelle interrogazioni.",
  },
  "it-28": {
    explain:
      "Ugo Foscolo visse tra il 1778 e il 1827. I Sepolcri è il suo poema più famoso, scritto nel 1807. È una lunga poesia in cui Foscolo riflette sul significato della morte e delle tombe. Per lui le tombe non sono solo un luogo di sepoltura, ma un modo per ricordare i grandi uomini e trasmettere i loro valori alle generazioni future. È un'opera piena di passione civile e amore per la patria.",
    deepen:
      "Foscolo è una figura di transizione: il suo pensiero mescola Illuminismo (materialismo, razionalismo), Neoclassicismo (culto della bellezza antica) e pre-Romanticismo (passione, patria, morte). Le Ultime lettere di Jacopo Ortis è il primo romanzo moderno italiano: un romanzo epistolare che fonde delusione politica (la cessione di Venezia a Napoleone con il Trattato di Campoformio, 1797) e delusione amorosa. Foscolo introdusse nella cultura italiana il tipo dell'intellettuale esule, senza patria.",
    studyTips:
      "Studia le tre opere principali di Foscolo in parallelo: Ortis (romanzo, giovinezza, passione), Odi e Sonetti (poesia lirica), Sepolcri (carme civile, maturità). Per I Sepolcri, impara la struttura tematica: le tombe come legame tra vivi e morti, tra presente e passato, tra privato e civile. Il sonetto In morte del fratello Giovanni è un testo breve e analizzabile facilmente — ottimo per l'analisi del testo.",
  },
  "it-29": {
    explain:
      "Pier Paolo Pasolini visse tra il 1922 e il 1975. È stato uno degli intellettuali italiani più importanti e controversi del Novecento — scrittore, poeta, regista e giornalista. Le sue opere (come i romanzi Ragazzi di vita e Una vita violenta) descrivono la vita nelle borgate romane e la povertà del dopoguerra. Pasolini criticava la società consumista moderna e difendeva le culture popolari tradizionali.",
    deepen:
      "Pasolini scrisse in tre lingue diverse: in friulano (poesie della giovinezza, legate alla natura e alla madre), in italiano letterario (romanzi e saggi) e nel 'romanesco' delle borgate (i primi romanzi romani). La sua critica al 'genocidio culturale' del boom economico degli anni '60 fu profetica: sosteneva che il consumismo omologava le culture locali distruggendo le identità popolari. Come regista, i suoi film (Accattone, Il Vangelo secondo Matteo, Salò) sono considerati capolavori del cinema mondiale.",
    studyTips:
      "Studia Pasolini come intellettuale totale: non separare la sua opera letteraria da quella cinematografica e giornalistica. Leggi alcuni degli Scritti corsari per capire la sua critica alla società italiana contemporanea. Per le verifiche, concentrati su Ragazzi di vita come romanzo chiave e sul tema della borgata come mondo autentico contrapposto alla società borghese.",
  },
  "it-30": {
    explain:
      "Italo Calvino visse tra il 1923 e il 1985. È uno degli scrittori italiani più famosi del Novecento. I suoi romanzi sono originali e fantasiosi: Il visconte dimezzato, Il barone rampante e Il cavaliere inesistente formano la trilogia I nostri antenati. Calvino sperimenta con le forme narrative, come in Se una notte d'inverno un viaggiatore, dove il lettore diventa il protagonista. Affronta temi come l'identità, la realtà e la fantasia.",
    deepen:
      "La carriera di Calvino si divide in tre fasi: neorealismo (Il sentiero dei nidi di ragno, 1947), fantasia allegorica (trilogia I nostri antenati, 1952-1959) e sperimentalismo combinatorio con il gruppo OuLiPo (Le città invisibili, Il castello dei destini incrociati, Se una notte d'inverno un viaggiatore). Le Lezioni americane (1988, postume) raccolgono i sei valori che Calvino riteneva fondamentali per la letteratura del futuro: leggerezza, rapidità, esattezza, visibilità, molteplicità, coerenza.",
    studyTips:
      "Studia la trilogia I nostri antenati come allegorie dell'uomo moderno: il visconte (scissione interiore), il barone (distacco dalla realtà), il cavaliere (vuoto d'identità). Per Se una notte d'inverno un viaggiatore, impara la tecnica metanarrativa (romanzo che parla di se stesso) e il ruolo del lettore come personaggio. Le Lezioni americane sono fondamentali per capire la sua poetica — studia almeno le prime due lezioni (Leggerezza e Rapidità).",
  },
  // it-31 through it-70 — from partial file
  ...italiano31_70,
};

import arte1_35 from "./partials/arte_1_35";
import arte36_70 from "./partials/arte_36_70";
import diagnostica31_70 from "./partials/diagnostica_31_70";
import edcivica1_35 from "./partials/edcivica_1_35";
import edcivica36_70 from "./partials/edcivica_36_70";
import edfisica31_70 from "./partials/edfisica_31_70";
import filosofia1_35 from "./partials/filosofia_1_35";
import filosofia36_70 from "./partials/filosofia_36_70";
import fisica1_35 from "./partials/fisica_1_35";
import fisica36_70 from "./partials/fisica_36_70";
import italiano31_70 from "./partials/italiano_31_70";
// ---------------------------------------------------------------------------
// Partial file imports
// ---------------------------------------------------------------------------
import matematica31_70 from "./partials/matematica_31_70";
import meccanica31_70 from "./partials/meccanica_31_70";
import storia31_70 from "./partials/storia_31_70";

/**
 * Topic-specific responses for Matematica.
 * Keys are topic IDs (mat-01 … mat-70).
 */
export const MATEMATICA_RESPONSES: Record<string, TopicResponses> = {
  "mat-01": {
    explain:
      "I numeri naturali sono i numeri che usiamo per contare: 0, 1, 2, 3, 4… Le operazioni principali sono addizione (somma), sottrazione (differenza), moltiplicazione (prodotto) e divisione (quoziente). La divisione ha una regola importante: non si può dividere per zero. Le proprietà fondamentali — commutativa, associativa e distributiva — spiegano come si comportano queste operazioni.",
    deepen:
      "I numeri naturali formano un insieme infinito indicato con ℕ. La divisione euclidea stabilisce che dividendo = divisore × quoziente + resto, con 0 ≤ resto < divisore. Il massimo comune divisore (MCD) e il minimo comune multiplo (mcm) si calcolano con la scomposizione in fattori primi e sono fondamentali per le frazioni. La potenza aⁿ è la moltiplicazione ripetuta di a per n volte, con regole precise per gli esponenti (prodotto: aˢ × aⁿ = aˢ⁺ⁿ, quoziente: aˢ/aⁿ = aˢ⁻ⁿ).",
    studyTips:
      "Memorizza le proprietà delle operazioni facendo esempi concreti con numeri piccoli prima di passare a numeri grandi. Per MCD e mcm, esercitati con la scomposizione in fattori primi: è una tecnica meccanica che si padroneggia con la ripetizione. Crea una tabella delle proprietà (commutativa, associativa, distributiva) con esempi numerici per ciascuna.",
  },
  "mat-02": {
    explain:
      "I numeri interi relativi includono i numeri positivi, i negativi e lo zero: …−3, −2, −1, 0, 1, 2, 3… I numeri negativi si trovano a sinistra dello zero sulla retta numerica. La regola dei segni è fondamentale: (+)×(+)=+, (−)×(−)=+, (+)×(−)=−. Per sommare due numeri con segno opposto, si sottrae il più piccolo dal più grande e si mette il segno del numero più grande.",
    deepen:
      "L'insieme degli interi relativi è indicato con ℤ e include ℕ come sottoinsieme. Il valore assoluto |a| di un numero è la sua distanza dallo zero, sempre positiva. Le operazioni con gli interi estendono quelle dei naturali: la sottrazione a − b diventa addizione a + (−b). Le potenze con esponente negativo si scrivono come frazioni: a⁻ⁿ = 1/aⁿ. Gli interi relativi sono fondamentali per rappresentare grandezze come temperature, quote altimetriche, saldi bancari.",
    studyTips:
      "Usa la retta numerica come supporto visivo per le addizioni e sottrazioni tra interi: sposta destra per i positivi, sinistra per i negativi. Per la regola dei segni, ricorda la frase 'segni uguali → positivo, segni diversi → negativo'. Esercitati con le espressioni numeriche miste prima di passare all'algebra — la padronanza degli interi è la base di tutto.",
  },
  "mat-03": {
    explain:
      "Una frazione rappresenta una parte di un intero: il numeratore (sopra) dice quante parti prendi, il denominatore (sotto) dice in quante parti è diviso l'intero. Ad esempio 3/4 significa 'tre parti di quattro'. Per sommare o sottrarre frazioni, le frazioni devono avere lo stesso denominatore (denominatore comune). Per moltiplicarle, moltiplichi numeratori tra loro e denominatori tra loro.",
    deepen:
      "I numeri razionali (indicati con ℚ) sono tutti i numeri esprimibili come frazioni a/b con b≠0. Ogni numero razionale ha una rappresentazione decimale finita o periodica. Le frazioni equivalenti (1/2 = 2/4 = 3/6) hanno lo stesso valore. Per semplificare una frazione si divide numeratore e denominatore per il loro MCD. La divisione tra frazioni si esegue moltiplicando per il reciproco: (a/b) ÷ (c/d) = (a/b) × (d/c).",
    studyTips:
      "Visualizza sempre le frazioni con figure geometriche: disegna un rettangolo e colorane la parte corrispondente. Per il denominatore comune, usa il mcm tra i denominatori. Esercitati ogni giorno con calcoli tra frazioni miste prima di passare a espressioni complesse. Controlla sempre di aver semplificato il risultato finale dividendo per il MCD.",
  },
  "mat-04": {
    explain:
      "Una proporzione è un'uguaglianza tra due rapporti: a:b = c:d, che si legge 'a sta a b come c sta a d'. La regola fondamentale è che il prodotto dei medi (b×c) è uguale al prodotto degli estremi (a×d). Le percentuali esprimono un numero come 'parti su cento': il 30% di 200 è (30×200)/100 = 60. Le percentuali si usano continuamente nella vita quotidiana: sconti, interessi, tasse.",
    deepen:
      "Le proporzioni si usano per risolvere problemi di scala, velocità, densità e regola del tre semplice/composta. La regola del tre semplice: se 5 kg costano 8€, quanto costano 12 kg? Si imposta 5:8 = 12:x e si risolve. Le percentuali hanno tre tipi di problemi: trovare la percentuale di un numero, trovare il totale data la percentuale, trovare la percentuale tra due numeri. L'aumento e lo sconto percentuale usano i coefficienti moltiplicativi (aumento del 20% → moltiplicare per 1,20).",
    studyTips:
      "Per le proporzioni, scrivi sempre la proporzione in forma geometrica (a:b = c:d) prima di risolvere. Memorizza i tre tipi di calcolo percentuale con una formula diversa per ciascuno. Per i problemi pratici (sconti, IVA, interessi), esercitati con esempi reali trovati su volantini o bollette — rendono i calcoli molto più concreti.",
  },
  "mat-05": {
    explain:
      "Un'espressione algebrica usa lettere (variabili) al posto di numeri. Un monomio è un prodotto di numeri e lettere: ad esempio 3x²y. Il coefficiente è la parte numerica (3), la parte letterale è x²y. Due monomi sono 'simili' se hanno la stessa parte letterale — solo i monomi simili si possono sommare o sottrarre. Il grado di un monomio è la somma degli esponenti delle variabili.",
    deepen:
      "Le operazioni tra monomi seguono regole precise: la somma è possibile solo tra monomi simili (3x + 5x = 8x); il prodotto moltiplica i coefficienti e somma gli esponenti delle variabili uguali (3x² × 2x = 6x³); la divisione divide i coefficienti e sottrae gli esponenti. Il monomio nullo ha coefficiente 0. In algebra, ogni lettera rappresenta un numero generico — imparare a manipolare lettere è la base di tutta la matematica superiore.",
    studyTips:
      "Distingui sempre parte numerica e parte letterale in ogni monomio prima di operare. Per le addizioni, raggruppa prima i monomi simili evidenziandoli con lo stesso colore. Fai molti esercizi di prodotto tra monomi fissando la regola: 'moltiplico i coefficienti, sommo gli esponenti'. Controlla sempre il risultato sostituendo un valore numerico semplice (es. x=2).",
  },
  "mat-06": {
    explain:
      "Un polinomio è una somma di più monomi: ad esempio 3x² + 2x − 5. Ogni monomio nel polinomio si chiama 'termine'. Il grado del polinomio è il grado del monomio di grado massimo. Le operazioni tra polinomi (addizione, sottrazione, moltiplicazione) si eseguono combinando i termini simili. I prodotti notevoli (quadrato di un binomio, somma per differenza) sono formule da memorizzare.",
    deepen:
      "I prodotti notevoli fondamentali sono: (a+b)² = a²+2ab+b², (a−b)² = a²−2ab+b², (a+b)(a−b) = a²−b². La divisione tra polinomi si esegue con la 'divisione in colonna' analoga a quella tra numeri interi. La scomposizione in fattori (raccoglimento a fattor comune, prodotti notevoli, trinomio di secondo grado) è l'operazione inversa della moltiplicazione ed è fondamentale per semplificare frazioni algebriche e risolvere equazioni.",
    studyTips:
      "Memorizza i tre prodotti notevoli scrivendo ogni formula più volte e verificandola con numeri. Per la scomposizione, prova prima il raccoglimento totale (il fattore comune a tutti i termini), poi il parziale, poi i prodotti notevoli. Quando semplifica una frazione algebrica, scomponi sempre numeratore e denominatore prima di cancellare.",
  },
  "mat-07": {
    explain:
      "Un'equazione di primo grado è un'uguaglianza con una sola lettera (incognita) elevata alla prima potenza: ad esempio 2x + 3 = 7. Per risolverla, isola l'incognita spostando i numeri da un lato e le lettere dall'altro. Quando sposti un termine da un lato all'altro dell'uguale, ne cambi il segno. La soluzione è il valore di x che rende l'equazione vera.",
    deepen:
      "Le equazioni di primo grado possono essere: determinate (una sola soluzione, la più comune), indeterminate (infinite soluzioni, quando si ottiene 0=0) o impossibili (nessuna soluzione, quando si ottiene un'assurdità come 0=5). I principi di equivalenza stabiliscono che un'equazione non cambia se si addiziona/sottrae lo stesso valore ad entrambi i membri, o se si moltiplica/divide entrambi i membri per lo stesso valore diverso da zero. Le equazioni con parentesi e frazioni richiedono passi preliminari prima della soluzione.",
    studyTips:
      "Segui sempre la stessa procedura: 1) elimina le parentesi, 2) metti le x a sinistra e i numeri a destra, 3) somma i termini simili, 4) dividi per il coefficiente di x. Verifica sempre la soluzione sostituendola nell'equazione originale. Per le equazioni frazionarie, calcola prima il mcm dei denominatori e moltiplica tutto per esso.",
  },
  "mat-08": {
    explain:
      "Un sistema di equazioni è un insieme di due o più equazioni con due o più incognite. La soluzione è la coppia (x, y) che soddisfa tutte le equazioni contemporaneamente. Esistono tre metodi per risolvere un sistema: sostituzione (ricava una variabile dalla prima equazione e sostituisci nella seconda), confronto (eguaglia le espressioni di una stessa variabile) e riduzione (moltiplica le equazioni per eliminare una variabile).",
    deepen:
      "Un sistema 2×2 (due equazioni, due incognite) può avere: una sola soluzione (rette secanti), infinite soluzioni (rette coincidenti) o nessuna soluzione (rette parallele). Geometricamente, risolvere un sistema lineare significa trovare il punto di intersezione di due rette nel piano cartesiano. Il metodo di Cramer usa i determinanti per trovare la soluzione in modo meccanico. I sistemi si applicano in moltissimi problemi pratici (miscele, problemi di età, moto).",
    studyTips:
      "Scegli il metodo più adatto al sistema: usa la sostituzione quando una variabile ha coefficiente 1, la riduzione quando i coefficienti si prestano a essere uguali. Imposta sempre il sistema partendo dal testo del problema con due frasi distinte, ognuna tradotta in un'equazione. Verifica la soluzione sostituendo i valori trovati in entrambe le equazioni.",
  },
  "mat-09": {
    explain:
      "Un'equazione di secondo grado ha la forma ax² + bx + c = 0 con a≠0. La soluzione si trova con la formula quadratica: x = (−b ± √(b²−4ac)) / 2a. Il discriminante Δ = b²−4ac determina quante soluzioni ci sono: se Δ>0 ci sono due soluzioni reali distinte, se Δ=0 una soluzione doppia, se Δ<0 nessuna soluzione reale (soluzioni complesse).",
    deepen:
      "Esistono casi particolari: equazione pura (b=0: ax²+c=0, si risolve con x²=−c/a), equazione spuria (c=0: ax²+bx=0, si raccoglie x), equazione completa (tutti i termini presenti, si usa la formula). Le relazioni di Viète collegano soluzioni e coefficienti: x₁+x₂ = −b/a e x₁×x₂ = c/a. Il trinomio ax²+bx+c si fattorizza come a(x−x₁)(x−x₂) usando le soluzioni trovate. Le equazioni biquadratiche (ax⁴+bx²+c=0) si risolvono con la sostituzione t=x².",
    studyTips:
      "Memorizza la formula quadratica e calcola prima sempre il discriminante. Per le equazioni pure e spurie, non usare la formula: risolvi direttamente con metodi semplici (raccoglimento o radice quadrata). Verifica le soluzioni tramite le formule di Viète: x₁+x₂ e x₁×x₂ devono corrispondere ai valori −b/a e c/a.",
  },
  "mat-10": {
    explain:
      "Una disequazione è simile a un'equazione, ma usa i simboli < , >, ≤, ≥ invece del segno uguale. La soluzione è un insieme di valori (un intervallo) e non un singolo numero. La regola più importante: se moltiplichi o dividi entrambi i membri per un numero negativo, il verso della disuguaglianza si capovolge. Ad esempio: −2x > 4 → x < −2 (il verso si inverte dividendo per −2).",
    deepen:
      "Le disequazioni si classificano in: primo grado (ax+b>0), secondo grado (ax²+bx+c>0), frazionarie (con x al denominatore, occorre studiare il segno). Per le disequazioni di secondo grado si usa il segno del trinomio: se a>0, il trinomio è positivo all'esterno delle radici e negativo tra di esse. I sistemi di disequazioni (più disequazioni da soddisfare simultaneamente) si risolvono trovando l'intersezione degli intervalli soluzione. I valori che annullano il denominatore nelle frazionarie sono esclusi.",
    studyTips:
      "Per le disequazioni di primo grado, procedi come per le equazioni ma ricorda la regola del cambio di verso. Per quelle di secondo grado, disegna sempre la parabola: ti mostra visivamente dove il trinomio è positivo o negativo. Per le frazionarie, studia il segno di numeratore e denominatore separatamente, poi combina i risultati con la tabella dei segni.",
  },
  "mat-11": {
    explain:
      "Il piano cartesiano è un sistema di riferimento con due assi perpendicolari: l'asse x (orizzontale) e l'asse y (verticale). Ogni punto del piano ha coordinate (x, y) che indicano quanto è lontano dagli assi. Una funzione associa a ogni valore di x un unico valore di y: y = f(x). Il grafico di una funzione è l'insieme di tutti i punti (x, f(x)) nel piano cartesiano.",
    deepen:
      "Una funzione è definita su un dominio (insieme dei valori ammissibili di x) e produce valori nel codominio. Le funzioni elementari da conoscere sono: funzione lineare (retta), quadratica (parabola), di proporzionalità inversa (iperbole), valore assoluto, radice quadrata. Proprietà importanti: la funzione è pari se f(−x)=f(x) (simmetrica rispetto all'asse y), dispari se f(−x)=−f(x) (simmetrica rispetto all'origine). La composizione f(g(x)) combina due funzioni.",
    studyTips:
      "Disegna sempre il piano cartesiano su carta quadrettata e traccia il grafico di almeno una funzione al giorno. Per trovare il dominio, individua i valori che creano problemi: denominatori zero, radicandi negativi, logaritmi di numeri ≤0. Memorizza la forma dei grafici delle funzioni elementari — riconoscerli a vista velocizza enormemente gli esercizi.",
  },
  "mat-12": {
    explain:
      "La retta nel piano cartesiano ha equazione y = mx + q, dove m è il coefficiente angolare (la pendenza) e q è l'intercetta (dove la retta taglia l'asse y). Se m>0 la retta sale da sinistra a destra, se m<0 scende. Le rette parallele hanno lo stesso coefficiente angolare (m₁ = m₂). Le rette perpendicolari hanno coefficienti angolari opposti e reciproci (m₁ × m₂ = −1).",
    deepen:
      "La forma generale della retta è ax + by + c = 0. La distanza di un punto P(x₀, y₀) da una retta ax+by+c=0 si calcola con d = |ax₀+by₀+c| / √(a²+b²). Due rette si intersecano se m₁ ≠ m₂ (il punto di intersezione si trova risolvendo il sistema). Dalla retta passante per due punti P₁(x₁,y₁) e P₂(x₂,y₂) si ricava m = (y₂−y₁)/(x₂−x₁). Le rette verticali hanno equazione x = k e non hanno coefficiente angolare definito.",
    studyTips:
      "Esercitati a passare dalla forma y=mx+q alla forma ax+by+c=0 e viceversa. Per disegnare una retta, calcola sempre almeno due punti (metti x=0 e y=0). Impara a leggere m e q direttamente dal grafico: m è quanto sale per ogni unità a destra, q è dove taglia l'asse y. Per il parallelismo e perpendicolarità, ricorda solo le due condizioni sui coefficienti angolari.",
  },
  "mat-13": {
    explain:
      "La radice quadrata di un numero a è quel numero non negativo che moltiplicato per se stesso dà a: √a × √a = a. Ad esempio √9 = 3 perché 3×3 = 9. Un radicale è una radice che non può essere semplificata in un numero intero (come √2). I radicali si possono sommare solo se sono simili (stessa radice) e si moltiplicano usando √a × √b = √(a×b).",
    deepen:
      "La condizione di esistenza dei radicali reali richiede che il radicando sia ≥ 0 per radici di indice pari. Le proprietà fondamentali: √(a×b) = √a × √b, √(a/b) = √a/√b, (√a)ⁿ = a^(n/2). La razionalizzazione del denominatore (eliminare le radici dal denominatore) si fa moltiplicando per il coniugato: 1/(√a+√b) = (√a−√b)/(a−b). I radicali con indice diverso si riconducono a potenze con esponente frazionario: ⁿ√aᵐ = a^(m/n).",
    studyTips:
      "Impara prima le radici quadrate perfette (1, 4, 9, 16, 25, 36, 49, 64, 81, 100) a memoria. Per semplificare un radicale, scomponi il radicando in fattori quadrati: √72 = √(36×2) = 6√2. Per addizionare radicali, verificali sempre simili prima di sommare. Esercitati con la razionalizzazione: è una tecnica che compare spesso nei calcoli con frazioni irrazionali.",
  },
  "mat-14": {
    explain:
      "Un'esponenziale è una funzione del tipo f(x) = aˣ dove la base a è un numero fisso e l'esponente x è la variabile. Il logaritmo è l'operazione inversa: logₐ(b) = c significa aᶜ = b ('a elevato a c dà b'). Il logaritmo in base 10 si chiama logaritmo decimale (log), quello in base e ≈ 2,718 si chiama logaritmo naturale (ln). Questi strumenti si usano per risolvere equazioni con l'incognita all'esponente.",
    deepen:
      "Le proprietà dei logaritmi derivano dalle proprietà delle potenze: log(a×b) = log(a)+log(b), log(a/b) = log(a)−log(b), log(aⁿ) = n×log(a). La formula del cambio di base: logₐ(b) = log(b)/log(a). Il grafico dell'esponenziale aˣ è sempre crescente se a>1, decrescente se 0<a<1, e passa sempre per (0,1). Il grafico del logaritmo è il simmetrico dell'esponenziale rispetto alla bisettrice y=x. Applicazioni: crescita batterica, decadimento radioattivo, scala Richter, pH, intensità sonora.",
    studyTips:
      "Memorizza le proprietà dei logaritmi come regole di trasformazione, non come formule astratte. Per le equazioni esponenziali, cerca di ricondurre entrambi i membri alla stessa base; se non è possibile, applica il logaritmo ad entrambi i membri. Disegna il grafico di y=2ˣ e y=log₂x sullo stesso piano: vedi subito la simmetria rispetto alla retta y=x.",
  },
  "mat-15": {
    explain:
      "La geometria euclidea studia le figure nello spazio usando assiomi e dimostrazioni logiche. Il punto non ha dimensioni, la retta è infinita in entrambe le direzioni, il piano è infinito in tutte le direzioni. L'angolo è formato da due semirette con la stessa origine: si misura in gradi (°). Gli angoli principali sono: retto (90°), acuto (<90°), ottuso (>90°), piatto (180°). Due rette si dicono perpendicolari se formano angoli retti.",
    deepen:
      "Gli assiomi euclidei (tra cui il controverso 5° postulato sulle parallele) sono il fondamento della geometria classica. Angoli particolari: supplementari (sommano 180°), complementari (sommano 90°), esplementari (sommano 360°). Quando una trasversale taglia due rette parallele, si formano angoli particolari: alterni interni (uguali), corrispondenti (uguali), coniugati (supplementari). Le rette perpendicolari si identificano con il simbolo ⊥, le parallele con ∥.",
    studyTips:
      "Disegna sempre le figure geometriche con righello e squadra mentre studi: la geometria si capisce meglio visualmente. Memorizza le coppie di angoli (supplementari, complementari, alterni, corrispondenti) con esempi concreti disegnati. Per le dimostrazioni, segui sempre lo schema: dato → da dimostrare → dimostrazione passo per passo.",
  },
  "mat-16": {
    explain:
      "Un triangolo è una figura con tre lati e tre angoli. La somma degli angoli interni di un triangolo è sempre 180°. I triangoli si classificano per i lati (equilatero: tre lati uguali; isoscele: due lati uguali; scaleno: tutti diversi) e per gli angoli (rettangolo: un angolo retto; acutangolo: tutti acuti; ottusangolo: un angolo ottuso). Due triangoli sono congruenti se hanno le stesse misure di lati e angoli.",
    deepen:
      "I criteri di congruenza dei triangoli sono tre: 1° criterio (LAL: due lati e l'angolo compreso), 2° criterio (ALA: un lato e i due angoli adiacenti), 3° criterio (LLL: i tre lati). Nel triangolo isoscele, gli angoli alla base sono uguali. Gli elementi notevoli di un triangolo sono: altezza (perpendicolare dal vertice al lato opposto), mediana (dal vertice al punto medio del lato opposto), bisettrice (divide l'angolo in due parti uguali) e asse del lato (perpendicolare nel punto medio). I punti di incontro di questi elementi (ortocentro, baricentro, incentro, circocentro) hanno proprietà specifiche.",
    studyTips:
      "Memorizza i tre criteri di congruenza con le sigle LAL, ALA, LLL e un disegno per ciascuno. Per le dimostrazioni sui triangoli isosceli, parti sempre dalla proprietà degli angoli alla base. Esercitati a riconoscere quale criterio di congruenza si può applicare in un esercizio: guarda quali elementi sono dati (lati o angoli) e in che ordine.",
  },
  "mat-17": {
    explain:
      "Il teorema di Pitagora dice che in un triangolo rettangolo, il quadrato dell'ipotenusa (il lato più lungo, opposto all'angolo retto) è uguale alla somma dei quadrati dei cateti: a² + b² = c². Se conosci due lati puoi sempre trovare il terzo. Ad esempio, se i cateti sono 3 e 4, l'ipotenusa è √(9+16) = √25 = 5.",
    deepen:
      "Il teorema di Pitagora ha centinaia di dimostrazioni diverse — quella di Euclide nei 'Elementi' è la più classica. Le terne pitagoriche sono insiemi di tre interi che soddisfano il teorema: (3,4,5), (5,12,13), (8,15,17), (7,24,25). Il teorema di Pitagora si generalizza: in un triangolo qualsiasi vale la legge dei coseni c²=a²+b²−2ab·cos(C). Applicazioni: calcolo di diagonali, altezze di triangoli equilateri, distanze nel piano cartesiano (formula della distanza tra due punti).",
    studyTips:
      "Memorizza le terne pitagoriche fondamentali (3-4-5, 5-12-13) — velocizzano enormemente i calcoli. Ricorda che il teorema vale solo per i triangoli rettangoli: identifica sempre prima l'angolo retto e poi l'ipotenusa. Per la formula della distanza nel piano cartesiano, d=√((x₂−x₁)²+(y₂−y₁)²) è Pitagora applicato alle coordinate.",
  },
  "mat-18": {
    explain:
      "Un poligono è una figura piana chiusa con lati rettilinei. I più comuni sono: triangolo (3 lati), quadrilatero (4), pentagono (5), esagono (6). Le formule dell'area principali: triangolo = (base × altezza)/2, rettangolo = base × altezza, quadrato = lato², parallelogrammo = base × altezza, trapezio = (base maggiore + base minore)/2 × altezza. Il perimetro è la somma di tutti i lati.",
    deepen:
      "I quadrilateri notevoli si distinguono per le proprietà dei lati e delle diagonali: nel parallelogramma i lati opposti sono paralleli e uguali, le diagonali si bisecano; nel rettangolo le diagonali sono anche uguali; nel rombo le diagonali sono perpendicolari e si bisecano; nel quadrato valgono tutte le proprietà. La formula dell'area del rombo usa le diagonali: A = (d₁ × d₂)/2. Il teorema di Pick calcola l'area di un poligono su reticolo contando i punti interni e di bordo.",
    studyTips:
      "Crea una tabella con tutti i poligoni notevoli, le formule di area e perimetro, e le proprietà principali. Per non confondere le formule dell'area, ricorda che tutte hanno la forma 'base per altezza' (diviso 2 per il triangolo). Per il trapezio, la 'altezza' è la distanza perpendicolare tra le basi parallele, non il lato obliquo.",
  },
  "mat-19": {
    explain:
      "La circonferenza è la linea curva in cui tutti i punti sono alla stessa distanza dal centro. Quella distanza si chiama raggio (r). Il diametro è il doppio del raggio (d = 2r). Il cerchio è la superficie delimitata dalla circonferenza. Formule fondamentali: circonferenza = 2πr, area del cerchio = πr². π (pi greco) è circa 3,14159.",
    deepen:
      "La posizione reciproca di retta e circonferenza può essere: esterna (distanza centro-retta > r), tangente (distanza = r, un solo punto di contatto) o secante (distanza < r, due punti di intersezione). La posizione reciproca di due circonferenze dipende dalla distanza d tra i centri: esterne (d > r₁+r₂), esternamente tangenti (d = r₁+r₂), secanti (|r₁−r₂| < d < r₁+r₂), internamente tangenti (d = |r₁−r₂|), interne (d < |r₁−r₂|). L'angolo al centro e l'angolo inscritto che insistono sullo stesso arco sono legati da: angolo inscritto = angolo al centro / 2.",
    studyTips:
      "Memorizza le due formule fondamentali (circonferenza e area) con π come costante. Per i problemi sulla posizione di retta e circonferenza, calcola sempre la distanza del centro dalla retta e confrontala col raggio. Esercitati a calcolare aree di settori circolari (spicchi) come frazioni del cerchio completo: settore di 90° = 1/4 del cerchio.",
  },
  "mat-20": {
    explain:
      "Due figure sono simili se hanno la stessa forma ma dimensioni diverse. I triangoli simili hanno angoli uguali e lati proporzionali. Il rapporto di similitudine k indica quante volte una figura è più grande dell'altra: se k=2, la figura è il doppio. Le aree di figure simili stanno tra loro come il quadrato del rapporto di similitudine (k²), i volumi come k³.",
    deepen:
      "I criteri di similitudine dei triangoli sono: 1° (AA: due angoli uguali), 2° (LAL: due lati proporzionali e angolo compreso uguale), 3° (LLL: i tre lati proporzionali). Il teorema di Talete afferma che se una retta è parallela a un lato di un triangolo, divide gli altri due lati in segmenti proporzionali. Il teorema della bisettrice interna divide il lato opposto in parti proporzionali agli altri due lati. La similitudine è alla base della trigonometria: le funzioni trigonometriche dipendono solo dagli angoli, non dalla dimensione del triangolo.",
    studyTips:
      "Per verificare la similitudine tra triangoli, controlla prima gli angoli (più semplice) poi i lati. Usa il rapporto di similitudine k impostando proporzioni tra i lati corrispondenti. Per il teorema di Talete, disegna sempre la figura: vedi subito quali segmenti sono proporzionali. Ricorda le relazioni tra aree (k²) e volumi (k³) — compaiono spesso nei problemi.",
  },
  "mat-21": {
    explain:
      "La trigonometria studia le relazioni tra angoli e lati nei triangoli. Nel triangolo rettangolo si definiscono tre funzioni: seno (sin) = cateto opposto / ipotenusa, coseno (cos) = cateto adiacente / ipotenusa, tangente (tan) = cateto opposto / cateto adiacente. Queste funzioni si memorizzano con la sigla SOH-CAH-TOA. Se conosci un angolo e un lato di un triangolo rettangolo, puoi trovare tutti gli altri.",
    deepen:
      "Le identità trigonometriche fondamentali: sin²(α)+cos²(α)=1, tan(α)=sin(α)/cos(α). I valori notevoli da memorizzare: sin(30°)=1/2, sin(45°)=√2/2, sin(60°)=√3/2, cos(30°)=√3/2, cos(45°)=√2/2, cos(60°)=1/2. Le formule per triangoli qualsiasi: la legge dei seni (a/sin A = b/sin B = c/sin C) e la legge dei coseni (c²=a²+b²−2ab·cos C). Le funzioni trigonometriche si estendono a tutti gli angoli tramite il cerchio unitario.",
    studyTips:
      "Memorizza i valori notevoli costruendo la tabella di sin e cos per 0°, 30°, 45°, 60°, 90°. Per i problemi pratici (angoli di elevazione/depressione, altezze inaccessibili), disegna sempre uno schema con il triangolo rettangolo e identifica quale funzione usare con SOH-CAH-TOA. Esercitati sia con angoli in gradi che in radianti (π rad = 180°).",
  },
  "mat-22": {
    explain:
      "I solidi geometrici sono figure tridimensionali. I principali sono: cubo (6 facce quadrate uguali), parallelepipedo (6 facce rettangolari), prisma (due basi poligonali parallele e facce laterali rettangolari), piramide (una base poligonale e facce triangolari che si incontrano in un vertice), cilindro, cono e sfera. Ogni solido ha formule per il volume e per la superficie totale (somma delle aree di tutte le facce).",
    deepen:
      "Formule fondamentali: cubo (V=a³, S=6a²), cilindro (V=πr²h, S=2πrh+2πr²), cono (V=πr²h/3, S=πrl+πr², dove l=√(r²+h²) è la generatrice), sfera (V=4πr³/3, S=4πr²), piramide (V=A_base × h/3). Il teorema di Eulero per i poliedri convessi: F+V−E=2 (facce+vertici−spigoli=2). I solidi di Platone (tetraedro, cubo, ottaedro, dodecaedro, icosaedro) sono gli unici cinque poliedri regolari convessi.",
    studyTips:
      "Crea schede per ogni solido con disegno, formula del volume e della superficie. Per la sfera e il cono, il fattore 1/3 e 4/3 nelle formule del volume si ricordano facilmente associandole: la sfera 'pesa' 4/3 di un cono equivalente. Per i problemi di sezione trasversale, visualizza il solido 'tagliato' e studia la figura piana che si ottiene.",
  },
  "mat-23": {
    explain:
      "La probabilità misura quanto è probabile che un evento accada. Si calcola come: P(evento) = casi favorevoli / casi totali. Il valore va da 0 (impossibile) a 1 (certo). Ad esempio, tirando un dado, la probabilità di ottenere 3 è 1/6 ≈ 0,17 (17%). La statistica di base raccoglie e organizza dati numerici. Una media si calcola sommando tutti i valori e dividendo per quanti sono.",
    deepen:
      "Nella probabilità classica si assume che tutti gli eventi elementari siano equiprobabili. La probabilità della somma di eventi mutuamente esclusivi: P(A∪B)=P(A)+P(B). La probabilità del prodotto di eventi indipendenti: P(A∩B)=P(A)×P(B). La probabilità condizionata P(A|B)=P(A∩B)/P(B) ('probabilità di A dato B'). Le principali misure statistiche: media aritmetica, mediana (valore centrale), moda (valore più frequente), varianza e deviazione standard (misure della dispersione dei dati).",
    studyTips:
      "Per i problemi di probabilità, disegna lo spazio campionario (tutti i possibili esiti) prima di contare i casi favorevoli. Distingui sempre tra eventi indipendenti (si moltiplica) e mutuamente esclusivi (si addiziona). Per la statistica, memorizza le tre medie (aritmetica, mediana, moda) con esempi numerici concreti: capire la differenza è fondamentale per interpretare i dati.",
  },
  "mat-24": {
    explain:
      "La statistica descrittiva organizza e riassume grandi quantità di dati. I dati si raccolgono in tabelle di frequenza, poi si rappresentano con grafici: istogramma (per dati continui), diagramma a barre (per dati discreti), diagramma a torta (per percentuali), diagramma a linee (per dati nel tempo). Le misure di posizione (media, mediana, moda) descrivono il centro dei dati, le misure di variabilità (campo di variazione, varianza, deviazione standard) descrivono quanto i dati sono dispersi.",
    deepen:
      "La frequenza assoluta è il conteggio di quante volte appare un valore; la frequenza relativa è il rapporto sulla frequenza totale; la frequenza percentuale è la relativa per 100. La varianza è la media dei quadrati delle deviazioni dalla media: σ²=Σ(xᵢ−x̄)²/n. La deviazione standard σ=√(varianza) ha la stessa unità di misura dei dati ed è la misura di dispersione più usata. L'indice di correlazione di Pearson misura la relazione lineare tra due variabili (da −1 a +1).",
    studyTips:
      "Impara a costruire una tabella di frequenza partendo da un insieme di dati grezzi: raggruppa i dati, conta le frequenze, calcola le frequenze relative. Scegli il grafico più adatto in base al tipo di dati: barre per categorie, linee per serie temporali, istogramma per distribuzione continua. Per la deviazione standard, ricorda che un valore basso significa dati molto concentrati intorno alla media, uno alto indica molta dispersione.",
  },
  "mat-25": {
    explain:
      "Una successione numerica è una lista ordinata di numeri costruita seguendo una regola. Ad esempio: 2, 4, 6, 8, 10,… (si somma 2 ogni volta). Una progressione aritmetica aggiunge sempre lo stesso numero (ragione). Una progressione geometrica moltiplica sempre per lo stesso numero (ragione). Conoscendo la regola puoi trovare qualsiasi termine della successione senza calcolare tutti i precedenti.",
    deepen:
      "In una progressione aritmetica con primo termine a₁ e ragione d: l'n-esimo termine è aₙ=a₁+(n−1)d, la somma dei primi n termini è Sₙ=n(a₁+aₙ)/2. In una progressione geometrica con primo termine a₁ e ragione q: aₙ=a₁×qⁿ⁻¹, la somma Sₙ=a₁(1−qⁿ)/(1−q) per q≠1. La successione di Fibonacci (1,1,2,3,5,8,13,21…) si ottiene sommando i due termini precedenti ed è collegata alla sezione aurea φ≈1,618. Le successioni sono il punto di partenza per il calcolo dei limiti.",
    studyTips:
      "Distingui subito se una successione è aritmetica (controlla se la differenza tra termini consecutivi è costante) o geometrica (controlla se il rapporto è costante). Memorizza le due formule (termine generale e somma) per ciascun tipo. Per le successioni più complesse, costruisci una tabella con n, aₙ e la regola — aiuta a capire il pattern prima di generalizzare.",
  },
  "mat-26": {
    explain:
      "I numeri complessi estendono i numeri reali introducendo l'unità immaginaria i, definita come i² = −1. Un numero complesso ha la forma a + bi, dove a è la parte reale e b è la parte immaginaria. Operazioni: si sommano le parti reali tra loro e le parti immaginarie tra loro. Si moltiplicano usando la distributiva ricordando che i²=−1. Servono per risolvere equazioni come x²+1=0, che non ha soluzioni reali.",
    deepen:
      "I numeri complessi formano il campo ℂ. Il coniugato di z=a+bi è z̄=a−bi; il modulo è |z|=√(a²+b²). La rappresentazione nel piano di Gauss associa il numero a+bi al punto (a,b). La forma trigonometrica (o polare) è z=r(cos θ+i sin θ) con r=|z|. La formula di De Moivre: zⁿ = rⁿ(cos nθ + i sin nθ). Il teorema fondamentale dell'algebra afferma che ogni polinomio di grado n in ℂ ha esattamente n radici (contate con molteplicità).",
    studyTips:
      "Ricorda sempre che i²=−1, i³=−i, i⁴=1 — le potenze di i sono cicliche con periodo 4. Per la moltiplicazione, usa la distributiva e sostituisci i²=−1 alla fine. Visualizza i numeri complessi come vettori nel piano di Gauss: modulo è la lunghezza, argomento è l'angolo. Per la forma polare, esercitati a passare dalla forma algebrica a quella trigonometrica e viceversa.",
  },
  "mat-27": {
    explain:
      "Una trasformazione geometrica è un'operazione che sposta o modifica una figura nel piano. Le trasformazioni principali sono: traslazione (sposta senza ruotare, di un vettore), rotazione (ruota intorno a un punto fisso), riflessione (specchia rispetto a una retta), omotetia (ingrandisce o riduce mantenendo la forma). Le trasformazioni che conservano le distanze si chiamano isometrie.",
    deepen:
      "Le isometrie (distanze e angoli invariati) sono: traslazione, rotazione, riflessione e loro composizioni. La simmetria assiale è una riflessione rispetto a un asse; la simmetria centrale è una rotazione di 180° intorno a un punto. L'omotetia di centro O e rapporto k manda ogni punto P nel punto P' tale che OP'=k·OP. La composizione di due riflessioni rispetto a rette parallele è una traslazione; rispetto a rette incidenti è una rotazione. Le trasformazioni si descrivono analiticamente con formule sulle coordinate (x', y').",
    studyTips:
      "Per ogni trasformazione, impara sia la descrizione geometrica (cosa fa alla figura) sia la formula analitica (come cambiano le coordinate). Disegna sempre la figura originale e quella trasformata sullo stesso piano cartesiano. Per la riflessione rispetto agli assi, memorizza le regole: rispetto all'asse x cambia segno a y, rispetto all'asse y cambia segno a x, rispetto all'origine cambiano entrambi.",
  },
  "mat-28": {
    explain:
      "Un vettore nel piano è una grandezza che ha sia una misura (modulo) sia una direzione e un verso. Si rappresenta come una freccia. Due vettori si sommano con la regola del parallelogrammo (o 'testa a coda'). Un vettore si può moltiplicare per un numero (scalare): se il numero è maggiore di 1 si allunga, se è tra 0 e 1 si accorcia, se è negativo si inverte il verso. I vettori si usano in fisica per forze, velocità e spostamenti.",
    deepen:
      "Le coordinate del vettore v̄=(x,y) rappresentano le componenti orizzontale e verticale. Il modulo è |v̄|=√(x²+y²). La somma vettoriale componente per componente: (x₁,y₁)+(x₂,y₂)=(x₁+x₂, y₁+y₂). Il prodotto scalare v̄·ū=x₁x₂+y₁y₂=|v̄||ū|cos θ, dove θ è l'angolo tra i vettori: è zero se i vettori sono perpendicolari. I vettori formano uno spazio vettoriale con le operazioni di somma e prodotto scalare, struttura fondamentale dell'algebra lineare.",
    studyTips:
      "Associa sempre un vettore alla sua freccia nel piano e alle sue componenti (x,y): passa continuamente da una rappresentazione all'altra. Per la somma, usa il metodo 'testa a coda' graficamente e poi verifica con le componenti. Ricorda che il prodotto scalare è uno scalare (un numero), non un vettore. Studia il collegamento con la fisica: ogni legge vettoriale della fisica usa queste regole matematiche.",
  },
  "mat-29": {
    explain:
      "Le coniche sono curve che si ottengono intersecando un cono con un piano: a seconda dell'angolo di taglio si ottiene una circonferenza, un'ellisse, una parabola o un'iperbole. La parabola ha equazione y=ax²+bx+c e il suo grafico è la curva a 'U'. L'ellisse ha la forma di un ovale. L'iperbole è formata da due rami separati. Ognuna ha proprietà geometriche importanti legate a punti speciali chiamati fuochi.",
    deepen:
      "Le equazioni canoniche: circonferenza (x−a)²+(y−b)²=r², ellisse x²/a²+y²/b²=1 (semiassi a e b), parabola y=ax²+bx+c con vertice V=(−b/2a, f(−b/2a)), iperbole x²/a²−y²/b²=1 con asintoti y=±(b/a)x. Ogni conica ha una definizione come luogo geometrico: la parabola è il luogo dei punti equidistanti dal fuoco e dalla direttrice; l'ellisse è il luogo dei punti la cui somma delle distanze dai due fuochi è costante; l'iperbole è il luogo dei punti la cui differenza delle distanze dai fuochi è costante.",
    studyTips:
      "Studia le quattro coniche in parallelo: impara a riconoscere dall'equazione quale tipo di conica è (circonferenza: coefficienti uguali di x² e y², parabola: solo una variabile al quadrato, ellisse: coefficienti diversi e stesso segno, iperbole: segni opposti). Memorizza le equazioni canoniche e impara a trovare vertice, fuochi e asintoti da ciascuna. Disegna sempre il grafico di ogni conica che studi.",
  },
  "mat-30": {
    explain:
      "L'analisi matematica studia le funzioni continue e i cambiamenti graduali. Il concetto chiave è il limite: il limite di f(x) per x→a è il valore a cui si avvicina f(x) quando x si avvicina ad a. La derivata di una funzione misura quanto velocemente cambia: geometricamente è la pendenza della retta tangente al grafico. L'integrale misura l'area sotto il grafico di una funzione. Questi strumenti si usano in fisica, ingegneria ed economia.",
    deepen:
      "Il limite si calcola con tecniche specifiche: limite diretto, forme indeterminate (0/0, ∞/∞, ecc.) risolte con la regola di de l'Hôpital o con manipolazioni algebriche, limiti notevoli (lim sin(x)/x = 1 per x→0). La derivata si calcola con regole: D(xⁿ)=nxⁿ⁻¹, D(sin x)=cos x, D(eˣ)=eˣ, D(ln x)=1/x, più le regole di derivazione (somma, prodotto, quoziente, funzione composta). Il teorema fondamentale del calcolo integrale collega derivata e integrale: la derivata dell'integrale è la funzione originale.",
    studyTips:
      "Per i limiti, impara prima a riconoscere le forme indeterminate (0/0, ∞/∞, ∞−∞, 0×∞). Memorizza le regole di derivazione come formule di base da applicare meccanicamente. Associa sempre la derivata al concetto fisico di velocità istantanea e l'integrale all'area: questo rende i calcoli molto più intuitivi. Studia gli asintoti di una funzione usando i limiti: è un'applicazione concreta e frequente nelle verifiche.",
  },
  // mat-31 through mat-70 — from partial file
  ...matematica31_70,
};

/**
 * Topic-specific responses for Storia.
 * Keys are topic IDs (st-01 … st-70).
 */
export const STORIA_RESPONSES: Record<string, TopicResponses> = {
  "st-01": {
    explain:
      "La Preistoria è il lunghissimo periodo che va dalla comparsa dell'uomo fino all'invenzione della scrittura (circa 3500 a.C.). Gli esseri umani primitivi vivevano in piccoli gruppi, cacciavano animali e raccoglievano piante selvatiche. Col tempo impararono a usare strumenti di pietra, poi a coltivare la terra e ad allevare animali — questa trasformazione si chiama Rivoluzione Neolitica. Le prime civiltà nacquero vicino ai grandi fiumi perché l'acqua rendeva fertile la terra.",
    deepen:
      "La Preistoria si divide in: Paleolitico (pietra scheggiata, caccia e raccolta), Mesolitico (transizione) e Neolitico (pietra levigata, agricoltura, allevamento, ceramica, villaggi stabili). L'Homo sapiens sapiens comparve in Africa circa 200.000 anni fa e si diffuse in tutto il mondo sostituendo le specie precedenti come l'Homo neanderthalensis. La Rivoluzione Neolitica (10.000–5.000 a.C.) portò alla sedentarizzazione, all'accumulazione di surplus alimentare, alla specializzazione del lavoro e alle prime forme di organizzazione sociale gerarchica. Le prime civiltà urbane sorsero in Mesopotamia e nella valle dell'Indo attorno al 3500–3000 a.C.",
    studyTips:
      "Crea una linea del tempo con i periodi della Preistoria e le principali innovazioni tecnologiche. Associa ogni periodo a uno strumento simbolico (selce scheggiata → Paleolitico; vaso di ceramica → Neolitico). Studia la Rivoluzione Neolitica come punto di svolta: comprenderla bene ti aiuta a capire tutte le civiltà successive.",
  },
  "st-02": {
    explain:
      "La Mesopotamia era la regione tra i fiumi Tigri ed Eufrate (oggi Iraq). Qui nacquero alcune delle prime civiltà umane: i Sumeri, gli Accadi, i Babilonesi e gli Assiri. I Sumeri inventarono la scrittura cuneiforme e svilupparono le prime città-stato. Il re Hammurabi di Babilonia scrisse uno dei primi codici di leggi della storia. Le grandi costruzioni religiose si chiamavano ziggurat.",
    deepen:
      "La civiltà sumerica (4000–2000 a.C.) ci ha lasciato la scrittura cuneiforme, il sistema sessagesimale (base 60, da cui derivano i 60 minuti e i 360 gradi), le prime opere letterarie (l'Epopea di Gilgamesh) e un sistema giuridico avanzato. Il Codice di Hammurabi (1754 a.C.) conteneva 282 leggi incise su una stele, già organizzate per categorie (commercio, famiglia, proprietà, lavoro). Gli Assiri costruirono il primo grande impero militare della storia, con un esercito professionale e un sistema di province governate da funzionari reali. La caduta di Babilonia nel 539 a.C. ad opera dei Persiani pose fine all'autonomia mesopotamica.",
    studyTips:
      "Studia le civiltà mesopotamiche in ordine cronologico: Sumeri → Accadi → Babilonesi → Assiri. Per il Codice di Hammurabi, impara il principio del taglione ('occhio per occhio') come rivoluzione giuridica — era un limite alla vendetta privata. Disegna una mappa della regione con i fiumi Tigri ed Eufrate per orientarti geograficamente.",
  },
  "st-03": {
    explain:
      "L'antico Egitto si sviluppò lungo il fiume Nilo, in Africa settentrionale. Il Nilo esondava ogni anno fertilizzando la terra e rendendo possibile l'agricoltura. L'Egitto era governato dal faraone, considerato un dio vivente. I faraoni costruirono le piramidi come tombe monumentali. Gli Egizi svilupparono la scrittura geroglifica, la matematica e l'astronomia. La civiltà egizia durò circa 3000 anni.",
    deepen:
      "La storia egizia si divide in tre periodi principali: Antico Regno (piramidi, 2700–2200 a.C.), Medio Regno (espansione commerciale, 2050–1650 a.C.) e Nuovo Regno (massima potenza militare, 1550–1070 a.C.). Il faraone era al vertice di una gerarchia complessa: sacerdoti, scribi, funzionari, artigiani, contadini. La religione egizia era politeista con divinità come Ra (sole), Osiride (morte e resurrezione) e Iside (maternità). La mummificazione serviva a preservare il corpo per la vita nell'aldilà. La stele di Rosetta (1799) permise a Champollion di decifrare i geroglifici nel 1822.",
    studyTips:
      "Studia la struttura sociale egizia come piramide (letterale e metaforica) con il faraone in cima. Associa le tre grandi piramidi di Giza ai faraoni Cheope, Chefren e Micerino. Ricorda la stele di Rosetta come chiave per comprendere la scrittura egizia — è un ottimo esempio di come la storia si 'decifra'.",
  },
  "st-04": {
    explain:
      "La Grecia Antica non era un unico stato ma un insieme di città-stato indipendenti chiamate polis. Le più importanti erano Atene e Sparta. Atene è famosa per aver inventato la democrazia — il governo del popolo. Sparta era invece una città militare dove tutti i cittadini maschi diventavano guerrieri. I Greci ci hanno lasciato enormi contributi in filosofia, matematica, teatro, arte e politica.",
    deepen:
      "La polis greca aveva una struttura sociale precisa: cittadini (con diritti politici), donne (senza diritti politici), meteci (stranieri residenti) e schiavi. La democrazia ateniese fu istituita da Clistene (508 a.C.) e perfezionata da Pericle (V sec. a.C.): i cittadini maschi liberi votavano nell'assemblea (ekklesia). Le guerre persiane (490 a.C., battaglia di Maratona; 480 a.C., battaglia delle Termopili e di Salamina) unirono le poleis greche contro l'invasore persiano. La guerra del Peloponneso (431–404 a.C.) tra Atene e Sparta indebolì entrambe, aprendo la strada alla conquista macedone di Alessandro Magno.",
    studyTips:
      "Distingui chiaramente Atene (democrazia, cultura, commercio) da Sparta (oligarchia militare, austerità). Studia le guerre persiane come momento di unità greca, poi la guerra del Peloponneso come momento di frattura. Impara le date fondamentali: 490 a.C. (Maratona), 480 a.C. (Termopili), 338 a.C. (Cheronea, fine indipendenza greca).",
  },
  "st-05": {
    explain:
      "L'Impero Romano fu il più grande e potente della storia antica. Roma nacque come piccola città sul fiume Tevere nel 753 a.C. (secondo la tradizione). Dopo secoli di espansione, Roma controllò tutto il mondo mediterraneo. Prima fu una Repubblica (governata dal Senato), poi un Impero guidato dagli imperatori. L'Impero Romano d'Occidente cadde nel 476 d.C. con la deposizione dell'ultimo imperatore Romolo Augustolo.",
    deepen:
      "La storia di Roma si divide in: Monarchia (753–509 a.C.), Repubblica (509–27 a.C.) e Impero (27 a.C.–476 d.C. per l'Occidente; 1453 d.C. per l'Oriente). Durante la Repubblica, il potere era diviso tra Senato, consoli e tribuni della plebe. Le Guerre Puniche (264–146 a.C.) contro Cartagine — guidata da Annibale — furono fondamentali per il dominio del Mediterraneo. La fine della Repubblica fu segnata dalle guerre civili tra Cesare e Pompeo, dall'assassinio di Cesare nel 44 a.C. e dalla vittoria di Ottaviano su Marco Antonio (31 a.C.), che divenne Augusto, primo imperatore. Il diritto romano rimane la base dei sistemi giuridici occidentali.",
    studyTips:
      "Studia la storia romana per fasi (Monarchia → Repubblica → Impero) e impara le date chiave di ogni transizione. Per la Repubblica, comprendi il sistema delle magistrature (consoli, pretori, censori, tribuni). Per l'Impero, concentrati su Augusto come modello e poi studia i principali imperatori (Nerone, Traiano, Costantino). La caduta del 476 d.C. è fondamentale per capire il Medioevo.",
  },
  "st-06": {
    explain:
      "Il Medioevo è il periodo storico tra la caduta dell'Impero Romano d'Occidente (476 d.C.) e la scoperta dell'America (1492) o la caduta di Costantinopoli (1453). La vita era organizzata intorno alla Chiesa cattolica, ai castelli e ai villaggi agricoli. Le persone non si spostavano quasi mai dal luogo in cui erano nate. La grande maggioranza della popolazione erano contadini che lavoravano la terra in cambio di protezione dai signori.",
    deepen:
      "Il Medioevo si divide in Alto (V–X sec.), caratterizzato da instabilità politica, invasioni barbariche e declino economico, e Basso Medioevo (XI–XV sec.), con la rinascita delle città, delle università, dei commerci e una nuova vitalità culturale. La Chiesa era la principale istituzione culturale e politica: i monasteri conservavano la cultura antica, i vescovi avevano potere temporale, il Papa contendeva l'autorità all'Imperatore (lotta per le investiture). Le crociate, la peste nera del 1348 (che uccise un terzo della popolazione europea), la nascita dei comuni italiani e la crisi del XIV secolo segnano i momenti fondamentali del periodo.",
    studyTips:
      "Distingui Alto e Basso Medioevo come due periodi molto diversi. Per il Basso Medioevo, studia la rinascita dei comuni italiani come anticipazione del Rinascimento. La peste nera del 1348 è un evento da capire bene: ebbe conseguenze demografiche, economiche, sociali e culturali enormi che prepararono la fine del Medioevo.",
  },
  "st-07": {
    explain:
      "Il sistema feudale era il modo in cui la società medievale era organizzata. Un re o signore potente concedeva terre (feudi) a nobili guerrieri (vassalli) in cambio di fedeltà e servizio militare. I vassalli a loro volta concedevano parti del feudo ad altri (subvassalli). In fondo alla piramide stavano i servi della gleba — contadini legati alla terra senza poterla lasciare. Era una società basata su obblighi reciproci tra signori e dipendenti.",
    deepen:
      "Il feudalesimo si affermò nell'Europa carolingia dopo la morte di Carlo Magno (814 d.C.) come risposta alla necessità di difesa e organizzazione locale. Il contratto feudale prevedeva: investitura (cerimonia di concessione del feudo), omaggio e giuramento di fedeltà, obbligo militare (servizio a cavallo), ospitalità al signore. I feudi erano trasmessi per via ereditaria, creando dinastie locali semi-indipendenti. Il castello era il centro economico, militare e giuridico del feudo. Il feudalesimo europeo declinò con il rinascimento delle città, la monetizzazione dell'economia e la formazione degli stati nazionali (XIII–XV sec.).",
    studyTips:
      "Disegna la piramide feudale con re → grandi vassalli → piccoli vassalli → servi della gleba. Studia il feudalesimo come sistema di scambio (terra contro fedeltà e servizio militare). Ricorda il confronto con il sistema comunale italiano: le città si liberarono dai legami feudali sviluppando un'economia mercantile.",
  },
  "st-08": {
    explain:
      "Le Crociate furono guerre religiose indette dalla Chiesa cattolica tra il 1096 e il 1291. Lo scopo principale era riconquistare la Terra Santa (Gerusalemme e i luoghi sacri del cristianesimo) dai musulmani. Partirono molte spedizioni di cavalieri, nobili e poveri da tutta Europa. La Prima Crociata (1096–1099) conquistò Gerusalemme. Nei secoli successivi le crociate fallirono progressivamente e i territori conquistati andarono perduti.",
    deepen:
      "Le principali crociate furono otto: la Prima (1096–1099) fu l'unica vera vittoria militare, con la conquista di Gerusalemme e la fondazione degli Stati crociati. La Terza Crociata (1189–1192), con Federico Barbarossa, Filippo II e Riccardo Cuor di Leone, non riconquistò Gerusalemme ma stipulò un accordo con Saladino. La Quarta Crociata (1202–1204) si concluse scandalosamente con il sacco di Costantinopoli cristiana. Le crociate ebbero effetti profondi: trasferimento di conoscenze (matematica araba, filosofia greca, medicine) dall'Islam all'Europa, sviluppo del commercio tra Occidente e Oriente, cambiamento del ruolo dei comuni e delle repubbliche marinare italiane (Venezia, Genova, Pisa).",
    studyTips:
      "Studia le prime quattro crociate come le più importanti. Per ogni crociata, ricorda l'obiettivo, il risultato e i protagonisti principali. Il contrasto Prima Crociata (successo) vs Quarta Crociata (sacco di Costantinopoli) è frequente nelle verifiche. Sottolinea sempre le conseguenze culturali ed economiche: le crociate non furono solo battaglie.",
  },
  "st-09": {
    explain:
      "Il Rinascimento fu un grande movimento culturale nato in Italia tra il XIV e il XV secolo, poi diffusosi in Europa. Il termine significa 'rinascita' della cultura classica greca e romana. Si valorizzava l'essere umano e la sua capacità di comprendere e trasformare il mondo — questa visione si chiama Umanesimo. Fiorì in città come Firenze, Venezia e Roma, grazie al mecenatismo dei signori e delle famiglie ricche come i Medici.",
    deepen:
      "Il Rinascimento si affermò in Italia per ragioni strutturali: la ricchezza delle città-stato, la presenza di università e botteghe artigianali, il contatto con la cultura bizantina (dopo il 1453), il mecenatismo delle corti. I protagonisti furono: Brunelleschi (architettura), Donatello (scultura), Leonardo da Vinci (pittura, scienza, ingegneria), Michelangelo (pittura, scultura), Raffaello (pittura). In letteratura: Petrarca e Boccaccio come precursori, poi Ariosto, Machiavelli, Castiglione. La stampa di Gutenberg (1455) fu fondamentale per la diffusione delle idee rinascimentali in Europa. Il Rinascimento si divide in Quattrocento (prima fase, fiorentina) e Cinquecento (piena maturità, internazionale).",
    studyTips:
      "Studia il Rinascimento come incontro tra arte, scienza e filosofia — non come semplice movimento artistico. Impara i tre grandi artisti del Rinascimento maturo (Leonardo, Michelangelo, Raffaello) con almeno un'opera ciascuno. Il ruolo dei Medici come mecenati è fondamentale: Firenze divenne il centro della cultura europea anche grazie ai loro finanziamenti.",
  },
  "st-10": {
    explain:
      "Le scoperte geografiche furono grandi viaggi di esplorazione compiuti dagli europei tra il 1400 e il 1600. I portoghesi esplorarono la costa africana e raggiunsero l'India navigando intorno all'Africa. Cristoforo Colombo, per conto della Spagna, arrivò in America nel 1492 cercando una via verso l'Oriente. Ferdinando Magellano guidò la prima circumnavigazione del globo (1519–1522). Queste scoperte cambiarono per sempre la storia del mondo.",
    deepen:
      "Le motivazioni delle scoperte geografiche erano molteplici: ricerca di nuove vie commerciali verso le spezie (la via terrestre era bloccata dagli Ottomani dopo il 1453), ricchezze minerarie, conversione al cristianesimo, spirito di avventura. I portoghesi (Enrico il Navigatore, Bartolomeu Dias, Vasco da Gama) aprirono la rotta africana verso l'India. Gli spagnoli (Colombo, Cortés, Pizarro) conquistarono le Americhe con conseguenze devastanti per le popolazioni indigene (epidemie, schiavitù, distruzione delle civiltà azteca e inca). Lo scambio colombiano introdusse in Europa mais, patate, pomodori, tabacco; portò in America cavalli, bovini e malattie contro cui gli indigeni non avevano immunità.",
    studyTips:
      "Studia le scoperte geografiche dividendole per paese: Portogallo (Africa e India) e Spagna (America). Impara le date chiave: 1488 (Dias doppia il Capo di Buona Speranza), 1492 (Colombo in America), 1498 (Vasco da Gama in India), 1519–22 (Magellano). Non dimenticare le conseguenze per le popolazioni americane: spesso dimenticate nelle interrogazioni.",
  },
  "st-11": {
    explain:
      "La Riforma Protestante fu un movimento religioso iniziato nel 1517 da Martin Lutero, un monaco tedesco. Lutero criticò la corruzione della Chiesa cattolica e soprattutto la vendita delle indulgenze (perdono dei peccati in cambio di denaro). Affisse le sue 95 tesi al portale di una chiesa a Wittenberg. La Riforma portò alla nascita di nuove Chiese cristiane (luterana, calvinista, anglicana) separate da Roma. L'Europa si divise religiosamente.",
    deepen:
      "Martin Lutero affermò che la salvezza si ottiene per fede sola (sola fide), non per le opere o i sacramenti. Calvino sviluppò la dottrina della predestinazione (Dio ha già deciso chi si salverà). In Inghilterra, Enrico VIII creò la Chiesa anglicana per ragioni politiche (voleva divorziare). La risposta cattolica fu la Controriforma: il Concilio di Trento (1545–1563) rinnovò la dottrina cattolica, nacque la Compagnia di Gesù (Gesuiti) fondata da Ignazio di Loyola. Le guerre di religione dilaniarono l'Europa per oltre un secolo, culminando nella Guerra dei Trent'Anni (1618–1648), chiusa dalla Pace di Westfalia.",
    studyTips:
      "Studia i tre riformatori principali: Lutero (Germania), Calvino (Svizzera/Francia), Enrico VIII (Inghilterra) con le differenze dottrinali di ciascuno. La data 1517 (le 95 tesi) è fondamentale. Non dimenticare la Controriforma cattolica: spesso dimenticata rispetto alla Riforma ma altrettanto importante per la storia europea.",
  },
  "st-12": {
    explain:
      "La Rivoluzione Scientifica fu il periodo tra il 1500 e il 1700 in cui nacque la scienza moderna. Prima di allora, le persone credevano alle spiegazioni religiose o di Aristotele. Copernico dimostrò che la Terra gira attorno al Sole (teoria eliocentrica), non il contrario. Galileo Galilei usò il telescopio per osservare il cielo e fu processato dalla Inquisizione. Newton scoprì la legge di gravità. Il metodo scientifico — osservazione, ipotesi, esperimento, conclusione — cambiò per sempre il modo di conoscere il mondo.",
    deepen:
      "La Rivoluzione Scientifica sovvertì il sistema tolemaico-aristotelico (Terra al centro, sfere celesti) con il sistema copernicano (sole al centro). Protagonisti: Copernico (teoria eliocentrica, 1543), Brahe (osservazioni precise senza telescopio), Keplero (leggi del moto planetario ellittico), Galileo (telescopio, esperimenti di caduta, metodo scientifico, processo del 1633), Newton (legge di gravità, leggi del moto, calcolo infinitesimale). La nascita delle Accademie scientifiche (Accademia dei Lincei, Royal Society) istituzionalizzò la ricerca. Francis Bacon teorizzò il metodo induttivo, Cartesio il metodo razionale-deduttivo: insieme fondarono la metodologia della scienza moderna.",
    studyTips:
      "Studia la Rivoluzione Scientifica come sequenza di scoperte collegate: Copernico → Brahe → Keplero → Galileo → Newton. La vicenda di Galileo con la Chiesa è cruciale: illustra il conflitto tra scienza e dogma religioso. Impara il metodo scientifico come procedura precisa: osservazione → ipotesi → esperimento → verifica → teoria.",
  },
  "st-13": {
    explain:
      "L'Illuminismo fu un movimento culturale e filosofico del XVIII secolo basato sulla ragione, la libertà e il progresso. Gli illuministi credevano che la ragione umana potesse risolvere tutti i problemi sociali, politici e scientifici. Le idee principali erano: libertà individuale, uguaglianza davanti alla legge, critica alla superstizione e all'assolutismo. L'Illuminismo si diffuse soprattutto in Francia con l'Encyclopédie, il grande dizionario enciclopedico curato da Diderot e d'Alembert.",
    deepen:
      "I principali filosofi illuministi furono: Locke (diritti naturali, governo consensuale), Montesquieu (separazione dei poteri: legislativo, esecutivo, giudiziario), Voltaire (libertà religiosa, critica al fanatismo), Rousseau (contratto sociale, sovranità popolare), Kant ('osa sapere!'). L'Encyclopédie (1751–1772) fu il manifesto dell'Illuminismo: raccoglieva tutte le conoscenze umane organizzate razionalmente, contestando l'autorità religiosa e politica. L'Illuminismo preparò ideologicamente le rivoluzioni americana (1776) e francese (1789) e influenzò il 'dispotismo illuminato' di monarchi come Federico II di Prussia, Giuseppe II d'Austria e Caterina di Russia.",
    studyTips:
      "Studia i filosofi illuministi abbinandoli a un'idea chiave: Montesquieu = separazione dei poteri, Rousseau = contratto sociale, Voltaire = tolleranza religiosa. L'Encyclopédie è il simbolo concreto dell'Illuminismo — ricorda il suo ruolo di diffusione del sapere. Il collegamento tra Illuminismo e Rivoluzione Francese è fondamentale e quasi sempre oggetto di verifica.",
  },
  "st-14": {
    explain:
      "La Rivoluzione Francese scoppiò nel 1789 in Francia. La società francese era divisa in tre ordini: clero (1° stato), nobiltà (2° stato) e tutto il resto del popolo (3° stato, la grande maggioranza). Il 3° stato era stanco di pagare tasse senza avere potere. La presa della Bastiglia il 14 luglio 1789 è il simbolo dell'inizio della Rivoluzione. Fu proclamata la Dichiarazione dei diritti dell'uomo e del cittadino, che affermava libertà, uguaglianza e fraternità.",
    deepen:
      "La Rivoluzione Francese ha cause molteplici: crisi finanziaria dello stato, cattivi raccolti e carestia (1788), influenza dell'Illuminismo, esempio della Rivoluzione Americana (1776). Le fasi principali: Monarchia Costituzionale (1789–1792), Prima Repubblica e Convenzione (1792–1795), Regime del Terrore guidato da Robespierre (1793–1794, oltre 17.000 esecuzioni), Direttorio (1795–1799). Luigi XVI e Maria Antonietta furono ghigliottinati nel 1793. La Rivoluzione diffuse in Europa i principi di sovranità popolare, uguaglianza giuridica e laicità dello stato. Aprì la strada alla dittatura di Napoleone Bonaparte.",
    studyTips:
      "Studia le fasi della Rivoluzione in ordine cronologico con i protagonisti di ciascuna. La Dichiarazione dei diritti dell'uomo è un documento fondamentale: studia i principi chiave. Il Regime del Terrore è spesso oggetto di domande: capisci perché accadde (guerra esterna + divisioni interne) prima di giudicarlo moralmente.",
  },
  "st-15": {
    explain:
      "Napoleone Bonaparte fu un generale corso che salì al potere in Francia nel 1799 con un colpo di stato. Diventò prima Console, poi Imperatore nel 1804. Conquistò gran parte d'Europa con le sue campagne militari vittoriose. Napoleone introdusse il Codice Napoleonico — un sistema di leggi moderno basato sull'uguaglianza davanti alla legge. Fu sconfitto definitivamente a Waterloo nel 1815 e morì in esilio sull'isola di Sant'Elena.",
    deepen:
      "L'età napoleonica (1799–1815) trasformò l'Europa: il Codice Napoleonico (1804) abolì i privilegi feudali, garantì la proprietà privata, l'uguaglianza giuridica e la libertà di coscienza — e rimane la base dei sistemi giuridici di molti paesi. Napoleone vinse le battaglie di Marengo (1800), Austerlitz (1805) e Jena (1806), ma fallì nella campagna di Russia (1812, oltre 400.000 morti francesi). Il Blocco Continentale contro l'Inghilterra indebolì le economie alleate. La coalizione di Russia, Prussia, Austria e Inghilterra lo sconfisse a Lipsia (1813) e poi a Waterloo (1815). La sua figura è ambivalente: portatore di idee rivoluzionarie e allo stesso tempo dittatore imperialista.",
    studyTips:
      "Studia Napoleone come figura contraddittoria: liberatore e oppressore insieme. Il Codice Napoleonico è il suo lascito più duraturo — impara i principi fondamentali. Le date cruciali: 1799 (18 brumaio, presa del potere), 1804 (incoronazione imperatore), 1812 (campagna di Russia), 1815 (Waterloo). Il collegamento con il Risorgimento italiano è importante: le idee napoleoniche influenzarono i patrioti italiani.",
  },
  "st-16": {
    explain:
      "Dopo la sconfitta di Napoleone, le potenze europee si riunirono al Congresso di Vienna (1814–1815) per ridisegnare i confini dell'Europa e ristabilire l'ordine monarchico. I principali protagonisti furono Austria, Prussia, Russia, Inghilterra e Francia. Il principe austriaco Metternich fu il grande protagonista. Il Congresso restaurò le monarchie tradizionali e cercò di cancellare le idee rivoluzionarie francesi, creando la cosiddetta 'Santa Alleanza'.",
    deepen:
      "Il Congresso di Vienna si basò su tre principi: legittimità (restituzione del potere alle dinastie tradizionali), equilibrio (nessuna potenza deve dominare l'Europa) e restaurazione (tornare all'ordine pre-rivoluzionario). Metternich costruì un sistema di sorveglianza e censura per reprimere i movimenti liberali e nazionalisti emergenti. La Santa Alleanza (Austria, Prussia, Russia) intervenne militarmente per soffocare le rivoluzioni nei vari paesi. Nonostante la restaurazione, le idee rivoluzionarie sopravvissero e alimentarono i moti del 1820–21, del 1830 e del 1848 (la 'Primavera dei Popoli'). L'Italia rimase divisa in sette stati, con l'Austria dominante nella penisola.",
    studyTips:
      "Studia il Congresso di Vienna come risposta conservatrice alla Rivoluzione Francese. I tre principi (legittimità, equilibrio, restaurazione) sono quasi sempre oggetto di domande. L'Italia al Congresso di Vienna: ricorda chi controllava cosa (Austria = Lombardia-Venezia, Papa = Stato della Chiesa, Borbone = Regno delle Due Sicilie). Il fallimento della restaurazione è evidente nei moti rivoluzionari degli anni successivi.",
  },
  "st-17": {
    explain:
      "Il Risorgimento fu il movimento politico e culturale per l'unificazione e l'indipendenza d'Italia nel XIX secolo. L'Italia era divisa in molti stati piccoli, in gran parte controllati dall'Austria. I patrioti italiani volevano creare un unico stato nazionale. Le figure principali erano: Giuseppe Mazzini (che voleva una repubblica democratica), Camillo di Cavour (che puntava su un regno costituzionale guidato dal Piemonte) e Giuseppe Garibaldi (il grande comandante militare che conquistò il Sud Italia).",
    deepen:
      "Il Risorgimento si sviluppò su più fronti: culturale (letteratura e arte patriottiche), politico (partiti e giornali clandestini), militare (insurrezioni e guerre). I moti del 1820–21, 1830 e 1848 fallirono ma prepararono il terreno. Mazzini fondò la Giovine Italia (1831) per diffondere il nazionalismo repubblicano. Cavour modernizzò il Piemonte e costruì alleanze internazionali (accordo con la Francia di Napoleone III, 1858 — Patto di Plombières). La Prima Guerra d'Indipendenza (1848–49) fallì. La Seconda (1859) con l'aiuto francese permise l'annessione di Lombardia. La Spedizione dei Mille di Garibaldi (1860) conquistò il Sud. Il 17 marzo 1861 fu proclamato il Regno d'Italia con Vittorio Emanuele II re.",
    studyTips:
      "Studia i tre grandi protagonisti del Risorgimento con le loro diverse visioni: Mazzini (repubblica), Cavour (monarchia costituzionale), Garibaldi (pragmatico, si adattò alla monarchia). Le date chiave: 1848 (moti, Prima Guerra d'Indipendenza), 1859 (Seconda Guerra), 1860 (Spedizione dei Mille), 1861 (proclamazione del Regno d'Italia). La differenza tra le visioni di Mazzini e Cavour è un classico delle interrogazioni.",
  },
  "st-18": {
    explain:
      "L'unificazione d'Italia fu completata nel 1861 con la proclamazione del Regno d'Italia, anche se mancavano ancora Roma (annessa nel 1870) e Venezia (annessa nel 1866). Il nuovo stato italiano aveva problemi enormi: la maggior parte della popolazione era analfabeta, l'economia del Sud era molto più arretrata del Nord, e c'era un profondo divario culturale tra le diverse regioni. Il Piemonte divenne il modello per le istituzioni del nuovo stato.",
    deepen:
      "L'Italia unita nacque con seri squilibri strutturali: il 'problema meridionale' (il Sud agricolo e povero integrato forzatamente con il Nord industriale) generò la grande emigrazione di fine Ottocento e il brigantaggio (resistenza armata nel Sud). La 'questione romana' — il contrasto tra il nuovo stato laico e il Papa, spogliato dei suoi territori nel 1870 — creò una frattura tra Stato e Chiesa che durò fino ai Patti Lateranensi del 1929. La Destra Storica governò fino al 1876, poi la Sinistra Storica con Depretis e poi Crispi. La fine del Risorgimento fu segnata anche dal problema dell'irredentismo (Trento e Trieste, ancora austriache).",
    studyTips:
      "Studia l'unificazione d'Italia distinguendo tra il processo militare (1859–1870) e i problemi del nuovo stato (divario Nord-Sud, questione romana, analfabetismo). Le date dei completamenti territoriali: 1866 (Veneto), 1870 (Roma). La 'questione meridionale' è un tema attualissimo — capirne le origini storiche aiuta a comprendere l'Italia contemporanea.",
  },
  "st-19": {
    explain:
      "La Rivoluzione Industriale fu il grande cambiamento economico e sociale avvenuto tra il 1760 e il 1850, iniziato in Inghilterra. Le macchine sostituirono il lavoro manuale in molte attività. La macchina a vapore di James Watt permetteva di far muovere fabbriche e treni. Milioni di persone si trasferirono dalle campagne alle città per lavorare nelle fabbriche. Le condizioni di lavoro erano spesso terribili, soprattutto per donne e bambini.",
    deepen:
      "La Rivoluzione Industriale ebbe cause precise: abbondanza di carbone e ferro in Inghilterra, sistema bancario sviluppato, colonie come mercati e fonti di materie prime, stabilità politica e libertà commerciale. Le fasi: Prima Rivoluzione Industriale (1760–1850, carbone, vapore, tessile, ferrovie), Seconda Rivoluzione Industriale (1870–1914, acciaio, elettricità, chimica, petrolio, catena di montaggio). Le conseguenze sociali furono profonde: nascita del proletariato industriale, condizioni di lavoro disumane (16 ore/giorno, lavoro minorile), urbanizzazione caotica. Il movimento operaio e il pensiero socialista (Marx, Engels — il Manifesto del Partito Comunista, 1848) nacquero come risposta alla miseria industriale.",
    studyTips:
      "Studia la Rivoluzione Industriale come processo a due fasi (Prima e Seconda) con le loro tecnologie caratteristiche. Non limitarti alle macchine: studia soprattutto le conseguenze sociali (urbanizzazione, condizioni operaie, nascita del movimento sindacale). Il collegamento con Marx e il socialismo è fondamentale: capire la causa (miseria operaia) aiuta a capire l'effetto (pensiero socialista).",
  },
  "st-20": {
    explain:
      "L'imperialismo europeo fu l'espansione coloniale delle potenze europee in Africa, Asia e Oceania tra il 1870 e il 1914. Inghilterra, Francia, Germania, Belgio, Italia e Portogallo si divisero il continente africano tra loro. Le motivazioni erano economiche (materie prime, mercati), politiche (potenza e prestigio nazionale) e culturali (la convinzione di portare 'civiltà' ai popoli 'inferiori'). Le popolazioni colonizzate furono sfruttate e spesso subìrono violenze brutali.",
    deepen:
      "La Conferenza di Berlino (1884–85) regolò la spartizione dell'Africa tra le potenze europee: alla fine del XIX secolo l'80% del continente africano era sotto il controllo europeo. Le conseguenze per le popolazioni colonizzate furono devastanti: schiavitù, lavori forzati, epidemie, distruzione di culture e strutture sociali tradizionali (caso estremo: il Congo belga sotto Leopoldo II, con milioni di morti). L'imperialismo creò tensioni tra le potenze europee stesse (crisi marocchine, rivalità anglo-tedesca) che contribuirono allo scoppio della Prima Guerra Mondiale. Il pensiero colonialista fu legittimato da teorie razziste pseudo-scientifiche (darwinismo sociale).",
    studyTips:
      "Studia l'imperialismo distinguendo le cause (economiche, politiche, culturali) dalle conseguenze (per le popolazioni colonizzate e per le tensioni europee). La Conferenza di Berlino è fondamentale: mostra come l'Africa fu divisa 'sulla carta' senza considerare le popolazioni locali. Il collegamento tra imperialismo e Prima Guerra Mondiale è quasi sempre chiesto nelle verifiche.",
  },
  "st-21": {
    explain:
      "La Prima Guerra Mondiale scoppiò nel 1914 e durò fino al 1918. Fu scatenata dall'assassinio dell'arciduca Francesco Ferdinando d'Austria a Sarajevo. Si formarono due schieramenti: la Triplice Intesa (Francia, Inghilterra, Russia) contro gli Imperi Centrali (Germania, Austria-Ungheria). Fu una guerra di trincea: i soldati vivevano in buche nel terreno e si combatteva metro per metro. Morirono circa 20 milioni di persone. L'Italia entrò in guerra nel 1915 a fianco dell'Intesa.",
    deepen:
      "Le cause della Prima Guerra Mondiale sono strutturali (nazionalismo, imperialismo, corsa agli armamenti, sistema di alleanze rigide) e scatenanti (l'assassinio di Sarajevo del 28 giugno 1914). La guerra di posizione (trincee, filo spinato, gas) rese il conflitto diverso da tutti i precedenti. Sul fronte italiano, le battaglie dell'Isonzo (undici battaglie, 1915–1917) e la disfatta di Caporetto (1917) segnarono il conflitto. Gli USA entrarono in guerra nel 1917. I Trattati di pace (Versailles, 1919) umiliarono la Germania imponendo riparazioni enormi, la 'colpa di guerra' e perdite territoriali — creando le premesse per il nazismo. La fine degli Imperi austro-ungarico, ottomano e russo ridisegnò completamente la mappa dell'Europa.",
    studyTips:
      "Studia le cause della Prima Guerra Mondiale come sistema interconnesso (MAIN: Militarismo, Alleanze, Imperialismo, Nazionalismo). La guerra di trincea va compresa come shock psicologico oltre che militare. Le conseguenze del Trattato di Versailles sono fondamentali per capire la Seconda Guerra Mondiale: impara i punti principali del trattato e perché la Germania lo visse come umiliazione.",
  },
  "st-22": {
    explain:
      "Il fascismo nacque in Italia con Benito Mussolini e salì al potere nel 1922. La Seconda Guerra Mondiale fu causata dall'ascesa del nazismo in Germania con Adolf Hitler. Il fascismo e il nazismo erano ideologie autoritarie che negavano la democrazia, esaltavano la nazione o la razza e usavano la violenza contro gli oppositori. La Seconda Guerra Mondiale (1939–1945) fu il conflitto più devastante della storia umana, con circa 70 milioni di morti.",
    deepen:
      "Il fascismo italiano (1922–1943) si affermò sfruttando il malcontento post-bellico (la 'vittoria mutilata'), la paura del comunismo e la debolezza dello stato liberale. Mussolini eliminò l'opposizione, sciolse i partiti e costruì uno stato totalitario. Il nazismo tedesco (1933–1945) aveva in più la componente razzista: le leggi di Norimberga (1935) privarono gli ebrei dei diritti civili. La Seconda Guerra Mondiale iniziò con l'invasione della Polonia (1 settembre 1939). Le fasi: Blitzkrieg tedesca (1939–41), ingresso dell'URSS e degli USA (1941), svolta di Stalingrado (1943), sbarco in Normandia (6 giugno 1944), resa della Germania (8 maggio 1945) e del Giappone (settembre 1945) dopo le bombe atomiche su Hiroshima e Nagasaki.",
    studyTips:
      "Studia fascismo e nazismo come fenomeni diversi con caratteristiche comuni e differenze importanti (il razzismo biologico è specifico del nazismo). Le fasi della Seconda Guerra Mondiale: studia ogni anno del conflitto come capitolo separato. Il ruolo dell'Italia — dal fascismo alla Resistenza (1943–45) — è un tema frequente nelle interrogazioni italiane.",
  },
  "st-23": {
    explain:
      "La Shoah (in ebraico 'catastrofe') è il genocidio sistematico degli Ebrei europei compiuto dalla Germania nazista durante la Seconda Guerra Mondiale. Tra il 1941 e il 1945, i nazisti sterminarono circa 6 milioni di Ebrei nei campi di concentramento e di sterminio, come Auschwitz. Questo crimine contro l'umanità fu pianificato con grande organizzazione burocratica. Furono perseguitate anche altre minoranze: Rom, disabili, omosessuali, prigionieri politici.",
    deepen:
      "La persecuzione degli Ebrei si sviluppò per gradi: boicottaggio (1933), leggi di Norimberga (1935, discriminazione legale), Notte dei Cristalli (1938, pogrom organizzato), ghetti e deportazioni (1939–41), 'Soluzione finale' (1942, decisione alla Conferenza di Wannsee di sterminare sistematicamente tutti gli Ebrei europei). I campi di sterminio (Auschwitz-Birkenau, Treblinka, Sobibor, Belzec) erano diversi dai campi di concentramento: erano costruiti appositamente per l'assassinio di massa con gas. Circa 11 milioni di persone furono uccise in totale nel sistema concentrazionario nazista. La Shoah è considerata il punto più basso della civiltà umana del XX secolo e la sua memoria è essenziale per evitare che simili orrori si ripetano.",
    studyTips:
      "Studia la Shoah con rispetto e rigore storico: comprendi il processo graduale di deumanizzazione (dalle discriminazioni allo sterminio) e il ruolo della burocrazia e della complicità di molti. La testimonianza di Primo Levi (Se questo è un uomo) è una lettura fondamentale. Il 27 gennaio (liberazione di Auschwitz) è il Giorno della Memoria: il suo significato storico va compreso a fondo.",
  },
  "st-24": {
    explain:
      "La Guerra Fredda fu la rivalità politica, militare e ideologica tra USA e Unione Sovietica dopo la Seconda Guerra Mondiale (1947–1991). I due blocchi non si scontrarono mai direttamente in guerra (per questo 'fredda'), ma si fronteggiarono con la corsa agli armamenti nucleari, la propaganda e le guerre per procura. Il mondo si divise in due: il blocco occidentale capitalista e democratico (NATO) e il blocco orientale comunista (Patto di Varsavia).",
    deepen:
      "Le tappe principali della Guerra Fredda: Dottrina Truman (1947), Piano Marshall (1948), blocco di Berlino (1948–49), guerra di Corea (1950–53), crisi di Suez (1956), costruzione del Muro di Berlino (1961), crisi dei missili di Cuba (1962 — il momento più vicino alla guerra nucleare), guerra del Vietnam (1955–75), distensione (1970s), fase finale con Reagan e Gorbaciov. La deterrenza nucleare (MAD: Mutual Assured Destruction) impedì un conflitto diretto. La caduta del Muro di Berlino nel 1989 e la dissoluzione dell'URSS nel 1991 segnarono la fine della Guerra Fredda con la vittoria del modello occidentale.",
    studyTips:
      "Studia la Guerra Fredda come confronto su tre livelli: militare (armamenti nucleari), politico (democrazia vs comunismo) ed economico (capitalismo vs pianificazione). La crisi dei missili di Cuba (1962) è il momento più drammatico: studiala bene come caso di studio. Impara la sequenza cronologica dei momenti di tensione e distensione — la Guerra Fredda non fu sempre ugualmente intensa.",
  },
  "st-25": {
    explain:
      "La decolonizzazione fu il processo con cui le colonie africane e asiatiche conquistarono l'indipendenza dalle potenze europee dopo la Seconda Guerra Mondiale. Tra il 1945 e il 1975 decine di nuovi stati nacquero in Africa e in Asia. Alcuni paesi ottennero l'indipendenza con trattative pacifiche (come l'India con Gandhi), altri attraverso guerre di liberazione (come l'Algeria contro la Francia). La decolonizzazione creò molti stati con gravi problemi economici e politici ereditati dal colonialismo.",
    deepen:
      "Le cause della decolonizzazione: indebolimento delle potenze europee dopo la Seconda Guerra Mondiale, crescita dei movimenti nazionalisti locali, pressione degli USA e dell'URSS contrarie al colonialismo tradizionale, principio di autodeterminazione dei popoli affermato dall'ONU (1945). I modelli di decolonizzazione variano: non violenza (India, Gandhi, 1947), guerra anticoloniale (Algeria, 1954–62; Indocina, Vietnam), accordo negoziato (Africa britannica). I paesi decolonizzati si riunirono nel Movimento dei Non Allineati (Conferenza di Bandung, 1955) cercando una terza via tra USA e URSS. Il 'neocolonialismo' economico, cioè il mantenimento della dipendenza economica anche dopo l'indipendenza politica, è un problema tuttora irrisolto.",
    studyTips:
      "Studia la decolonizzazione per aree geografiche: Asia (India, Indocina), Africa subsahariana, Nord Africa (Algeria). Gandhi è la figura simbolo della non violenza: impara i principi della sua resistenza. Distingui decolonizzazione pacifica da decolonizzazione violenta e spiega perché in certi casi fu necessaria la lotta armata.",
  },
  "st-26": {
    explain:
      "Nel XX secolo l'Asia fu protagonista di grandi trasformazioni. In Cina, Mao Zedong guidò la rivoluzione comunista e nel 1949 fondò la Repubblica Popolare Cinese. In Giappone, la sconfitta nella Seconda Guerra Mondiale portò a una rapida modernizzazione economica sotto la guida americana, che fece del Giappone una delle potenze economiche mondiali. L'India ottenne l'indipendenza nel 1947 grazie alla leadership non violenta di Gandhi. Molti paesi asiatici furono teatro della Guerra Fredda (Vietnam, Corea).",
    deepen:
      "La rivoluzione cinese (1949) seguì vent'anni di guerra civile tra nazionalisti (Kuomintang, Chiang Kai-shek) e comunisti (Mao Zedong), con la parentesi della guerra contro il Giappone. La Cina maoista sperimentò il 'Grande Balzo in Avanti' (1958–62, catastrofe economica con milioni di morti di fame) e la Rivoluzione Culturale (1966–76, persecuzione degli intellettuali). La guerra di Corea (1950–53) divise la penisola in Nord comunista e Sud capitalista. La guerra del Vietnam (1955–75) si concluse con la vittoria comunista. Il 'miracolo economico' asiatico coinvolse non solo il Giappone ma anche le 'Tigri asiatiche' (Sud Corea, Taiwan, Singapore, Hong Kong). La Cina di Deng Xiaoping avviò le riforme economiche nel 1978 aprendo al mercato pur mantenendo il potere politico comunista.",
    studyTips:
      "Studia l'Asia del XX secolo per paesi: Cina (rivoluzione maoista, riforme di Deng), Giappone (sconfitta e miracolo economico), India (Gandhi e indipendenza), Corea e Vietnam (guerre della Guerra Fredda). Non cercare di studiare tutto insieme: affronta un paese alla volta con le sue date chiave. Il confronto tra la Cina maoista e la Cina di Deng Xiaoping è un ottimo modo per capire le trasformazioni del paese.",
  },
  "st-27": {
    explain:
      "L'America Latina nel XIX secolo fu teatro di grandi guerre di indipendenza dalle potenze coloniali spagnola e portoghese. Simón Bolívar liberò gran parte del Sud America dalla Spagna. Il Brasile si separò dal Portogallo nel 1822. Nel XX secolo molti paesi latinoamericani vissero dittature militari, movimenti rivoluzionari (come la Rivoluzione Cubana del 1959 guidata da Fidel Castro) e profondi conflitti sociali tra élite ricche e masse povere.",
    deepen:
      "Le guerre d'indipendenza latinoamericane (1810–1830) si svolsero in un contesto segnato dall'esempio della Rivoluzione Francese e di quella nordamericana, dall'indebolimento della Spagna di fronte a Napoleone, dalle élite creole che volevano il potere economico. I protagonisti: Simón Bolívar (Venezuela, Colombia, Bolivia), José de San Martín (Argentina, Cile, Perù), Miguel Hidalgo (Messico). Nel XX secolo, il populismo (Vargas in Brasile, Perón in Argentina) e le dittature militari degli anni '60–'80 (Pinochet in Cile, junta argentina con i 'desaparecidos') segnarono la regione. La Rivoluzione Cubana (1959) divenne simbolo della resistenza antiamericana. Il Messico con la sua rivoluzione (1910–1920) è un caso unico di rivoluzione agraria e nazionalismo.",
    studyTips:
      "Studia l'America Latina per periodi: indipendenza (XIX sec.) poi instabilità e dittature (XX sec.). Bolívar è il personaggio chiave per le indipendenze. Per il XX secolo, concentrati su Cuba (Fidel Castro, 1959) come epicentro della tensione USA-URSS in America Latina. Le dittature militari degli anni '70 sono fondamentali per capire i diritti umani come tema storico.",
  },
  "st-28": {
    explain:
      "Il Medioriente è una regione al crocevia tra Asia, Africa ed Europa, patria delle tre grandi religioni monoteiste (ebraismo, cristianesimo, islam). Nel XX secolo la regione fu teatro di grandi conflitti. La nascita dello Stato di Israele nel 1948 creò il conflitto israelo-palestinese, tuttora irrisolto. Il petrolio rese la regione strategicamente fondamentale. Paesi come l'Iran, l'Iraq e la Siria vissero rivoluzioni, dittature e guerre devastanti.",
    deepen:
      "La storia moderna del Medioriente è segnata dalla fine dell'Impero Ottomano (1918) e dalla spartizione tra Francia e Gran Bretagna (accordi Sykes-Picot, 1916). La Dichiarazione Balfour (1917) promise agli ebrei una 'casa nazionale' in Palestina. Il nazionalismo arabo, il sionismo e il petrolio (scoperto in Arabia Saudita nel 1938) determinarono la geopolitica regionale. Il conflitto arabo-israeliano (guerre del 1948, 1956, 1967, 1973) rimane irrisolto. La rivoluzione iraniana khomeinista (1979), la guerra Iran-Iraq (1980–88), la guerra del Golfo (1991), l'invasione dell'Iraq (2003) e le primavere arabe (2010–11) hanno ridisegnato continuamente la regione. Il fondamentalismo islamico e il terrorismo (Al-Qaeda, ISIS) sono prodotti di questa storia complessa.",
    studyTips:
      "Studia il Medioriente del XX secolo distinguendo tra le grandi questioni: conflitto israelo-palestinese, petrolio e geopolitica, Islam politico. La questione palestinese richiede di capire entrambe le prospettive (israeliana e palestinese) per un'analisi storica seria. Le date fondamentali: 1948 (nascita di Israele), 1967 (guerra dei Sei Giorni), 1979 (rivoluzione iraniana), 2001 (attentati dell'11 settembre).",
  },
  "st-29": {
    explain:
      "La caduta del comunismo in Europa avvenne tra il 1989 e il 1991. Il simbolo più potente fu la caduta del Muro di Berlino il 9 novembre 1989: il muro che divideva la Germania fu abbattuto dai cittadini stessi. Uno dopo l'altro, i regimi comunisti dell'Europa dell'Est crollarono senza quasi sparare un colpo. Nel 1991 l'Unione Sovietica si dissolse in 15 stati indipendenti. La Guerra Fredda finì con la vittoria del modello democratico e capitalista occidentale.",
    deepen:
      "Le cause della caduta del comunismo: crisi economica strutturale dei paesi dell'Est (incapacità di competere tecnologicamente con l'Occidente), esaurimento della legittimità ideologica, peso delle spese militari, rivolte popolari (Solidarność in Polonia con Lech Wałęsa dal 1980), riforme di Gorbaciov (glasnost = trasparenza, perestrojka = ricostruzione) che tolsero il sostegno sovietico ai regimi satelliti. La caduta del Muro aprì la via alla riunificazione tedesca (3 ottobre 1990). La dissoluzione dell'URSS fu relativamente pacifica tranne che in alcune repubbliche (guerra nel Caucaso). La Yugoslavia si dissolse invece con guerre sanguinose (Bosnia 1992–95, Kosovo 1998–99, genocidio di Srebrenica). La fine della Guerra Fredda aprì un periodo di ottimismo ('fine della storia' di Fukuyama) poi smentito dai nuovi conflitti del XXI secolo.",
    studyTips:
      "Studia la caduta del comunismo come processo con cause di lungo periodo (crisi economica del blocco soviético) e scatenanti (le proteste popolari del 1989). Il 9 novembre 1989 (caduta del Muro) è una data simbolo da conoscere perfettamente. Distingui la fine pacifica del comunismo in Europa orientale dalla dissoluzione violenta della Yugoslavia — sono processi diversi con cause e dinamiche diverse.",
  },
  "st-30": {
    explain:
      "Il mondo contemporaneo, dalla fine della Guerra Fredda (1991) ad oggi, è caratterizzato dalla globalizzazione — la crescente connessione economica, culturale e tecnologica tra tutti i paesi del mondo. Internet e i social media hanno trasformato la comunicazione. Nuove potenze come la Cina e l'India stanno diventando sempre più importanti. Il terrorismo internazionale (attentati dell'11 settembre 2001), i cambiamenti climatici e le migrazioni sono le grandi sfide del nostro tempo.",
    deepen:
      "Il mondo contemporaneo è segnato da tensioni tra globalizzazione e nazionalismo, democrazia e autoritarismo. Dopo l'11 settembre 2001, gli USA invasero Afghanistan (2001) e Iraq (2003) nella 'guerra al terrorismo'. Le primavere arabe (2010–11) portarono instabilità in tutto il Medioriente. La crisi finanziaria del 2008 mise in discussione il modello capitalista neoliberale. La Cina di Xi Jinping è diventata la seconda economia mondiale e rivale globale degli USA. La crisi climatica richiede risposte internazionali (Accordo di Parigi, 2015). La pandemia di COVID-19 (2020–22) ha mostrato la vulnerabilità della civiltà globale. L'invasione russa dell'Ucraina (2022) ha rimesso in discussione l'ordine europeo post-Guerra Fredda.",
    studyTips:
      "Studia il mondo contemporaneo come sistema interconnesso: ogni evento ha cause e conseguenze globali. Collega la storia che studi agli avvenimenti attuali — la storia non è finita, continua sotto i tuoi occhi. Per le verifiche, concentrati sui grandi temi trasversali: globalizzazione, terrorismo, crisi climatica, ascesa della Cina, migrazioni. La capacità di collegare fatti diversi tra loro è la competenza storica più valorizzata.",
  },
  // st-31 through st-70 — from partial file
  ...storia31_70,
};

// ---------------------------------------------------------------------------
// Inglese — ing-31 through ing-70 (partial file)
// ---------------------------------------------------------------------------
import inglese31_70 from "./partials/inglese_31_70";

/**
 * Topic-specific responses for Inglese.
 * Keys are topic IDs (en-01 … en-30) + (ing-31 … ing-70).
 * All content is written in Italian (school subject taught in Italian schools).
 */
export const INGLESE_RESPONSES: Record<string, TopicResponses> = {
  "en-01": {
    explain:
      "Il Present Simple si usa per abitudini, fatti generali e verità permanenti: 'I eat breakfast every day'. Il Present Continuous si usa per azioni in corso in questo momento o situazioni temporanee: 'I am eating now'. La differenza chiave è tra qualcosa che accade sempre (Simple) e qualcosa che sta accadendo adesso o temporaneamente (Continuous). Con il Continuous si usa sempre il verbo 'be' + verbo con -ing.",
    deepen:
      "Il Present Simple usa la terza persona singolare con -s (he eats, she runs). I verbi ausiliari do/does si usano per le domande e le negazioni. Il Present Continuous non si usa con i cosiddetti 'stative verbs' (verbi di stato): know, believe, want, love, hate, see, hear — questi si usano solo al Simple anche quando si parla del momento presente. Il Present Continuous può anche esprimere il futuro programmato: 'I am meeting John tomorrow'.",
    studyTips:
      "Crea due colonne su un foglio: una per le frasi al Simple e una per il Continuous. Per ogni situazione chiediti: è un'abitudine o sta succedendo adesso? Memorizza la lista dei stative verbs (want, know, like, love, hate, need, believe, seem) — non vanno mai al Continuous. Fai esercizi di trasformazione da Simple a Continuous e viceversa per consolidare la differenza.",
  },
  "en-02": {
    explain:
      "Il Past Simple si usa per azioni finite e completate nel passato: 'I watched a film yesterday'. Il Past Continuous si usa per azioni in corso nel passato, spesso interrotte da un'altra azione: 'I was watching a film when the phone rang'. I verbi regolari formano il Past Simple aggiungendo -ed, mentre i verbi irregolari hanno forme proprie da memorizzare (go → went, eat → ate).",
    deepen:
      "Il Past Continuous esprime un'azione in svolgimento in un determinato momento del passato: 'At 8pm I was studying'. Spesso il Past Simple e il Past Continuous si usano insieme: il Continuous descrive lo sfondo (azione lunga in corso) mentre il Simple indica l'interruzione (azione breve che accade). I connettivi temporali chiave: when (quando – azione breve), while (mentre – azione lunga). I verbi irregolari più comuni (go/went, come/came, take/took, make/made, give/gave, see/saw) vanno memorizzati.",
    studyTips:
      "Studia i verbi irregolari in gruppi di 5-10 al giorno, non tutti insieme. Usa le flashcard: da un lato l'infinito, dall'altro la forma passata. Per il Past Continuous ricorda la formula: was/were + verbo-ing. Esercitati con mini-storie: scrivi una breve storia al passato usando sia il Simple che il Continuous, descrivendo cosa stava succedendo quando è avvenuto qualcosa.",
  },
  "en-03": {
    explain:
      "Il Present Perfect collega il passato al presente: si usa per azioni avvenute in un momento non specificato del passato, per esperienze di vita, o per azioni passate con risultati ancora presenti. Si forma con have/has + participio passato. Esempio: 'I have visited Paris' (è un'esperienza, non importa quando). Non si usa con espressioni di tempo specifiche come yesterday o last year.",
    deepen:
      "Gli avverbi tipici del Present Perfect: ever (mai/mai), never (mai), already (già), yet (ancora – in negativo/interrogativo), just (appena), for (per – durata), since (da – punto di inizio). La differenza con il Past Simple: 'I have eaten pizza' (esperienza generica) vs 'I ate pizza yesterday' (momento preciso). Il Present Perfect Continuous (have been + -ing) sottolinea la durata o la continuità di un'azione recente: 'I have been studying for two hours'.",
    studyTips:
      "Impara gli avverbi tipici del Present Perfect come segnali: appena vedi 'ever', 'never', 'already', 'just', 'yet', sai che probabilmente va usato il Present Perfect. Crea frasi personali: scrivi tre esperienze della tua vita con 'I have (never)...'. Per la differenza con il Past Simple, ricorda: se c'è un tempo preciso (yesterday, in 2020, last week) usa il Past Simple.",
  },
  "en-04": {
    explain:
      "Il Past Perfect si usa per descrivere un'azione avvenuta prima di un'altra azione nel passato. In italiano corrisponde al trapassato prossimo: 'aveva mangiato'. Si forma con had + participio passato. Esempio: 'When I arrived, she had already left' (lei era già partita prima del mio arrivo). È il tempo usato per mostrare la sequenza degli eventi nel passato.",
    deepen:
      "Il Past Perfect si usa spesso con congiunzioni temporali come: when, before, after, by the time, as soon as. Il Past Perfect Continuous (had been + -ing) sottolinea la durata di un'azione prima di un'altra: 'He was tired because he had been running'. Spesso il Past Perfect si usa nei discorsi indiretti per retrodatare i verbi: 'She said she had finished' (ha detto che aveva finito). Nei testi narrativi indica gli eventi di sfondo precedenti alla storia principale.",
    studyTips:
      "Visualizza il Past Perfect come una 'freccia indietro nel tempo': hai già un momento nel passato, e il Past Perfect indica qualcosa accaduto ancora prima. Esercitati con frasi 'when...had': 'When I woke up, the sun had already risen'. Per non confonderlo con il Present Perfect, ricorda: aveva = Past Perfect (had + participio), ha = Present Perfect (have/has + participio).",
  },
  "en-05": {
    explain:
      "In inglese ci sono due modi principali per esprimere il futuro. 'Will' si usa per decisioni prese al momento, previsioni e promesse: 'I will help you'. 'Going to' si usa per intenzioni già decise in anticipo e per previsioni basate su prove evidenti: 'I am going to study tonight' (ho già deciso), 'Look at those clouds, it is going to rain' (si vede che pioverà). Non sono intercambiabili.",
    deepen:
      "Oltre a will e going to, l'inglese usa il Present Continuous per il futuro programmato con data/ora: 'I am meeting Sarah at 3pm'. Il Present Simple si usa per orari fissi: 'The train leaves at 6am'. Le contrazioni sono normali nel parlato: I'll, he'll, won't (will not). 'Shall' è una variante formale di will usata con I e we, soprattutto in inglese britannico per offerte e suggerimenti: 'Shall I open the window?'.",
    studyTips:
      "Associa will a decisioni spontanee (lo decidi nel momento in cui parli) e going to a piani già programmati (lo avevi già deciso prima). Crea mini-dialoghi: una persona chiede aiuto, l'altra risponde con will (decisione immediata). Poi descrivi la tua settimana usando going to per i piani: 'On Monday I am going to...'. Tieni sempre a mente: il contesto decide quale forma usare.",
  },
  "en-06": {
    explain:
      "I verbi modali sono verbi ausiliari che esprimono possibilità, capacità, obbligo o permesso. I principali sono: can (capacità/possibilità), could (capacità nel passato/possibilità più remota), must (obbligo forte), should (consiglio), may/might (possibilità), will (futuro/volontà), would (condizionale). Dopo un modale si usa sempre l'infinito senza 'to': 'I can swim', 'You should study'.",
    deepen:
      "Le sfumature dei modali: must esprime obbligo personale o deduzione logica ('You must be tired'), mentre have to esprime obbligo esterno ('I have to wear a uniform'). La negazione cambia il significato: mustn't = divieto assoluto, don't have to = non è necessario. Could, might e may esprimono gradi diversi di possibilità (might/may = forse 50%, could = forse ma meno probabile). I modali del passato si formano con modal + have + participio: 'She could have called' (avrebbe potuto chiamare), 'He must have forgotten' (deve aver dimenticato).",
    studyTips:
      "Studia i modali in coppie di significati contrapposti: can (puoi) vs must (devi), should (dovresti) vs mustn't (non devi assolutamente). Crea frasi concrete della vita quotidiana: regole di scuola, consigli a un amico, permessi. Per i modali del passato (could have, should have, might have), ricorda che esprimono situazioni ipotetiche o rimpianti: 'I should have studied more'.",
  },
  "en-07": {
    explain:
      "Il condizionale inglese esprime situazioni ipotetiche o irreali. Il condizionale presente (Second Conditional) usa 'if + Past Simple, would + infinito': 'If I had a car, I would drive to school' (non ce l'ho, è ipotetico). Il condizionale passato (Third Conditional) usa 'if + Past Perfect, would have + participio': 'If I had studied, I would have passed' (nel passato non ho studiato, quindi non ho passato).",
    deepen:
      "Le tre tipologie di condizionale: Zero (If + Present, Present – verità generali: 'If you heat water, it boils'), First Conditional (If + Present, will – situazioni reali e possibili: 'If it rains, I will stay home'), Second Conditional (If + Past, would – ipotesi irreali nel presente: 'If I were rich, I would travel'), Third Conditional (If + Past Perfect, would have + pp – ipotesi irreali nel passato). La forma were si usa spesso con I nel Second Conditional: 'If I were you...'. Il Mixed Conditional mescola Second e Third per situazioni che si intrecciano tra presente e passato.",
    studyTips:
      "Studia i condizionali in ordine numerato (0-1-2-3) con una frase esempio per ciascuno. Il trucco per riconoscerli: guarda il tempo verbale nella clausola 'if' — Present Simple = First, Past Simple = Second, Past Perfect = Third. Esercitati con il Third Conditional parlando di situazioni della storia: 'If Napoleon had not invaded Russia, he would have...'.",
  },
  "en-08": {
    explain:
      "Le frasi ipotetiche (if clauses) sono frasi condizionali che iniziano con 'if'. Si dividono in base a quanto è probabile o reale la situazione. La First Conditional è per situazioni possibili nel futuro: 'If it rains tomorrow, I will stay home'. La Second Conditional è per situazioni improbabili o irreali nel presente: 'If I won the lottery, I would buy a house'. La Third Conditional è per situazioni impossibili nel passato: 'If I had known, I would have helped'.",
    deepen:
      "Oltre alle if-clauses classiche, esistono strutture alternative per le condizioni: unless (= if not: 'Unless you hurry, you'll be late'), provided/providing that (a condizione che), as long as (finché), in case (nel caso in cui). La clausola if può venire prima o dopo la principale; quando viene prima, si mette la virgola: 'If it rains, I'll stay' vs 'I'll stay if it rains'. Le wish-clauses esprimono desideri irreali usando gli stessi tempi dei condizionali: 'I wish I had a car' (Second), 'I wish I had studied' (Third).",
    studyTips:
      "Crea una tabella con le quattro tipologie di if-clauses, i tempi verbali usati in ogni parte, e un esempio. Ricorda la struttura come formula: If + [tempo A], [tempo B]. Esercitati con situazioni reali della tua vita: usa la First per piani futuri, la Second per sogni, la Third per rimpianti. Le wish-clauses sono spesso dimenticate: 'I wish I could fly' = Second Conditional.",
  },
  "en-09": {
    explain:
      "La forma passiva in inglese si usa quando l'oggetto dell'azione diventa il soggetto della frase, o quando l'agente non è importante. Si forma con il verbo be + participio passato: 'The book was written by Dickens'. In italiano usiamo spesso il passivo: 'Il libro fu scritto da Dickens'. L'agente (chi compie l'azione) si aggiunge con 'by' solo se è importante specificarlo.",
    deepen:
      "Il passivo si coniuga in tutti i tempi: am/is/are + pp (Present Simple Passive), was/were + pp (Past Simple Passive), have/has been + pp (Present Perfect Passive), will be + pp (Future Passive). I verbi con due oggetti (give, send, tell, show) possono formare due costruzioni passive diverse: 'She was given a book' e 'A book was given to her'. Il passivo impersonale con 'it is said that...' o 'he is believed to...' è molto usato nel linguaggio formale e giornalistico.",
    studyTips:
      "Per formare il passivo, ricorda la formula: soggetto + be (nel tempo giusto) + participio passato. Esercitati a trasformare frasi attive in passive e viceversa. Quando leggete articoli in inglese, sottolineate i passivi e identificate il tempo verbale. Il passivo è molto frequente nei testi scientifici e giornalistici: 'It was discovered that...'.",
  },
  "en-10": {
    explain:
      "Il discorso indiretto (reported speech) si usa per riferire quello che qualcuno ha detto senza usare le sue parole esatte. Le virgolette spariscono e i verbi 'retrodatano': il Present Simple diventa Past Simple, il Past Simple diventa Past Perfect, will diventa would. Esempio: Direct: 'I love pizza', disse Marco. Reported: Marco said (that) he loved pizza. I pronomi e le espressioni di tempo cambiano di conseguenza.",
    deepen:
      "Le trasformazioni sistematiche nel Reported Speech: Present Simple → Past Simple, Present Continuous → Past Continuous, Present Perfect → Past Perfect, Past Simple → Past Perfect, will → would, can → could, may → might. Le espressioni di tempo cambiano: now → then, today → that day, yesterday → the day before, tomorrow → the next day, here → there. Con i verbi di domanda si usa if/whether per le domande sì/no e la stessa parola interrogativa per le domande aperte: 'Where do you live?' → He asked where I lived (ordine diretto, non inversione).",
    studyTips:
      "Studia le trasformazioni dei tempi come una tabella a due colonne: discorso diretto a sinistra, indiretto a destra. Il trucco per le domande indirette: l'ordine delle parole diventa diretto (soggetto prima del verbo), non inverso come nelle domande normali. Esercitati con dialoghi di canzoni o film: trasforma le battute in discorso indiretto. Ricorda: se il verbo introduttivo è al presente (says), spesso i tempi non cambiano.",
  },
  "en-11": {
    explain:
      "In inglese i sostantivi possono essere numerabili (countable: book, car, apple) o non numerabili (uncountable: water, music, information). Gli articoli sono: 'a/an' (articolo indeterminativo – per la prima menzione o categoria), 'the' (articolo determinativo – per qualcosa di specifico già noto) e zero article (senza articolo – per generalizzazioni, nomi propri, pasti, sport). 'A' si usa davanti a consonante, 'an' davanti a vocale.",
    deepen:
      "I sostantivi non numerabili non hanno plurale e non si usano con a/an: non si dice 'an information' ma 'a piece of information'. Con i non numerabili si usano espressioni di quantità: a piece of, a glass of, a loaf of, a bottle of. Il plurale dei sostantivi irregolari va memorizzato: man/men, woman/women, child/children, foot/feet, tooth/teeth, mouse/mice, sheep/sheep, fish/fish. L'articolo 'the' si omette prima di: continenti, paesi (eccetto USA, UK), lingue, sport, pasti, vie e piazze (eccetto con 'road' generico).",
    studyTips:
      "Crea una lista di sostantivi non numerabili frequenti (advice, information, news, luggage, furniture, weather, money) e ricordali come gruppo speciale: non si pluralizzano e non si usano con a/an. Per gli articoli, impara la regola base: prima menzione = a/an, menzione successiva o oggetto specifico = the, generalizzazione = zero article. Crea tre frasi per ogni sostantivo usandolo con il corretto articolo.",
  },
  "en-12": {
    explain:
      "Gli aggettivi in inglese sono invariabili (non cambiano per genere o numero) e si mettono prima del sostantivo: 'a big house', 'two tall men'. Gli avverbi modificano verbi, aggettivi o altri avverbi: 'He runs quickly', 'She is very tall'. Molti avverbi si formano aggiungendo -ly all'aggettivo: quick → quickly, happy → happily. La differenza principale: aggettivo descrive il nome, avverbio descrive come si fa qualcosa.",
    deepen:
      "L'ordine degli aggettivi in inglese segue una gerarchia precisa: Opinion (beautiful) → Size (big) → Age (old) → Shape (round) → Color (red) → Origin (Italian) → Material (wooden) → Purpose (cooking) + Noun. La comparazione: comparativo con -er o more (bigger, more beautiful), superlativo con -est o most (biggest, most beautiful). Aggettivi irregolari: good/better/best, bad/worse/worst, far/farther/farthest. Gli avverbi di frequenza (always, usually, often, sometimes, never) si mettono tra soggetto e verbo principale, o dopo il verbo be.",
    studyTips:
      "Memorizza l'ordine degli aggettivi con la sigla OSASCOMP (Opinion, Size, Age, Shape, Color, Origin, Material, Purpose). Per il comparativo, ricorda la regola delle sillabe: aggettivi corti (1 sillaba) usano -er/-est, aggettivi lunghi (3+ sillabe) usano more/most, quelli di 2 sillabe a volte entrambi. Fai esercizi descrittivi: descrivi una persona o un luogo usando almeno 4 aggettivi nell'ordine corretto.",
  },
  "en-13": {
    explain:
      "I pronomi in inglese sostituiscono i sostantivi per evitare ripetizioni. I principali tipi sono: pronomi personali soggetto (I, you, he, she, it, we, they), pronomi complemento (me, you, him, her, it, us, them), pronomi possessivi (mine, yours, his, hers, ours, theirs), pronomi riflessivi (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves) e pronomi relativi (who, which, that, whose, whom).",
    deepen:
      "I pronomi relativi si usano per unire due frasi: who/that per persone ('The man who called'), which/that per cose ('The book which I read'). Le relative clauses possono essere defining (senza virgole, identificano di chi si parla) o non-defining (con virgole, aggiungono informazioni extra): 'My sister, who lives in Rome, is a doctor'. Whose indica possesso: 'The boy whose bag I found'. I pronomi indefiniti (someone, anyone, everyone, no one; something, anything, everything, nothing) seguono regole specifiche di uso con le negazioni.",
    studyTips:
      "Crea una tabella con i pronomi personali su quattro colonne: soggetto, complemento, possessivo aggettivo (my, your...) e possessivo pronome (mine, yours...). Per i pronomi relativi, ricorda: who = persone, which = cose, that = entrambi in frasi defining. Esercitati combinando frasi semplici in frasi complesse con pronomi relativi: 'I have a friend. She lives in London.' → 'I have a friend who lives in London.'",
  },
  "en-14": {
    explain:
      "Le preposizioni indicano relazioni di luogo, tempo, modo e causa tra le parole della frase. Le preposizioni di luogo principali: in (dentro), on (sopra/su), at (in un punto preciso), under (sotto), between (tra due), among (tra più di due), near (vicino a), opposite (di fronte a). Le preposizioni di tempo: in (mesi, anni, secoli), on (giorni, date), at (ore, feste). Esempio: in June, on Monday, at 3 o'clock.",
    deepen:
      "Le preposizioni si usano anche in espressioni fisse che vanno memorizzate come blocchi: interested in, good at, afraid of, responsible for, depend on, agree with, look forward to. Le preposizioni di movimento: to (verso una destinazione), into (dentro), out of (fuori da), through (attraverso), along (lungo), across (attraverso/da una parte all'altra), towards (in direzione di). Alcune preposizioni cambiano significato in contesto: 'in the morning' vs 'on Monday morning'. I phrasal verbs combinano verbi e preposizioni/avverbi con significati nuovi (look up, give up, take off).",
    studyTips:
      "Non cercare di tradurre le preposizioni direttamente dall'italiano: spesso non corrispondono (in italiano 'a casa', in inglese 'at home'). Impara le preposizioni di tempo in/on/at con esempi per ogni categoria: in = periodi lunghi, on = giorni specifici, at = ore esatte. Crea una lista di espressioni fisse con preposizioni (adjective + preposition) e imparale a memoria come blocchi lessicali.",
  },
  "en-15": {
    explain:
      "Le congiunzioni uniscono parole, frasi o proposizioni. Le principali sono: and (e), but (ma/però), or (o), because (perché), although/though (sebbene), however (tuttavia), therefore (quindi), while (mentre/mentre invece), so (quindi). I connettivi aiutano a strutturare un testo e a rendere chiare le relazioni tra le idee: causa, contrasto, aggiunta, sequenza temporale.",
    deepen:
      "Le congiunzioni si dividono in coordinanti (and, but, or – uniscono elementi dello stesso livello) e subordinanti (because, although, when, if, unless – uniscono una principale a una subordinata). I connettivi discorsivi si usano per strutturare un testo scritto: per aggiungere (furthermore, in addition, moreover), per contrastare (however, nevertheless, on the other hand), per spiegare la causa (therefore, as a result, consequently), per esemplificare (for example, for instance, such as), per concludere (in conclusion, to sum up, finally). La posizione nella frase varia: 'However' e 'Therefore' si mettono in apertura di frase o dopo il punto e virgola.",
    studyTips:
      "Crea un foglio con i connettivi divisi per funzione: aggiunta, contrasto, causa, esempio, conclusione. Usa questi connettivi quando scrivi testi: all'inizio sembra artificioso ma diventa naturale con la pratica. Attenzione: 'because' introduce una subordinata e non può iniziare una frase da solo in inglese formale; usa invece 'because of + nome' o 'due to'. Per i testi argomentativi impara almeno 2-3 connettivi per ogni funzione.",
  },
  "en-16": {
    explain:
      "Il lessico della famiglia in inglese comprende termini per i gradi di parentela. I termini base: mother, father, sister, brother, grandmother, grandfather, aunt, uncle, cousin (cugino/a), nephew (nipote maschio), niece (nipote femmina). Le relazioni coniugali: husband (marito), wife (moglie), son-in-law (genero), daughter-in-law (nuora), step-father (patrigno), half-brother (fratellastro). Le relazioni affettive: friend, acquaintance, partner, fiancé/fiancée (fidanzato/a).",
    deepen:
      "Alcune distinzioni importanti: in inglese 'cousin' è sia maschile che femminile (non c'è distinzione). 'Nephew' e 'niece' si distinguono per genere, a differenza dell'italiano 'nipote'. 'Grandchildren' indica nipoti (figli dei figli). Le famiglie moderne hanno un lessico specifico: single parent, blended family, foster parents (genitori adottivi temporanei), adoptive parents (genitori adottivi). Le relazioni sociali: close friend, best friend, acquaintance, colleague, neighbour. Espressioni utili: get on well with (andare d'accordo con), fall out with (litigare con), make up with (fare pace con).",
    studyTips:
      "Disegna il tuo albero genealogico con i termini inglesi per ogni membro della famiglia. Questo è un esercizio personale e ti aiuta a memorizzare il lessico legandolo a persone reali. Impara le differenze di genere dove esistono (nephew/niece, son/daughter) e i casi in cui l'inglese non distingue (cousin, sibling = fratello o sorella). Usa le espressioni con phrasal verbs (get on with, fall out with) nelle descrizioni delle relazioni.",
  },
  "en-17": {
    explain:
      "Il lessico del lavoro include professioni e attività lavorative. Le professioni comuni: doctor (medico), nurse (infermiere/a), teacher (insegnante), engineer (ingegnere), lawyer (avvocato), accountant (contabile), architect (architetto), mechanic (meccanico), electrician (elettricista), plumber (idraulico), chef (chef/cuoco), programmer (programmatore). Il posto di lavoro: office (ufficio), factory (fabbrica), hospital (ospedale), school (scuola), shop (negozio).",
    deepen:
      "Il lessico del lavoro comprende anche i termini per descrivere l'esperienza lavorativa: apply for a job (candidarsi), CV (curriculum vitae), interview (colloquio), salary (stipendio mensile), wages (paga oraria), promotion (promozione), redundancy (licenziamento per riduzione), resign (dimettersi), retire (andare in pensione). I verbi chiave: hire/employ (assumere), fire/sack (licenziare), work overtime (fare straordinari), work shifts (fare i turni). Le qualifiche: degree (laurea), diploma, certificate, qualification, apprenticeship (apprendistato).",
    studyTips:
      "Organizza il lessico del lavoro in categorie: professioni, luoghi di lavoro, azioni/verbi, qualifiche, condizioni di lavoro. Per le professioni, crea frasi usando il verbo 'to be' e descrivi le mansioni principali: 'A doctor treats patients and diagnoses illnesses'. Impara le espressioni utili per un colloquio di lavoro: queste sono spesso richieste nelle prove di produzione scritta.",
  },
  "en-18": {
    explain:
      "Il lessico della tecnologia e di internet è fondamentale nell'inglese moderno. I termini base: device (dispositivo), screen (schermo), keyboard (tastiera), mouse, charger (caricatore), battery (batteria), software, hardware. Per internet: website (sito web), browser, download, upload, Wi-Fi, email, password, username, account. I social media: post, share, like, follow, tweet, comment, hashtag, profile, feed.",
    deepen:
      "Il lessico tecnologico si arricchisce continuamente di neologismi spesso di origine inglese: selfie, blog, vlog, influencer, streaming, app, smartphone, tablet, laptop. I verbi frequenti: browse (navigare), search (cercare), click, scroll (scorrere), swipe (scorrere col dito), hack, crash (andare in crash), update, install, delete, save. Espressioni idiomatiche legate alla tecnologia: go viral (diventare virale), go offline/online, be/stay connected, plug in (collegare), log in/out (fare login/logout). I rischi: cyberbullying, hacking, fake news, phishing.",
    studyTips:
      "Molte parole tecnologiche sono identiche in italiano e inglese (smartphone, internet, Wi-Fi, social media) — usale come punto di partenza. Per le parole diverse, crea flashcard con il termine inglese e una frase esempio. Presta attenzione ai verbi tecnologici (browse, scroll, upload, download) che spesso non hanno equivalenti diretti in italiano. Leggi app e social media in inglese per esporti al lessico in contesto reale.",
  },
  "en-19": {
    explain:
      "Il lessico dell'ambiente riguarda la natura e i problemi ambientali. I termini per gli ambienti naturali: forest (foresta), desert (deserto), ocean (oceano), mountain (montagna), river (fiume), lake (lago), beach (spiaggia), jungle (giungla). I problemi ambientali: climate change (cambiamento climatico), global warming (riscaldamento globale), pollution (inquinamento), deforestation (deforestazione), endangered species (specie in via di estinzione), drought (siccità), flood (inondazione).",
    deepen:
      "Il lessico ambientale include anche soluzioni e azioni positive: renewable energy (energia rinnovabile), solar panels (pannelli solari), wind turbines (turbine eoliche), recycling (riciclo), sustainability (sostenibilità), carbon footprint (impronta di carbonio), biodiversity (biodiversità), conservation (conservazione), eco-friendly (rispettoso dell'ambiente), greenhouse gases (gas serra). I verbi utili: reduce, reuse, recycle (le 3R), protect, preserve, restore, pollute, waste. Le organizzazioni ambientaliste: Greenpeace, WWF, Fridays for Future.",
    studyTips:
      "Organizza il lessico in due categorie: problemi ambientali e soluzioni. Per ogni problema (deforestation) impara la soluzione corrispondente (reforestation, protected areas). Il tema dell'ambiente è frequentissimo nelle prove di inglese, specialmente in writing e reading. Prepara un paragrafo su 'What I do to protect the environment' usando i verbi reduce, reuse, recycle e i connettivi because, therefore, for example.",
  },
  "en-20": {
    explain:
      "Il lessico della salute riguarda il corpo umano, le malattie e le cure. Le parti del corpo: head (testa), face (faccia), neck (collo), shoulder (spalla), arm (braccio), hand (mano), chest (petto), back (schiena), leg (gamba), foot/feet (piede/piedi), knee (ginocchio), elbow (gomito). I sintomi comuni: headache (mal di testa), stomachache (mal di pancia), sore throat (mal di gola), fever (febbre), cough (tosse), cold (raffreddore).",
    deepen:
      "Il lessico medico include: appointment (appuntamento), prescription (ricetta), medicine/medication (medicina), surgery (chirurgia/intervento), emergency (emergenza), GP (medico di base – General Practitioner), specialist (specialista), symptom (sintomo), diagnosis (diagnosi), treatment (trattamento), recovery (guarigione). Le espressioni per descrivere i sintomi: 'I have a headache', 'I feel dizzy', 'I am short of breath', 'My back hurts'. I luoghi: hospital (ospedale), pharmacy/chemist (farmacia), clinic (clinica), A&E/ER (pronto soccorso).",
    studyTips:
      "Impara le parti del corpo con un disegno: etichetta ogni parte con il termine inglese. Per i sintomi, impara sia il sostantivo (headache) sia la costruzione verbale (I have a headache / My head hurts). Simula un dialogo medico: 'What seems to be the problem? – I have a sore throat and a fever.' Questa simulazione è spesso richiesta nelle prove orali.",
  },
  "en-21": {
    explain:
      "La comprensione di un testo in inglese (reading comprehension) richiede tecniche specifiche. Lo skimming consiste nel leggere velocemente per capire l'argomento generale. Lo scanning consiste nel cercare informazioni specifiche senza leggere tutto. La lettura analitica approfondisce dettagli, inferenze e significati impliciti. Prima di rispondere alle domande, leggi le domande, poi leggi il testo cercando le sezioni rilevanti.",
    deepen:
      "Le domande di reading comprehension si dividono in: literal questions (risposte esplicitamente nel testo), inferential questions (risposte da dedurre dal contesto), vocabulary questions (significato di parole dal contesto), opinion/evaluation questions (interpretazione personale). Strategie avanzate: identifica i connettivi per capire la struttura logica del testo, presta attenzione alle parole di segnale (however, therefore, for example), cerca gli esempi e le argomentazioni principali. Per i testi narrativi, identifica il narratore, il punto di vista e il tono (ironico, critico, descrittivo).",
    studyTips:
      "Non leggere il testo dall'inizio cercando di capire tutto subito: leggi prima le domande, poi fai skimming del testo per capire di cosa parla, poi rispondi usando scanning per trovare le informazioni precise. Quando non conosci una parola, non fermarti: cerca di dedurre il significato dal contesto. Esercitati con testi di diversi tipi (articoli, storie, lettere) per abituarti a stili diversi.",
  },
  "en-22": {
    explain:
      "La lettera formale in inglese ha una struttura precisa. Si inizia con l'indirizzo del mittente in alto a destra, la data sotto, poi l'indirizzo del destinatario a sinistra. Il saluto: 'Dear Mr/Mrs/Ms [Cognome]' se conosci il nome, 'Dear Sir/Madam' se non lo conosci. Il corpo della lettera è diviso in paragrafi. La chiusura: 'Yours sincerely' se conosci il nome, 'Yours faithfully' se hai usato Dear Sir/Madam. Poi la firma.",
    deepen:
      "Il registro della lettera formale è distinto da quello informale: si usano frasi complete, non contrazioni (non I'm ma I am), linguaggio cortese e professionale. Frasi utili per iniziare: 'I am writing to enquire about...', 'I am writing with reference to...', 'Further to our conversation...'. Per fare richieste: 'I would be grateful if you could...', 'Could you please...'. Per reclamare: 'I am writing to complain about...', 'I would like to draw your attention to...'. Per concludere: 'I look forward to hearing from you', 'Please do not hesitate to contact me'.",
    studyTips:
      "Memorizza la struttura della lettera formale come schema fisso: intestazione – saluto – paragrafo introduttivo – paragrafi del corpo – paragrafo conclusivo – chiusura – firma. La regola sincerely/faithfully è spesso dimenticata: sincerely = quando hai usato il nome, faithfully = quando hai scritto Dear Sir/Madam. Esercitati scrivendo lettere formali su situazioni reali: candidatura a un lavoro, reclamo a un hotel, richiesta di informazioni.",
  },
  "en-23": {
    explain:
      "L'email informale in inglese ha un tono amichevole e usa un linguaggio semplice e diretto. Si inizia con un saluto informale: 'Hi [Nome]!', 'Hey [Nome]!', 'Dear [Nome]'. Il corpo è diviso in paragrafi chiari. Si possono usare contrazioni (I'm, you're, it's). La chiusura: 'Best wishes', 'Take care', 'See you soon', 'Love' (per persone care), poi il nome. Si può usare la prima persona liberamente e includere domande personali.",
    deepen:
      "L'email informale include spesso: riferimento a messaggi precedenti ('Thanks for your email'), notizie personali, domande sull'altro ('How are you?', 'How was your holiday?'), richieste amichevoli, inviti, aggiornamenti. Le espressioni informali utili: 'I was wondering if...', 'How about...?', 'Would you like to...?', 'I can't wait to...', 'It was great to hear from you'. La differenza con l'email formale: meno distanza, più spontaneità, frasi più brevi, possibilità di usare punteggiatura espressiva. Anche nelle email informali è importante essere chiari e rispettosi.",
    studyTips:
      "Studia la differenza tra email formale e informale confrontandone due esempi sullo stesso argomento. Per l'email informale, ricorda le fasi: saluto caldo + riferimento al contatto precedente + notizie tue + notizie sull'altro + richiesta/proposta + chiusura affettuosa. Esercitati scrivendo email informali a un amico immaginario che vive all'estero: descrivi la tua settimana, invitalo a visitarti, chiedi notizie di lui.",
  },
  "en-24": {
    explain:
      "La civiltà britannica comprende la storia, la cultura e le tradizioni del Regno Unito. Il UK è formato da quattro paesi: England, Scotland, Wales e Northern Ireland. La monarchia è simbolo dell'identità nazionale. Il Parlamento britannico (Houses of Parliament) a Westminster è il più antico del mondo e ha dato origine al concetto di democrazia parlamentare. La cultura britannica include tradizioni come il tè delle cinque, Guy Fawkes Night, Christmas, Bonfire Night e molte feste locali.",
    deepen:
      "Aspetti chiave della civiltà britannica: il sistema politico (Monarch + Parliament; Conservative e Labour come principali partiti), il sistema educativo (primary, secondary, A-levels, university; Oxbridge = Oxford e Cambridge), i media (BBC è l'emittente pubblica più influente al mondo), la letteratura (Shakespeare, Dickens, Austen, Tolkien, Rowling), lo sport (football, cricket, rugby, tennis a Wimbledon). La Brexit (2016-2020) ha segnato profondamente la storia recente britannica. Le simboliche divisioni culturali: pub culture, football culture, la classe sociale come tema pervasivo nella società inglese.",
    studyTips:
      "Organizza lo studio della civiltà britannica per temi: politica, educazione, tradizioni, sport, cultura popolare. Guarda film e serie TV inglesi per immergerti nella cultura: Downton Abbey (classe sociale), Sherlock (tradizione letteraria), The Crown (monarchia). Per le verifiche, concentrati su struttura politica e sistema educativo — sono i temi più richiesti. Impara alcuni simboli: Big Ben, Union Jack, Buckingham Palace, red phone boxes.",
  },
  "en-25": {
    explain:
      "La civiltà americana riguarda la storia e la cultura degli Stati Uniti. Gli USA sono nati nel 1776 con la Dichiarazione di Indipendenza dalla Gran Bretagna. Il sistema politico americano ha un Presidente (potere esecutivo), il Congresso (potere legislativo, diviso in Senato e Camera dei Rappresentanti) e la Corte Suprema (potere giudiziario). Gli USA sono un paese di immigrati con una cultura diversificata, spesso descritta come un 'melting pot'.",
    deepen:
      "Aspetti fondamentali della civiltà americana: il sogno americano (American Dream) come mito fondante, la Bill of Rights (i primi 10 emendamenti della Costituzione), la storia della schiavitù e il movimento per i diritti civili (Martin Luther King, 'I have a dream', 1963), i nativi americani (Native Americans), Hollywood e l'influenza culturale globale, il ruolo del football americano, del baseball e del basket nella cultura nazionale. Il sistema educativo: elementare (elementary), media (middle school), superiore (high school), università (college/university). Le differenze culturali con la Gran Bretagna: linguaggio (American English vs British English), ortografia (color vs colour), lessico (elevator vs lift, truck vs lorry).",
    studyTips:
      "Studia la civiltà americana per periodi storici: Indipendenza (1776) → Guerra Civile (1861-65) → Immigrazione e industrializzazione → Seconda Guerra Mondiale → Guerra Fredda → Diritti civili → America contemporanea. Impara le differenze tra American English e British English come lista di vocaboli contrapposti. Per le verifiche, la storia dei diritti civili (MLK, Rosa Parks) è quasi sempre richiesta.",
  },
  "en-26": {
    explain:
      "William Shakespeare (1564–1616) è considerato il più grande scrittore di lingua inglese. Scrisse 37 opere teatrali, 154 sonetti e diversi poemi. Il teatro elisabettiano (età di Elisabetta I) era popolare e frequentato da tutti i ceti sociali. Il Globe Theatre era il teatro dove le opere di Shakespeare venivano rappresentate. Le opere più famose: Hamlet, Romeo e Giulietta, Macbeth, Otello, Re Lear (tragedie), Sogno di una notte di mezza estate, Il mercante di Venezia (commedie).",
    deepen:
      "Il teatro elisabettiano aveva caratteristiche strutturali precise: nessuna scenografia realistica, uso di maschere e costumi, parti femminili recitate da uomini, platea in piedi (groundlings) e palchi laterali per i nobili. Shakespeare era anche attore e co-proprietario del Globe. Il suo linguaggio (Early Modern English) è diverso dall'inglese contemporaneo ma comprensibile. I temi ricorrenti: potere e ambizione (Macbeth), gelosia (Otello), amore tragico (Romeo e Giulietta), vendetta e follia (Hamlet), identità e magia (La tempesta). La lingua di Shakespeare ha arricchito enormemente il lessico inglese: centinaia di espressioni oggi comuni ('break the ice', 'all that glitters', 'to be or not to be').",
    studyTips:
      "Scegli una o due opere di Shakespeare da studiare in profondità (Hamlet e Romeo e Giulietta sono le più studiate). Per ogni opera, impara: trama principale, personaggi chiave, temi centrali, due o tre citazioni famose. Il teatro elisabettiano va capito nel suo contesto storico-sociale: era intrattenimento di massa, non solo cultura per élite. Guarda un adattamento cinematografico per capire meglio la trama prima di studiare il testo.",
  },
  "en-27": {
    explain:
      "La letteratura moderna in inglese comprende autori del XX e XXI secolo che hanno rivoluzionato il modo di scrivere. James Joyce introdusse il 'stream of consciousness' (flusso di coscienza) in Ulisse. Virginia Woolf esplorò l'interiorità femminile in Mrs Dalloway. George Orwell scrisse romanzi distopici come 1984 e La fattoria degli animali per criticare i totalitarismi. Francis Scott Fitzgerald descrisse il sogno americano in Il Grande Gatsby.",
    deepen:
      "Il modernismo letterario (1900-1940) rifiutò la narrativa tradizionale e sperimentò nuove tecniche: stream of consciousness, tempo non lineare, punti di vista multipli, simbolismo. Gli autori post-coloniali (Chinua Achebe, Salman Rushdie) hanno arricchito la letteratura anglofona con prospettive non occidentali. La distopia è un genere letterario che immagina società future totalitarie: Aldous Huxley (Il mondo nuovo), George Orwell (1984), Margaret Atwood (Il racconto dell'ancella). La letteratura beatnik americana (Kerouac, Ginsberg) degli anni '50 anticipò la controcultura degli anni '60. Autori contemporanei importanti: Kazuo Ishiguro (Quel che resta del giorno, premio Nobel 2017), Zadie Smith, Ian McEwan.",
    studyTips:
      "Studia la letteratura moderna per movimenti: modernismo → realismo americano → distopia → letteratura post-coloniale → contemporanea. Per ogni autore, impara: periodo, opera principale, tecnica narrativa principale, tema centrale. Il collegamento tra letteratura e storia è fondamentale: Orwell scrisse 1984 dopo aver vissuto il totalitarismo, Fitzgerald descrisse gli anni '20 americani dall'interno.",
  },
  "en-28": {
    explain:
      "L'inglese tecnico e professionale (English for Specific Purposes, ESP) è la varietà di inglese usata in contesti lavorativi specifici. Ogni settore ha il suo lessico specializzato: medicina, ingegneria, informatica, economia, diritto. Le caratteristiche principali: uso di terminologia tecnica precisa, struttura formale, passivo frequente, obiettività. La comunicazione professionale include: email formali, report (relazioni), presentazioni, meeting (riunioni), negoziazioni.",
    deepen:
      "Il Business English include espressioni tipiche per ogni situazione lavorativa: meeting ('to come to an agreement', 'to reach a consensus', 'to brainstorm'), presentazioni ('I'd like to draw your attention to...', 'As you can see from the graph...', 'To summarize...'), negoziazione ('I'm afraid that's not acceptable', 'Could we perhaps compromise?'), email professionali (oggetto chiaro, struttura diretta, azione richiesta esplicita). Il curriculum vitae in inglese differisce da quello italiano: più conciso, focalizzato su competenze dimostrabili, senza foto in molti paesi anglofoni. Il gergo tecnico dell'informatica è quasi tutto di origine inglese: debug, deploy, update, interface, database.",
    studyTips:
      "Concentra lo studio dell'inglese tecnico sul tuo settore di interesse: studia il lessico specifico che userai nella tua futura professione. Per le comunicazioni professionali, memorizza frasi utili per email, presentazioni e meeting — queste espressioni si ripetono e rendono la comunicazione più efficace. Esercitati scrivendo un CV e una lettera di candidatura in inglese: competenze fondamentali per il mercato del lavoro.",
  },
  "en-29": {
    explain:
      "Listening e speaking sono le abilità orali dell'inglese. Per il listening, le strategie principali sono: ascoltare le parole chiave, non cercare di capire tutto, usare il contesto per dedurre il significato delle parole sconosciute, prestare attenzione all'intonazione e all'accento. Per lo speaking, è importante non aver paura di sbagliare, usare strategie di comunicazione (parafrasare, chiedere ripetizioni), e praticare la pronuncia dei suoni difficili.",
    deepen:
      "Per il listening avanzato: distingui gli accenti principali (British RP, American General American, Australian, Indian English), riconosci le forme ridotte del parlato colloquiale ('gonna' = going to, 'wanna' = want to, 'dunno' = don't know, 'kinda' = kind of). Per lo speaking: lavora su intonazione (ascendente per domande yes/no, discendente per affermazioni), stress (accento sulla parola più importante della frase), connected speech (come le parole si collegano nel parlato veloce). Le strategie comunicative: riformulare ('What I mean is...'), chiedere chiarimenti ('Could you repeat that?', 'What do you mean by...?'), guadagnare tempo ('Well, let me think...', 'That's a good question...').",
    studyTips:
      "Esercita il listening ogni giorno con materiali autentici: podcast, TED Talks, film, serie TV in inglese senza sottotitoli (o con sottotitoli in inglese). Per lo speaking, parla inglese ad alta voce anche da solo: descrivi cosa fai, racconta storie, esprimi opinioni. Registrati mentre parli e ascolta la tua pronuncia. Non aspettare di essere 'pronto' per parlare: l'unico modo per migliorare è parlare il più possibile, anche sbagliando.",
  },
  "en-30": {
    explain:
      "Gli esami di inglese più diffusi sono IELTS (usato per università e immigrazione nel mondo anglofono) e Cambridge (PET, FCE, CAE, CPE – dal livello B1 al C2). Entrambi testano quattro abilità: reading, writing, listening e speaking. Il sistema di livelli CEFR va da A1 (principiante) a C2 (madrelingua). La preparazione richiede pratica specifica per ogni abilità e familiarità con il formato del test.",
    deepen:
      "Gli esami Cambridge si dividono per livello: KET/A2 Key (A2), PET/B1 Preliminary (B1), FCE/B2 First (B2), CAE/C1 Advanced (C1), CPE/C2 Proficiency (C2). L'IELTS ha due versioni: Academic (per università) e General Training (per immigrazione). Il punteggio IELTS va da 1 a 9: le università britanniche richiedono generalmente 6.5-7.5. Le strategie specifiche per ogni sezione: nel reading, gestire bene il tempo; nel writing, pianificare prima; nel listening, leggere le domande prima di ascoltare; nello speaking, non memorizzare risposte ma prepararsi per argomenti comuni (famiglia, lavoro, ambiente, tecnologia, cultura).",
    studyTips:
      "Inizia la preparazione all'esame almeno tre mesi prima. Fai simulazioni complete con le prove degli anni precedenti, rispettando i tempi ufficiali. Analizza gli errori fatti nelle simulazioni: non serve fare tante prove, serve capire e correggere gli errori. Per lo speaking, registrati su argomenti del programma IELTS/Cambridge e valuta la tua fluenza, grammatica e lessico. Usa risorse ufficiali: il sito di Cambridge Assessment English e il sito dell'IELTS offrono materiali gratuiti.",
  },
  ...inglese31_70,
};

/**
 * Topic-specific responses for Educazione Fisica.
 * Keys are topic IDs (ef-01 … ef-30).
 */
export const EDUCAZIONE_FISICA_RESPONSES: Record<string, TopicResponses> = {
  "ef-01": {
    explain:
      "Le capacità motorie sono le qualità fisiche che ci permettono di muoverci e fare sport. La forza è la capacità di vincere una resistenza con i muscoli. La velocità è la capacità di compiere un movimento nel minor tempo possibile. La resistenza è la capacità di sostenere uno sforzo a lungo senza stancarsi. Queste tre capacità sono la base di ogni attività sportiva.",
    deepen:
      "Le capacità motorie si dividono in condizionali (forza, velocità, resistenza, flessibilità) e coordinative (equilibrio, coordinazione, ritmo). La forza si articola in massimale (sollevamento pesi), esplosiva (salto) e resistente (addominali a lungo). La velocità comprende reazione (partenza), frequenza (cicli di passo) e rapidità segmentaria (colpo nel tennis). La resistenza aerobica usa l'ossigeno (corsa lenta) mentre quella anaerobica no (sprint breve). L'allenamento sviluppa tutte queste capacità in modo specifico e progressivo.",
    studyTips:
      "Crea uno schema che distingue capacità condizionali e coordinative con esempi sportivi per ciascuna. Collega ogni capacità a uno sport concreto: forza → sollevamento pesi, velocità → 100 metri, resistenza → maratona. Memorizza le sottocategorie della forza e della resistenza perché compaiono spesso nelle verifiche.",
  },
  "ef-02": {
    explain:
      "La flessibilità è la capacità di compiere movimenti con grande ampiezza. La mobilità articolare riguarda il range di movimento di una singola articolazione (anca, spalla, ecc.). Essere flessibili aiuta a prevenire gli infortuni e migliora la qualità del movimento. Si allena con lo stretching, che può essere statico (posizione mantenuta) o dinamico (movimenti controllati).",
    deepen:
      "La flessibilità dipende da fattori come l'elasticità muscolare, la mobilità articolare, l'età (diminuisce con gli anni se non allenata) e il sesso (le donne sono mediamente più flessibili). Lo stretching statico attivo (il soggetto mantiene la posizione da solo) e passivo (assistito da un partner) agiscono in modo diverso. Il metodo PNF (Proprioceptive Neuromuscular Facilitation) è la tecnica più efficace: si contrae il muscolo per 6-10 secondi e poi si allunga. Lo stretching va fatto dopo il riscaldamento e soprattutto nel defaticamento, mai a freddo sui muscoli.",
    studyTips:
      "Distingui chiaramente flessibilità (proprietà del muscolo) da mobilità articolare (proprietà dell'articolazione). Memorizza i tre tipi di stretching: statico attivo, statico passivo, dinamico e PNF. Ricorda quando si fa lo stretching: mai a freddo, ideale nel defaticamento a fine allenamento.",
  },
  "ef-03": {
    explain:
      "La coordinazione motoria è la capacità di controllare il proprio corpo durante il movimento in modo efficiente e preciso. Significa far lavorare insieme muscoli diversi per raggiungere un obiettivo (es. calciare un pallone, saltare la corda). Si divide in coordinazione oculo-manuale (occhio-mano) e oculo-podalica (occhio-piede). Si sviluppa soprattutto nell'infanzia ma migliora con la pratica.",
    deepen:
      "Le capacità coordinative comprendono: equilibrio (statico e dinamico), orientamento spazio-temporale (capire dove ci si trova e quando agire), differenziazione kinestesica (dosare la forza e la velocità), ritmo (riprodurre pattern motori ciclici), reazione motoria (rispondere velocemente a uno stimolo), combinazione motoria (collegare più movimenti), adattamento-trasformazione (modificare il movimento in corso). L'equilibrio si divide in statico (star fermi su un piede) e dinamico (camminare su una trave). Queste capacità sono allenabili con esercizi specifici e variegati.",
    studyTips:
      "Elenca le capacità coordinative principali (equilibrio, ritmo, orientamento, differenziazione, reazione, combinazione, adattamento) con un esempio per ciascuna. Distingui coordinazione oculo-manuale (ping pong, basketball) da oculo-podalica (calcio, corsa ostacoli). Ricorda che le capacità coordinative si sviluppano meglio nell'età scolare.",
  },
  "ef-04": {
    explain:
      "Il riscaldamento (warm-up) è la fase che precede ogni allenamento o gara: prepara il corpo allo sforzo. Si inizia con attività aerobica leggera (corsa lenta) e si prosegue con esercizi specifici. Il defaticamento (cool-down) è la fase finale: serve per riportare il corpo alla normalità con attività progressivamente meno intensa e stretching. Saltare queste fasi aumenta il rischio di infortuni.",
    deepen:
      "Il riscaldamento ha effetti fisiologici precisi: aumenta la temperatura corporea e muscolare, migliora l'elasticità dei tessuti, aumenta l'apporto di sangue ai muscoli, attiva il sistema nervoso e prepara mentalmente all'attività. Dura di solito 10-20 minuti. Si divide in generale (attivazione cardiovascolare) e specifico (movimenti simili a quelli della gara). Il defaticamento favorisce l'eliminazione dei metaboliti (acido lattico), riduce l'indolenzimento muscolare post-esercizio (DOMS) e abbassa gradualmente la frequenza cardiaca. Include corsa blanda, stretching statico e respirazione controllata.",
    studyTips:
      "Memorizza la struttura di una seduta di allenamento: riscaldamento → parte principale → defaticamento. Per il riscaldamento, ricorda le due fasi: generale (aerobica) e specifica (movimenti sport-specifici). Spiega sempre perché si fa il riscaldamento citando almeno tre effetti fisiologici: aumento temperatura, migliore elasticità, maggiore afflusso di sangue.",
  },
  "ef-05": {
    explain:
      "La corsa è la disciplina base dell'atletica leggera. Comprende le gare di velocità (100m, 200m, 400m), mezzofondo (800m, 1500m) e fondo (5000m, 10000m, maratona). La tecnica di corsa corretta prevede: busto leggermente inclinato in avanti, braccia che oscillano in sincronia con le gambe, appoggio sul metatarso (parte anteriore del piede). La partenza dai blocchi viene usata nelle gare di velocità.",
    deepen:
      "La biomeccanica della corsa distingue la fase di appoggio (il piede tocca terra) e la fase di volo (entrambi i piedi sono in aria). Nella corsa veloce la falcata è più ampia e la frequenza è più alta. I parametri principali sono: lunghezza del passo, frequenza del passo e velocità (v = frequenza × lunghezza). L'economia di corsa si misura con il consumo di ossigeno per chilometro. Le staffette (4×100, 4×400) aggiungono la tecnica del passaggio del testimone: cambio in zona di passaggio (20m), tecnica cieca (sprinter che riceve non guarda) e tecnica visiva.",
    studyTips:
      "Studia le categorie delle gare di corsa in base alla distanza e collega ciascuna alla filiera energetica predominante (anaerobica per i 100m, aerobica per la maratona). Memorizza le regole delle staffette: zona di cambio, falsa partenza, squalifica. Per la tecnica, ricorda i tre elementi chiave: postura, oscillazione delle braccia, tipo di appoggio del piede.",
  },
  "ef-06": {
    explain:
      "I salti dell'atletica leggera sono: salto in alto, salto in lungo, salto triplo e salto con l'asta. I lanci sono: getto del peso, lancio del disco, lancio del martello e lancio del giavellotto. Ogni gara ha regole specifiche: ad esempio nel salto in alto si usa la tecnica Fosbury Flop (schiena verso il basso); nel getto del peso il peso va lanciato da dentro un cerchio.",
    deepen:
      "Nel salto in lungo, le fasi sono: rincorsa, stacco, volo e atterraggio. La tecnica di volo più comune è il passo sospeso (una gamba avanti, una indietro). Nel salto triplo: rincorsa + tre fasi di salto (hop-step-jump). Il salto con l'asta utilizza la flessione dell'asta per guadagnare altezza. Nel getto del peso: rotazione del busto e spinta dell'arto superiore. Il disco viene lanciato con un movimento rotatorio. Il martello è lanciato dopo 3-4 rotazioni complete. Il giavellotto richiede una rincorsa e un gesto di lancio con braccio teso. Tutte le gare di lancio hanno settori di caduta e zone di validità.",
    studyTips:
      "Per i salti, memorizza il nome delle fasi di ogni gara: rincorsa, stacco, volo, atterraggio. Per i lanci, associa ogni attrezzo al suo peso e alla sua tecnica specifica. Ricorda le principali regole: il cerchio per il peso, il settore di lancio, la pedana per il giavellotto. Crea una tabella riassuntiva con salto/lancio, tecnica principale, misura dell'attrezzo.",
  },
  "ef-07": {
    explain:
      "La pallavolo è uno sport di squadra con 6 giocatori per parte. L'obiettivo è far toccare il pallone a terra nel campo avversario. Ogni squadra può toccare il pallone massimo 3 volte prima di rimandarlo in campo avversario. I fondamentali sono: battuta (servizio), ricezione, alzata e attacco (schiacciata). La partita è divisa in set da 25 punti.",
    deepen:
      "I fondamentali tecnici della pallavolo sono: battuta (float e topspin), ricezione (bagher basso con avambracci), alzata (palleggio con le dita), attacco (schiacciata e primo tempo), muro (block) e difesa (bagher). I ruoli specifici sono: palleggiatore (alzatore), schiacciatore, opposto, libero (ruolo speciale con maglia diversa, solo in difesa) e centrale. Il libero non può attaccare sopra la rete e viene cambiato senza limitazioni. Il sistema di gioco più comune è il 5+1 (5 attaccanti, 1 palleggiatore). Un punto si assegna ogni volta che cade il pallone (rally point system). Falli comuni: quattro tocchi, tocco del nastro, invasione.",
    studyTips:
      "Memorizza i fondamentali e i ruoli con una tabella: nome ruolo → posizione in campo → compito principale. Studia le regole base: numero di set, punteggio per vincere, regola del libero. Per i falli, fai un elenco dei più comuni (quattro tocchi, fallo di posizione, tocco della rete). Prova a descrivere un'azione di gioco usando i termini tecnici corretti.",
  },
  "ef-08": {
    explain:
      "Il basket è uno sport di squadra con 5 giocatori per parte. L'obiettivo è segnare canestri lanciando la palla nel cesto avversario (2 punti da dentro l'arco, 3 punti da oltre l'arco, 1 punto in lunetta). I fondamentali principali sono: palleggio (dribbling), passaggio, tiro e difesa. La partita è divisa in quattro quarti da 10 minuti.",
    deepen:
      "I fondamentali del basket comprendono: palleggio (con la mano dominante e non, cambi di direzione), passaggio (petto, rimbalzo, baseball, overhead), tiro (set shot, tiro in corsa o layup, jump shot, gancio), difesa a uomo e a zona. I ruoli principali: play (regia, palleggio), guardia, ala piccola, ala grande e centro (pivot). Regole importanti: 24 secondi per tirare, 8 secondi per superare la metà campo, 3 secondi nell'area, 5 secondi per la rimessa. I falli personali (5 per foul-out in NBA, 5 in FIBA) e di squadra portano ai tiri liberi. Il sistema di gioco offensivo più comune è il pick-and-roll.",
    studyTips:
      "Memorizza le regole dei secondi: 24s per tirare, 8s per superare metà campo, 3s nell'area, 5s per la rimessa. Studia i ruoli con il loro compito principale. Per i fondamentali, distingui quelli offensivi (palleggio, passaggio, tiro) da quelli difensivi (marcatura, rimbalzo). Ricorda i valori dei punti: 1 (lunetta), 2 (dentro l'arco), 3 (oltre l'arco).",
  },
  "ef-09": {
    explain:
      "Il calcio è lo sport più popolare al mondo, giocato con 11 giocatori per squadra. L'obiettivo è segnare gol portando il pallone nella porta avversaria. I giocatori non possono usare le mani (tranne il portiere dentro la propria area). I fondamentali sono: passaggio, tiro, dribbling, stop del pallone e posizionamento. La partita dura 90 minuti divisi in due tempi da 45.",
    deepen:
      "I ruoli nel calcio: portiere, difensori (terzini e centrali), centrocampisti (mediani, mezzali, trequartista) e attaccanti (ala, centravanti, seconda punta). I sistemi di gioco più comuni: 4-4-2, 4-3-3, 3-5-2. Le regole fondamentali: fuorigioco (l'attaccante deve avere almeno un difensore tra sé e la porta al momento del passaggio), calcio d'angolo (il pallone esce dalla linea di fondo toccato da un difensore), calcio di rigore (fallo in area di rigore). Il cartellino giallo è un'ammonizione, quello rosso è l'espulsione. Il VAR (Video Assistant Referee) è usato nei campionati professionistici per rivedere azioni decisive.",
    studyTips:
      "Studia i ruoli e i sistemi di gioco con uno schema del campo. Memorizza le regole più complesse come il fuorigioco: usa un disegno con le posizioni dei giocatori per capirla meglio. Per le regole base, ricorda le situazioni di ripresa (rimessa laterale, calcio d'angolo, calcio di punizione, rigore) e quando vengono assegnate.",
  },
  "ef-10": {
    explain:
      "Il nuoto è uno sport individuale praticato in acqua. I quattro stili principali sono: stile libero (crawl, il più veloce), dorso (schiena verso il basso), rana (movimenti simmetrici a rana) e farfalla (il più faticoso, con le braccia che escono contemporaneamente). Ogni stile ha una tecnica specifica di nuotata, virata e partenza. Il nuoto è uno sport completo perché allena tutto il corpo.",
    deepen:
      "La tecnica del crawl: braccia alternate, testa di lato per respirare, gambe a frusta. Il dorso: braccia alternate, viso sempre fuori dall'acqua, gambe a frusta. La rana: braccia simmetriche verso avanti, gambe a rana (plantar flexion e kick), testa che emerge durante il recupero delle braccia. La farfalla: braccia simmetriche, gambe a delfino (ondulazione del corpo), la più tecnica e faticosa. Le virate: a capriola nel crawl e nel dorso (flip turn), toccando la parete con due mani nella rana e nella farfalla. I gare più comuni: 50m, 100m, 200m, 400m, 1500m libero; staffetta 4×100 e 4×200; staffetta mista (dorso-rana-farfalla-libero).",
    studyTips:
      "Crea una tabella con i quattro stili: nome, posizione del corpo, tecnica delle braccia, tecnica delle gambe, respirazione. Memorizza l'ordine degli stili nella staffetta mista: dorso, rana, farfalla, stile libero. Studia le regole delle virate perché differiscono per stile e vengono spesso chieste nelle verifiche.",
  },
  "ef-11": {
    explain:
      "La ginnastica artistica è una disciplina che combina forza, flessibilità, coordinazione ed espressione artistica. Nelle gare, gli atleti eseguono esercizi ai vari attrezzi e vengono valutati da giudici con un punteggio. Gli attrezzi maschili sono sei (corpo libero, cavallo con maniglie, anelli, volteggio, parallele, sbarra); quelli femminili quattro (volteggio, parallele asimmetriche, trave, corpo libero).",
    deepen:
      "La valutazione in ginnastica artistica si basa su due punteggi: D-score (difficoltà degli elementi) e E-score (esecuzione tecnica, partendo da 10 e sottraendo le penalità). Gli elementi fondamentali includono: capovolta (avanti e indietro), ruota, verticale (handstand), flip (salto mortale). Al corpo libero femminile si combinano elementi acrobatici con la danza. Alla trave si eseguono salti, piroette e capriole su una superficie di soli 10 cm di larghezza. Alla sbarra si eseguono elementi di rotazione continua (kips, giant swing). La ginnastica ritmica usa attrezzi quali corda, cerchio, palla, clavette e nastro.",
    studyTips:
      "Distingui ginnastica artistica (maschile/femminile) da ginnastica ritmica (solo femminile, con attrezzi). Memorizza gli attrezzi maschili (6) e femminili (4). Ricorda i due punteggi del giudizio: D-score (difficoltà) e E-score (esecuzione). Collega gli elementi base (capovolta, verticale, ruota) a esercizi che potresti aver fatto in palestra.",
  },
  "ef-12": {
    explain:
      "Il tennis è uno sport individuale (singolo) o a coppie (doppio) in cui i giocatori si scambiano una pallina con una racchetta sopra una rete. Il campo è diviso in due metà e il gioco si svolge su diverse superfici: erba, terra rossa, cemento. Il punteggio ha una struttura particolare: 15, 30, 40 e gioco. Le partite si giocano al meglio di 3 o 5 set da 6 giochi.",
    deepen:
      "I colpi fondamentali del tennis: servizio (piatto, slice, kick), dritto (forehand), rovescio (backhand, a una o due mani), volée (in rete), smash (contro un lob), slice e topspin. Il sistema di punteggio: 0-15-30-40-gioco; se è 40-40 è deuce, poi bisogna fare due punti consecutivi (vantaggio e gioco). Il tiebreak si gioca al settimo gioco se il set è 6-6 (a 7 punti con differenza di 2). I quattro tornei del Grande Slam: Australian Open (cemento), Roland Garros (terra), Wimbledon (erba), US Open (cemento). I giochi con la racchetta includono anche: padel, squash, badminton, ping-pong (tennis tavolo).",
    studyTips:
      "Memorizza il sistema di punteggio del tennis: 15-30-40-gioco e deuce-vantaggio. Impara i nomi dei colpi fondamentali in italiano e inglese. Ricorda i quattro tornei del Grande Slam con la loro superficie. Per il padel, evidenzia le differenze principali con il tennis: campo più piccolo, uso delle pareti, rimbalzo diverso.",
  },
  "ef-13": {
    explain:
      "Le tattiche negli sport di squadra sono i piani di gioco che una squadra adotta per attaccare e difendere. Si dividono in tattiche offensive (come segnare) e difensive (come evitare che l'avversario segni). Ogni sport ha le sue tattiche tipiche: nel calcio si parla di pressing, contropiede e possesso palla; nel basket di pick-and-roll e zone defense; nella pallavolo di sistemi di gioco come il 5+1.",
    deepen:
      "Le tattiche si sviluppano su tre livelli: individuale (1 vs 1), di reparto (linea difensiva, trio d'attacco) e di squadra (schema collettivo). La difesa può essere: a uomo (ogni difensore marca un avversario specifico), a zona (ogni difensore copre una zona del campo) o mista. L'attacco può essere: organizzato (schema con ruoli fissi), libero (improvvisazione) o su palla inattiva (calcio d'angolo, punizione, rimessa). Il pressing alto è una tattica difensiva aggressiva: si recupera il pallone nella metà campo avversaria. Il contropiede sfrutta la transizione difesa-attacco con velocità. La lettura del gioco (game intelligence) è la capacità di capire cosa fare prima che accada.",
    studyTips:
      "Distingui tattiche offensive e difensive con esempi per ogni sport che studi. Memorizza i tipi di difesa: a uomo, a zona, mista, con le differenze principali. Per ogni sport, conosci almeno uno schema offensivo e uno difensivo tipico. Collega le tattiche alle situazioni di gioco: ad esempio, il pressing si usa quando si è in svantaggio.",
  },
  "ef-14": {
    explain:
      "Gli sport individuali si praticano da soli (es. nuoto, atletica, tennis singolo) mentre quelli di squadra si praticano in gruppo (es. calcio, basket, pallavolo). Negli sport individuali il risultato dipende solo dall'atleta; negli sport di squadra è necessaria la collaborazione e la comunicazione tra i compagni. Entrambe le tipologie hanno vantaggi: gli sport individuali sviluppano l'autonomia, quelli di squadra sviluppano le abilità sociali.",
    deepen:
      "La distinzione individuale/squadra non è sempre netta: la pallacanestro 3x3 è a squadra ridotta; nella staffetta ci sono componenti sia individuali sia collettive. I benefici psicologici degli sport individuali: autodisciplina, responsabilità personale, gestione della pressione solitaria. I benefici degli sport di squadra: senso di appartenenza, comunicazione, leadership, gestione del conflitto. Il talento individuale non basta negli sport di squadra: la coesione di squadra (team cohesion) è un fattore determinante per il successo. Gli sport misti (come il doppio nel tennis o la vela a equipaggio) richiedono entrambe le competenze.",
    studyTips:
      "Crea una tabella comparativa: sport individuale vs sport di squadra, con caratteristiche, esempi e benefici di ciascuno. Rifletti sulle capacità sviluppate da ogni tipo: autonomia vs comunicazione, responsabilità individuale vs di gruppo. Per la verifica, preparati a motivare quali qualità personali e sociali si sviluppano con ogni tipologia.",
  },
  "ef-15": {
    explain:
      "La preparazione atletica è il processo con cui un atleta migliora le proprie capacità fisiche attraverso l'allenamento. Si pianifica con un programma che rispetta i principi di progressività (aumentare il carico gradualmente), specificità (allenare ciò che serve per il proprio sport) e recupero (il miglioramento avviene durante il riposo). Un buon allenamento sviluppa forza, velocità, resistenza e coordinazione in modo equilibrato.",
    deepen:
      "I principi fondamentali dell'allenamento sportivo sono: sovraccarico progressivo (il carico deve essere superiore a quello abituale per stimolare l'adattamento), specificità (gli adattamenti sono specifici al tipo di allenamento), reversibilità (le capacità diminuiscono se si smette di allenarsi), individualità (ogni atleta risponde in modo diverso), periodizzazione (suddivisione dell'anno sportivo in fasi: preparatoria, competitiva, transitoria). Il carico di allenamento si misura con volume (quanto), intensità (con quanta forza/velocità) e densità (rapporto lavoro/recupero). Il supercompensazione è il fenomeno per cui dopo uno stress e un recupero adeguato, il corpo si porta a un livello superiore a quello iniziale.",
    studyTips:
      "Memorizza i principi dell'allenamento con un acronimo o una lista: progressività, specificità, recupero, reversibilità, individualità. Comprendi il concetto di supercompensazione con un grafico: stress → abbassamento → recupero → livello superiore. Studia la periodizzazione annuale con le sue fasi: sapere quando si allena di più e quando si gareggia è un concetto fondamentale.",
  },
  "ef-16": {
    explain:
      "L'anatomia del corpo umano studia la struttura del corpo: ossa, muscoli, articolazioni, organi e apparati. Per lo sport, è importante conoscere i principali gruppi muscolari, le articolazioni più sollecitate e gli apparati cardiorespiratorio e locomotore. Sapere come funziona il corpo aiuta ad allenarsi meglio e a prevenire gli infortuni.",
    deepen:
      "Il corpo umano comprende diversi apparati: locomotore (ossa + muscoli + articolazioni), cardiovascolare (cuore + vasi sanguigni), respiratorio (polmoni + vie aeree), nervoso (cervello + nervi), endocrino (ghiandole ormoni). Per lo sport, l'apparato locomotore è il principale: le ossa formano lo scheletro e sono collegate dalle articolazioni (mobili, semimobili, fisse); i muscoli si contraggono per produrre movimento. Le principali articolazioni sportive: ginocchio (flessione/estensione), anca (multiassiale), spalla (la più mobile), gomito (cerniera), caviglia (flessione plantare/dorsale). I piani di movimento: sagittale (avanti-indietro), frontale (destra-sinistra), trasversale (rotazione).",
    studyTips:
      "Studia l'anatomia in relazione allo sport: per ogni muscolo o articolazione, pensa a quale gesto sportivo coinvolge. Crea uno schema corporeo con i principali muscoli e articolazioni etichettati. Memorizza i tre piani di movimento con esempi di gesti sportivi per ciascuno. Collega l'anatomia alla prevenzione degli infortuni: articolazioni più a rischio e perché.",
  },
  "ef-17": {
    explain:
      "Il sistema muscolare è composto da oltre 600 muscoli che permettono tutti i movimenti del corpo. I muscoli si contraggono ricevendo un segnale dal sistema nervoso e producono forza. I principali gruppi muscolari per lo sport sono: quadricipite (coscia anteriore), bicipite femorale (coscia posteriore), glutei, addominali, dorsali, pettorali, deltoidi e polpacci.",
    deepen:
      "I muscoli si classificano in tre tipi: striati scheletrici (volontari, per il movimento), cardiaco (involontario, il cuore) e lisci (involontari, organi interni). I muscoli scheletrici lavorano in coppie antagoniste: quando il bicipite si contrae (agonista), il tricipite si rilassa (antagonista). I tipi di contrazione muscolare: concentrica (il muscolo si accorcia, es. salire), eccentrica (il muscolo si allunga sotto carico, es. scendere le scale), isometrica (il muscolo si contrae senza cambiare lunghezza, es. plank). Le fibre muscolari si dividono in tipo I (lente, resistenti, aerobiche, rosse) e tipo II (veloci, potenti, anaerobiche, bianche). Gli atleti di endurance hanno più fibre di tipo I, gli sprinter di tipo II.",
    studyTips:
      "Memorizza i principali gruppi muscolari con la loro posizione e funzione (es. quadricipite = estensione del ginocchio). Studia le coppie antagoniste più importanti: bicipite-tricipite, quadricipite-bicipite femorale. Distingui i tre tipi di contrazione muscolare con un esempio per ciascuno. Le fibre di tipo I e II sono fondamentali per capire le differenze tra atleti di resistenza e di potenza.",
  },
  "ef-18": {
    explain:
      "Il sistema scheletrico è composto da 206 ossa che formano la struttura portante del corpo. Le ossa proteggono gli organi interni, supportano il peso corporeo e forniscono i punti di attacco per i muscoli. Le articolazioni sono i punti dove due ossa si incontrano e permettono il movimento. Le principali ossa dello sport: femore (la più lunga), tibia e perone, omero, vertebre.",
    deepen:
      "Le ossa si classificano per forma: lunghe (femore, omero), corte (vertebre), piatte (scapola, cranio), irregolari (vertebre). Le articolazioni per mobilità: diartrosi o articolazioni mobili (ginocchio, spalla, anca), anfiartrosi o semimobili (colonna vertebrale), sinartrosi o fisse (cranio). I componenti di un'articolazione sinoviale: capsula articolare, membrana sinoviale, liquido sinoviale (lubrificazione), cartilagine ialina (ammortizzazione), legamenti (connettono osso-osso). I tendini collegano muscolo a osso; i legamenti collegano osso a osso. La densità ossea aumenta fino ai 30 anni e poi tende a diminuire: l'esercizio fisico la mantiene alta, la sedentarietà la riduce.",
    studyTips:
      "Impara la classificazione delle ossa per forma con almeno due esempi per tipo. Distingui articolazioni mobili, semimobili e fisse con esempi del corpo. Chiarisci la differenza tra tendini (muscolo-osso) e legamenti (osso-osso): confonderli è un errore frequente. Collega il sistema scheletrico agli infortuni più comuni nello sport (distorsioni, fratture, tendiniti).",
  },
  "ef-19": {
    explain:
      "Il sistema cardiovascolare comprende il cuore e i vasi sanguigni (arterie, vene, capillari). Il cuore pompa il sangue che porta ossigeno e nutrienti ai muscoli e rimuove l'anidride carbonica. Durante l'esercizio fisico, il cuore batte più velocemente per soddisfare la maggiore richiesta di ossigeno dei muscoli. L'allenamento regolare rende il cuore più efficiente.",
    deepen:
      "La frequenza cardiaca (FC) a riposo degli atleti allenati può scendere a 40-50 bpm (bradicardia da allenamento) contro 70-80 bpm di un sedentario. La gittata sistolica (quantità di sangue per battito) aumenta con l'allenamento. La gittata cardiaca = FC × gittata sistolica. La pressione arteriosa si misura con sistolica (pressione durante la contrazione) e diastolica (a riposo). L'esercizio aerobico regolare abbassa la pressione, riduce il colesterolo LDL e aumenta quello HDL, riduce il rischio di malattie cardiovascolari. La zona di frequenza cardiaca target per l'allenamento aerobico è il 60-80% della FC massima teorica (220 - età). L'ipertensione, la principale malattia cardiovascolare, è fortemente influenzata dallo stile di vita.",
    studyTips:
      "Memorizza la formula della FC massima teorica: 220 - età. Calcola la zona aerobica ottimale per una persona di 16 anni: 60-80% di (220-16) = 122-163 bpm. Studia gli effetti dell'allenamento sul cuore: bradicardia, aumento gittata sistolica, miglioramento pressione arteriosa. Collega questi adattamenti alla prevenzione delle malattie cardiovascolari.",
  },
  "ef-20": {
    explain:
      "La respirazione fornisce ossigeno ai muscoli durante lo sforzo fisico. Quando si fa esercizio, il ritmo respiratorio aumenta per portare più ossigeno al sangue e ai muscoli. Il VO2 max è il valore massimo di ossigeno che un atleta può consumare al minuto per chilogrammo di peso corporeo. È considerato il miglior indicatore della capacità aerobica: più alto è, meglio si rende nelle attività di resistenza.",
    deepen:
      "La respirazione ha fasi di inspirazione (aria entra: diaframma si abbassa, polmoni si espandono) ed espirazione (aria esce: diaframma sale). Negli sport aerobici la respirazione è ritmica e diaframmatica. La soglia anaerobica è il punto in cui la produzione di acido lattico supera la capacità di smaltimento: sopra questa soglia l'atleta non può mantenere lo sforzo a lungo. Il VO2 max si esprime in ml/kg/min: valori élite superano 70 ml/kg/min (Kipchoge ~85, Pogacar ~97). Si migliora con allenamento aerobico continuo e interval training. La frequenza respiratoria a riposo è 12-20 atti/min; durante esercizio massimale può arrivare a 40-60 atti/min. L'iperventilazione (eccesso di respirazione) può causare vertigini per eccessiva eliminazione di CO2.",
    studyTips:
      "Comprendi cosa misura il VO2 max e perché è importante: è il tetto della capacità aerobica. Memorizza la formula: ml di O2 / kg / min. Studia la soglia anaerobica e cosa succede quando si supera: produzione di lattato, bruciore muscolare, impossibilità di continuare. Collega respiro e sport: sport di resistenza = aerobico = VO2 max alto; sprint = anaerobico = ATP-PC e lattato.",
  },
  "ef-21": {
    explain:
      "Gli infortuni sportivi sono lesioni che si verificano durante l'attività fisica. I più comuni sono: distorsione (lesione ai legamenti), stiramento e strappo muscolare, tendinite, frattura. La prevenzione si basa su riscaldamento adeguato, tecnica corretta e attrezzatura idonea. Il primo soccorso per gli infortuni acuti segue il protocollo RICE: Rest (riposo), Ice (ghiaccio), Compression (compressione), Elevation (elevazione).",
    deepen:
      "Le distorsioni si classificano in 3 gradi: I (stiramento del legamento), II (rottura parziale), III (rottura completa). Lo stiramento muscolare è un danno alle fibre muscolari per sovraccarico; lo strappo è più grave con rottura di più fibre. La tendinite è l'infiammazione di un tendine, spesso da sovraccarico cronico. La contrattura è una contrazione involontaria e dolorosa. Il DOMS (Delayed Onset Muscle Soreness) è l'indolenzimento muscolare a insorgenza ritardata, 24-48h dopo l'esercizio intenso, causato da microlesioni alle fibre (normale e non pericoloso). Il protocollo RICE va applicato nelle prime 48-72 ore. Per gli infortuni gravi, non spostare l'infortunato e chiamare i soccorsi. La propriocezione (senso della posizione articolare) è fondamentale per prevenire le distorsioni.",
    studyTips:
      "Memorizza il protocollo RICE con le quattro fasi: Rest, Ice, Compression, Elevation, e quando si applica (infortuni acuti, prime 48-72h). Studia la classificazione delle distorsioni in tre gradi: questo è molto frequente nelle verifiche. Distingui stiramento (poche fibre) da strappo (molte fibre). Collega prevenzione e infortuni: cosa fare prima (riscaldamento), durante (tecnica corretta) e dopo (defaticamento).",
  },
  "ef-22": {
    explain:
      "L'alimentazione dello sportivo deve fornire energia per l'allenamento e i nutrienti per il recupero. I macronutrienti principali sono: carboidrati (la principale fonte di energia durante lo sport), proteine (per costruire e riparare i muscoli) e grassi (energia di riserva). L'idratazione è fondamentale: anche una leggera disidratazione riduce la performance. Prima dell'allenamento si mangia leggero 2-3 ore prima; dopo si mangia entro 30-60 minuti per il recupero.",
    deepen:
      "I carboidrati sono il carburante principale degli sport di potenza e resistenza: si immagazzinano come glicogeno nei muscoli e nel fegato. Le proteine sono necessarie per la sintesi proteica muscolare (ipertrofia): il fabbisogno proteico di uno sportivo è 1,4-2,0 g/kg/giorno (vs 0,8 g/kg del sedentario). I grassi sono usati come fonte energetica nelle attività aerobiche a bassa intensità. La finestra anabolica (30-60 min dopo l'allenamento) è il momento ottimale per assumere proteine e carboidrati per favorire il recupero. L'idratazione: bisogna bere prima, durante e dopo l'attività. La disidratazione del 2% riduce la performance del 10-20%. Gli integratori (proteine in polvere, creatina, BCAA) sono utili solo se la dieta base non copre i fabbisogni. Per gli sport di endurance si usa il carboidrate loading (carica di carboidrati) nei giorni precedenti la gara.",
    studyTips:
      "Memorizza il ruolo dei tre macronutrienti nello sport: carboidrati=energia immediata, proteine=costruzione muscolare, grassi=energia di riserva. Studia il timing dei pasti: 2-3h prima per non gareggiare a stomaco pieno, entro 60 min dopo per il recupero. Ricorda l'importanza dell'idratazione con i numeri: -2% di disidratazione = -10-20% di performance.",
  },
  "ef-23": {
    explain:
      "Il doping è l'uso di sostanze o metodi vietati per migliorare artificialmente la performance sportiva. È considerato contrario all'etica dello sport perché crea una competizione sleale e mette a rischio la salute degli atleti. La WADA (Agenzia Mondiale Antidoping) pubblica ogni anno la lista delle sostanze proibite e supervisiona i controlli. Gli atleti sono soggetti a controlli antidoping sia in gara che fuori gara.",
    deepen:
      "Le principali categorie di sostanze dopanti: steroidi anabolizzanti (aumentano la massa muscolare, effetti collaterali gravi come danni al fegato, cuore, sistema riproduttivo), eritropoietina/EPO (aumenta i globuli rossi e l'apporto di ossigeno, usata nel ciclismo, rischio trombosi), ormone della crescita (GH), stimolanti (anfetamine, cocaina), beta-bloccanti (usati in sport di precisione come tiro con l'arco), diuretici (per perdere peso rapidamente). Il doping tecnologico riguarda metodi come trasfusioni di sangue e manipolazione genetica. Le sanzioni: squalifica temporanea (4 anni per prima infrazione grave) o a vita, ritiro delle medaglie, restituzione dei premi. Il caso più famoso: Ben Johnson, 100m Seoul 1988.",
    studyTips:
      "Memorizza la definizione di doping e il ruolo della WADA. Studia le principali categorie di sostanze con un effetto e un rischio per ciascuna. Ricorda le sanzioni principali: squalifica temporanea o a vita. Rifletti sull'etica: perché il doping è considerato contrario ai valori dello sport? Collega il doping al fair play.",
  },
  "ef-24": {
    explain:
      "Lo sport paraolimpico è lo sport praticato da atleti con disabilità fisiche, visive o intellettive. Le Paralimpiadi si svolgono ogni quattro anni nella stessa sede delle Olimpiadi. Gli atleti sono classificati in categorie in base al tipo e al grado di disabilità per garantire competizioni eque. Gli sport paraolimpici includono: atletica, nuoto, ciclismo, tennis in carrozzina, basket in carrozzina, scherma in carrozzina e molti altri.",
    deepen:
      "Le categorie di disabilità riconosciute dal Comitato Paraolimpico Internazionale (IPC) sono: disabilità muscolo-scheletriche (amputati, paralisi cerebrale), disabilità visive (cecità parziale o totale), disabilità intellettive. Il sistema di classificazione assegna a ogni atleta una classe funzionale per comparare atleti con livelli simili di disabilità. Le Paralimpiadi moderne iniziarono a Roma nel 1960. Il Comitato Paraolimpico Italiano (CIP) organizza lo sport paralimpico in Italia. Sport specifici paraolimpici: goalball (non vedenti, con palla sonora), bocce paraolimpiche (BC), sledge hockey (su ghiaccio, con slitta). Lo sport paraolimpico promuove valori di inclusione, rispetto e uguaglianza.",
    studyTips:
      "Studia la storia delle Paralimpiadi: quando e dove iniziarono, relazione con le Olimpiadi. Memorizza le categorie principali di disabilità riconosciute dal IPC. Ricorda alcuni sport esclusivamente paraolimpici come il goalball. Rifletti sui valori dello sport paraolimpico: inclusione, superamento dei limiti, rispetto della diversità.",
  },
  "ef-25": {
    explain:
      "I Giochi Olimpici sono la più importante competizione sportiva internazionale, con atleti da tutto il mondo che gareggiano ogni quattro anni. Esistono i Giochi Estivi e i Giochi Invernali. Nacquero nell'Antica Grecia nel 776 a.C. e furono ripristinati in epoca moderna nel 1896 ad Atene grazie al barone Pierre de Coubertin. I valori olimpici sono: eccellenza, rispetto e amicizia.",
    deepen:
      "I Giochi Olimpici antichi si svolgevano ogni quattro anni (periodo chiamato Olimpiade) a Olimpia, in onore di Zeus. Furono aboliti dall'imperatore romano Teodosio nel 393 d.C. Pierre de Coubertin fondò il Comitato Olimpico Internazionale (CIO) nel 1894 e organizzò i primi Giochi Moderni ad Atene nel 1896. Il motto olimpico è 'Citius, Altius, Fortius' (Più veloce, Più alto, Più forte), a cui è stato aggiunto 'Communiter' (Insieme) nel 2021. I cinque anelli olimpici rappresentano i cinque continenti e sono legati insieme a simboleggiare l'amicizia tra i popoli. La torcia olimpica viene accesa a Olimpia e portata fino alla sede dei Giochi. I Giochi Invernali iniziarono nel 1924 a Chamonix. I Giochi Olimpici Giovanili (Youth Olympic Games) sono per atleti di 15-18 anni.",
    studyTips:
      "Memorizza le date chiave: 776 a.C. (Olimpiadi antiche), 393 d.C. (abolizione), 1896 Atene (Olimpiadi moderne). Studia i valori olimpici: eccellenza, rispetto, amicizia, e il motto Citius-Altius-Fortius. Ricorda il significato dei cinque anelli. Collega Coubertin alla fondazione del CIO (1894) e ai primi Giochi Moderni (1896). Per l'esame, potresti dover descrivere le differenze tra Olimpiadi antiche e moderne.",
  },
  "ef-26": {
    explain:
      "Lo sport nella società moderna ha assunto un ruolo molto importante: non è solo attività fisica ma anche fenomeno sociale, economico e culturale. Lo sport professionistico è una grande industria con squadre, contratti miliardari, sponsor e media. Lo sport amatoriale è praticato per salute, divertimento e socializzazione. I media (tv, internet, social) hanno trasformato lo sport in intrattenimento globale.",
    deepen:
      "Lo sport come fenomeno sociale: favorisce l'integrazione (atleti di origini diverse in una stessa squadra), sviluppa valori come il rispetto delle regole, la cooperazione e la gestione della sconfitta. Lo sport come industria: il calcio europeo genera decine di miliardi di euro ogni anno; gli atleti top sono marchi commerciali (sponsor, social media). Lo sport e i media: la diritti televisivi valgono miliardi; il live streaming e i social hanno cambiato il modo di seguire le gare. Lo sport e la politica: le Olimpiadi sono state usate per boicottaggi (1980 Mosca, 1984 Los Angeles), il caso apartheid in Sud Africa, le proteste dei Black Power alle Olimpiadi di Città del Messico 1968. Lo sport e la salute pubblica: le politiche sportive promuovono l'attività fisica per ridurre obesità, diabete e malattie cardiovascolari. Le federazioni sportive nazionali e internazionali regolano le discipline e organizzano le competizioni.",
    studyTips:
      "Analizza lo sport come fenomeno multidimensionale: aspetto fisico, sociale, economico, mediatico e politico. Studia almeno un esempio per ogni dimensione: es. sport e politica → boicottaggio Olimpiadi 1980. Rifletti sui valori positivi dello sport (inclusione, fair play) e sui problemi (corruzione, violenza negli stadi, doping). Collega lo sport alla salute pubblica: i benefici dell'attività fisica regolare sulla popolazione.",
  },
  "ef-27": {
    explain:
      "Le arti marziali sono discipline di combattimento che includono sia aspetti tecnici che valori etici e filosofici. Le principali di origine asiatica sono: judo, karate, taekwondo, kung fu, aikido e jujutsu. I sport da combattimento moderni includono: boxe, lotta libera, lotta greco-romana, MMA (Mixed Martial Arts). Molte arti marziali sono discipline olimpiche: judo, karate, taekwondo, lotta, boxe.",
    deepen:
      "Il judo (via della cedevolezza) è stato fondato da Jigoro Kano nel 1882 in Giappone; si basa su proiezioni e immobilizzazioni a terra. Il karate (mano vuota) ha origine a Okinawa; prevede kata (sequenze di tecniche) e kumite (combattimento). Il taekwondo coreano privilegia le calci alte e veloci; è olimpico dal 2000 a Sydney. L'aikido usa la forza dell'avversario contro di lui, senza attaccare. Le cinture indicano il livello: bianca (principiante) → nera (maestro). La filosofia delle arti marziali enfatizza rispetto, disciplina, controllo, non violenza. La boxe è divisa in categorie di peso (da minimosca a supermassimi). Le MMA combinano tecniche in piedi (striking) e a terra (grappling). La lotta si divide in libera (prese a tutto il corpo) e greco-romana (solo dalla vita in su).",
    studyTips:
      "Studia le principali arti marziali olimpiche con il loro paese di origine e le tecniche caratteristiche. Ricorda la filosofia comune: rispetto, disciplina, non violenza, miglioramento continuo. Distingui arti marziali tradizionali (judo, karate, aikido) da sport da combattimento moderni (boxe, MMA). Memorizza il sistema delle cinture e il suo significato.",
  },
  "ef-28": {
    explain:
      "Gli sport invernali si praticano sulla neve o sul ghiaccio. I più diffusi sono: sci alpino, sci di fondo, snowboard, pattinaggio su ghiaccio, hockey su ghiaccio, biathlon e salto con gli sci. Si gareggia ai Giochi Olimpici Invernali ogni quattro anni. Gli sport invernali richiedono attrezzatura specifica e condizioni climatiche particolari, ma alcuni si praticano anche al coperto (pattinaggio, hockey).",
    deepen:
      "Lo sci alpino comprende le discipline: discesa libera (la più veloce, ~130 km/h), super-G, slalom gigante e slalom speciale; il combinato alpino e il parallelo. Lo sci di fondo usa uno stile classico (movimenti alternati) e uno skating (simile al pattinaggio). Il biathlon combina sci di fondo e tiro a segno (5 colpi, penalità per ogni mancato). Il salto con gli sci valuta la distanza e lo stile (punti in entrambe). Il pattinaggio di figura include elementi acrobatici (piruette, salti: axel, lutz, rittberger, flip, salchow, toe loop) e viene giudicato anche per l'espressione artistica. L'hockey su ghiaccio: 6 giocatori per parte, porta piccola, stick per guidare il disco (puck). Il curling è detto 'scacchi sul ghiaccio': si fanno scorrere pietre verso il bersaglio (house).",
    studyTips:
      "Memorizza i principali sport invernali olimpici e la loro categoria (neve o ghiaccio). Per lo sci alpino, studia le discipline in ordine di velocità: discesa → super-G → gigante → slalom. Ricorda le discipline meno note ma interessanti: biathlon (sci + tiro), curling (strategia), salto con gli sci (distanza + stile). Collega gli sport invernali ai Giochi Olimpici Invernali.",
  },
  "ef-29": {
    explain:
      "Lo yoga è una disciplina di origine indiana che combina posture fisiche (asana), controllo del respiro (pranayama) e meditazione. È praticato per migliorare flessibilità, forza, equilibrio e benessere mentale. Le discipline orientali simili includono tai chi (cinese, movimenti lenti e fluidi) e pilates (più occidentale, focalizzato sul core). Queste discipline sono complementari allo sport tradizionale e sempre più usate nel recupero degli atleti.",
    deepen:
      "Lo yoga ha diverse correnti: hatha yoga (base, posture e respirazione), ashtanga yoga (serie fisse di posture, dinamico), vinyasa yoga (movimenti sincronizzati al respiro), iyengar yoga (precisione delle posture con attrezzi). Gli effetti fisici: miglioramento della flessibilità, rafforzamento muscolare (soprattutto core), migliore equilibrio e propriocezione. Gli effetti mentali: riduzione dello stress e dell'ansia (abbassa il cortisolo), miglioramento della concentrazione, mindfulness. Il tai chi chuan è un'arte marziale cinese praticata con movimenti lenti e meditativi; riduce lo stress e migliora l'equilibrio (utile per anziani). Il pilates, sviluppato da Joseph Pilates, si focalizza sulla stabilizzazione del core, postura e respirazione. Molte squadre sportive professionistiche usano yoga e pilates per il recupero e la prevenzione degli infortuni.",
    studyTips:
      "Distingui yoga, tai chi e pilates con le loro origini e caratteristiche principali. Studia i benefici fisici e mentali dello yoga: flessibilità, forza core, riduzione stress. Ricorda che queste discipline sono complementari allo sport tradizionale e usate nel recupero. Per l'esame, preparati a spiegare perché atleti professionisti integrano yoga e pilates nei loro programmi.",
  },
  "ef-30": {
    explain:
      "Il fair play è il rispetto delle regole, degli avversari, degli arbitri e dello spirito del gioco. Significa competere lealmente, senza cercare di imbrogliare o ottenere vantaggi sleali. L'etica sportiva riguarda i valori che guidano il comportamento nello sport: rispetto, onestà, lealtà, solidarietà. Un atleta che pratica il fair play vince e perde con dignità.",
    deepen:
      "Il fair play formale riguarda il rispetto delle regole scritte (non fare fallo deliberato, non simulare). Il fair play informale riguarda i valori non scritti: congratularsi con l'avversario, non approfittare di un infortunio avversario, rispettare l'arbitro anche quando si è in disaccordo. Il Codice di Etica Sportiva del Consiglio d'Europa (1992) definisce il fair play come 'molto di più che rispettare le regole'. Il CIO e le federazioni internazionali premiano il fair play con riconoscimenti specifici (es. Premio Fair Play FIFA). Episodi famosi di fair play: Ivan Fernandez Anaya (cross country 2012) che rallentò per far vincere il rivale, Abel Mutai, che si era fermato pensando di aver tagliato il traguardo. I comportamenti contrari al fair play: violenza, insulti, doping, corruzione delle gare, simulazione. L'educazione al fair play inizia dal gioco dei bambini: rispettare il turno, accettare le sconfitte, collaborare.",
    studyTips:
      "Distingui fair play formale (rispetto delle regole scritte) da informale (valori non scritti). Studia il Codice di Etica Sportiva e il ruolo del CIO nel promuovere il fair play. Memorizza almeno un esempio concreto di fair play nello sport. Collega fair play e doping: il doping è la negazione del fair play. Rifletti su come i valori etici dello sport si applicano anche nella vita quotidiana.",
  },
  // edf-31 through edf-70 — from partial file
  ...edfisica31_70,
};
// ---------------------------------------------------------------------------
import religione31_70 from "./partials/religione_31_70";

/**
 * Topic-specific responses for Religione.
 * Keys are topic IDs (rel-01 … rel-70).
 */
export const RELIGIONE_RESPONSES: Record<string, TopicResponses> = {
  "rel-01": {
    explain:
      "Le principali religioni del mondo sono il Cristianesimo, l'Islam, l'Induismo, il Buddhismo e l'Ebraismo. Ogni religione ha i suoi testi sacri, le sue pratiche e i suoi valori. Le religioni cercano di rispondere alle grandi domande della vita: da dove veniamo, qual è il senso dell'esistenza, cosa succede dopo la morte. Esistono anche molte religioni tradizionali e animiste nei diversi continenti.",
    deepen:
      "Le religioni si classificano in monoteiste (un solo Dio: Ebraismo, Cristianesimo, Islam), politeiste (molti dei: Induismo nelle sue forme tradizionali, religioni antiche) e non teiste (non centrate su un Dio: Buddhismo, Taoismo). La sociologia delle religioni studia il ruolo che la fede svolge nella vita individuale e collettiva. Il fenomeno della secolarizzazione — la riduzione del ruolo della religione nella sfera pubblica — è una delle caratteristiche delle società occidentali moderne. Tuttavia, il risveglio religioso in Africa, Asia e America Latina mostra che la religione rimane una forza vitale nel mondo.",
    studyTips:
      "Crea una tabella riassuntiva con le cinque grandi religioni: nome, testo sacro, numero di fedeli, area geografica principale. Per ogni religione, impara una caratteristica distintiva fondamentale. Studia le categorie (monoteismo, politeismo, non teismo) come griglia interpretativa per classificare qualsiasi religione.",
  },
  "rel-02": {
    explain:
      "L'Ebraismo è la più antica delle tre grandi religioni monoteiste abraamiche. I suoi fedeli si chiamano ebrei e credono in un unico Dio (YHWH). Il testo sacro è la Torah, i primi cinque libri della Bibbia. L'alleanza tra Dio e il popolo ebraico è il concetto centrale: Dio ha scelto Abramo e i suoi discendenti come popolo particolare. Il Sabato (Shabbat) è il giorno sacro di riposo dal tramonto del venerdì al tramonto del sabato.",
    deepen:
      "L'Ebraismo si articola in correnti principali: Ortodosso (piena osservanza della Halakhà, la legge ebraica), Conservatore (osservanza moderata con adattamenti), Riformato (forte adattamento alla modernità), Ricostruzionista. Il Talmud è la grande raccolta di discussioni rabbiniche sulla legge ebraica; la Mishnah e la Gemara ne sono le due parti principali. Le festività ebraiche principali: Rosh Hashanà (Capodanno), Yom Kippur (giorno dell'espiazione), Pesach (Pasqua, ricorda l'Esodo dall'Egitto), Hanukkah (festa delle luci), Purim. La Shoah (Olocausto) — sterminio di sei milioni di ebrei durante il regime nazista — è un evento centrale nella coscienza ebraica moderna.",
    studyTips:
      "Studia l'Ebraismo partendo dalla Torah e dall'alleanza con Dio come concetti fondamentali. Memorizza le festività principali con il loro significato. Comprendi la distinzione tra Ebraismo come religione e identità culturale-etnica: essere ebrei non è solo una questione di fede. La Shoah va studiata con rispetto: è uno degli eventi più tragici del Novecento.",
  },
  "rel-03": {
    explain:
      "Il Cristianesimo nasce in Palestina nel I secolo d.C. dalla predicazione di Gesù di Nazaret. I cristiani credono che Gesù sia il Figlio di Dio incarnato, morto in croce e risorto. Il testo sacro è la Bibbia, composta dall'Antico Testamento (ereditato dall'Ebraismo) e dal Nuovo Testamento. Le tre grandi famiglie cristiane sono: la Chiesa cattolica, le Chiese ortodosse e le Chiese protestanti.",
    deepen:
      "Il Cristianesimo si diffuse nell'Impero Romano a partire dal I secolo, inizialmente perseguitato, poi riconosciuto con l'Editto di Milano di Costantino (313 d.C.) e infine religione ufficiale dell'Impero con Teodosio (380 d.C.). Il Grande Scisma del 1054 divise la Chiesa in cattolica (Roma) e ortodossa (Costantinopoli). La Riforma protestante del XVI secolo (Lutero, Calvino) produsse ulteriori divisioni. I concetti teologici chiave del Cristianesimo: Trinità (Padre, Figlio e Spirito Santo), Incarnazione, Redenzione, Resurrezione, Salvezza per grazia e fede. I sette sacramenti cattolici sono i riti principali della vita cristiana.",
    studyTips:
      "Studia la storia del Cristianesimo per tappe: nascita → persecuzioni → riconoscimento imperiale → Scisma del 1054 → Riforma protestante → situazione attuale. Impara le differenze tra le tre grandi famiglie: cattolici (primato del Papa), ortodossi (concili ecumenici), protestanti (sola Scriptura, sola fide). I concetti teologici di Trinità e Incarnazione sono fondamentali.",
  },
  "rel-04": {
    explain:
      "L'Islam è la religione rivelata al profeta Maometto in Arabia nel VII secolo d.C. I fedeli si chiamano musulmani e credono in Allah, unico Dio. Il testo sacro è il Corano, considerato la parola diretta di Dio rivelata a Maometto. I cinque Pilastri dell'Islam sono i doveri fondamentali: professione di fede (Shahada), preghiera cinque volte al giorno (Salat), digiuno nel mese di Ramadan (Sawm), elemosina ai poveri (Zakat) e pellegrinaggio alla Mecca (Hajj).",
    deepen:
      "L'Islam si divide in due grandi correnti: Sunniti (circa 85% dei musulmani, seguono la Sunna, tradizione del profeta) e Sciiti (circa 15%, riconoscono come autorità i discendenti di Alì, cugino del profeta). La legge islamica si chiama Sharia e regola tutti gli aspetti della vita. La Mecca, in Arabia Saudita, è la città più sacra dell'Islam: ospita la Kaaba, verso cui i musulmani si rivolgono nella preghiera. Il Ramadan è il mese del digiuno dal sorgere al tramonto del sole. L'Islam ha avuto un'enorme influenza sulla scienza, la filosofia, la matematica e l'arte nel Medioevo (trasmissione del sapere greco all'Europa).",
    studyTips:
      "Memorizza i cinque Pilastri dell'Islam come struttura fondamentale della vita musulmana. Studia la distinzione Sunniti/Sciiti con le origini storiche del conflitto (successione a Maometto). Il Corano va distinto dagli Hadith (detti e azioni del profeta): insieme formano le fonti principali del diritto islamico. L'influenza islamica sulla scienza medievale è un tema frequente nelle verifiche interdisciplinari.",
  },
  "rel-05": {
    explain:
      "L'Induismo è la religione più antica del mondo, nata in India circa 3500 anni fa. È una religione molto varia, senza un fondatore unico né un testo sacro esclusivo. I concetti principali sono: Brahman (l'unica realtà assoluta), l'anima individuale (Atman), il karma (la legge delle conseguenze delle azioni), la reincarnazione (samsara) e la moksha (liberazione dal ciclo delle rinascite). I testi sacri principali sono i Veda, le Upanishad e la Bhagavad Gita.",
    deepen:
      "L'Induismo è una tradizione politeista nelle sue forme popolari ma tende al monismo filosofico: gli dei sono manifestazioni del Brahman unico. Le tre principali divinità sono Brahma (creatore), Vishnu (conservatore, con le sue incarnazioni/avatar come Rama e Krishna) e Shiva (distruttore-rigeneratore). Il sistema delle caste (varna) — sacerdoti brahmani, guerrieri, mercanti, servitori — è stato storicamente legato all'Induismo ma è oggi criticato e in trasformazione. La Bhagavad Gita è il testo più letto: racconta il dialogo tra l'eroe Arjuna e il dio Krishna che gli spiega il dharma (dovere), il karma e i percorsi di liberazione. Yoga e meditazione hanno radici induiste.",
    studyTips:
      "Studia i concetti chiave dell'Induismo come sistema coerente: Brahman (tutto è uno) → Atman (anima individuale = Brahman) → karma (ogni azione ha conseguenze) → samsara (ciclo delle rinascite) → moksha (liberazione). Impara le tre divinità principali (Trimurti) con le loro funzioni. Distingui Induismo filosofico (non dualismo delle Upanishad) dall'Induismo devozionale popolare (culto degli dei).",
  },
  "rel-06": {
    explain:
      "Il Buddhismo nacque in India nel V secolo a.C. dalla predicazione di Siddhartha Gautama, detto il Buddha (l'Illuminato). Il Buddha non è un dio ma un essere umano che raggiunse l'illuminazione. L'insegnamento centrale sono le Quattro Nobili Verità: la vita è sofferenza (dukkha), la sofferenza nasce dal desiderio, si può porre fine alla sofferenza, il modo per farlo è l'Ottuplice Sentiero. L'obiettivo è raggiungere il Nirvana, la liberazione dalla sofferenza.",
    deepen:
      "Il Buddhismo si divide in due tradizioni principali: Theravada (la via degli Anziani, seguita in Sri Lanka, Tailandia, Cambogia; enfatizza la meditazione individuale) e Mahayana (il Grande Veicolo, diffuso in Cina, Giappone, Corea, Tibet; introduce la figura del Bodhisattva, essere illuminato che rimanda il Nirvana per aiutare gli altri). Il Buddhismo Tibetano (Vajrayana) include pratiche tantriche e la figura del Dalai Lama. Il karma nel Buddhismo è diverso dall'Induismo: non è un destino fisso ma la somma delle intenzioni. La meditazione (samatha e vipassana) è la pratica centrale. Il Buddhismo non ha un Dio creatore e può essere considerato una filosofia etica più che una religione teista.",
    studyTips:
      "Memorizza le Quattro Nobili Verità e l'Ottuplice Sentiero come nucleo dell'insegnamento buddhista. Distingui le due tradizioni principali: Theravada (individuale, meditazione) vs Mahayana (collettivo, Bodhisattva). Studia il concetto di Nirvana: non è un paradiso ma l'estinzione del desiderio e della sofferenza. Il confronto con l'Induismo (da cui il Buddhismo nasce come riforma) è utile per capire entrambe le tradizioni.",
  },
  "rel-07": {
    explain:
      "La Bibbia è il testo sacro del Cristianesimo, composta da 73 libri (per i cattolici) o 66 (per i protestanti). Si divide in Antico Testamento (prima di Cristo, condiviso con l'Ebraismo) e Nuovo Testamento (scritti cristiani). L'Antico Testamento narra la storia del popolo di Israele e l'alleanza con Dio; il Nuovo racconta la vita di Gesù, le lettere degli apostoli e l'Apocalisse. La Bibbia è scritta da molti autori in un arco di oltre mille anni.",
    deepen:
      "L'Antico Testamento si divide in tre grandi parti: Pentateuco (i cinque libri di Mosè: Genesi, Esodo, Levitico, Numeri, Deuteronomio), Libri storici (Giosuè, Giudici, Re, ecc.) e Libri sapienziali e profetici (Salmi, Proverbi, Isaia, Geremia, ecc.). Il Nuovo Testamento si divide in: Vangeli (Matteo, Marco, Luca, Giovanni — vita e insegnamento di Gesù), Atti degli Apostoli (la prima Chiesa), Lettere Paoline e Cattoliche (istruzioni alle prime comunità) e Apocalisse (visione profetica di Giovanni). La traduzione della Bibbia dal greco e dall'ebraico alle lingue moderne è stata fondamentale per la Riforma protestante (Lutero tradusse la Bibbia in tedesco nel 1522). L'ispirazione divina della Bibbia è interpretata diversamente: letterale (fondamentalismo) o come ispirazione che passa attraverso autori umani con la loro cultura (interpretazione critico-letteraria).",
    studyTips:
      "Studia la struttura della Bibbia come mappa: Antico Testamento (Pentateuco → Storici → Sapienziali e Profetici) e Nuovo Testamento (Vangeli → Atti → Lettere → Apocalisse). Impara i quattro Vangeli e i loro autori tradizionali. Comprendi la differenza tra canone cattolico (73 libri) e protestante (66 libri) e perché esistono. La questione dell'ispirazione biblica è centrale per capire le diverse letture del testo sacro.",
  },
  "rel-08": {
    explain:
      "Gesù di Nazaret nacque in Palestina circa 2000 anni fa. Visse per circa 33 anni ed esercitò la sua missione pubblica per circa tre anni. Il suo messaggio centrale era il regno di Dio, l'amore per il prossimo e la misericordia. Guarì i malati, perdonò i peccatori e annunciò la risurrezione dei morti. Fu crocifisso a Gerusalemme sotto Ponzio Pilato e, secondo la fede cristiana, risuscitò il terzo giorno.",
    deepen:
      "Le fonti storiche su Gesù includono i Vangeli (fonti cristiane), ma anche lo storico ebraico Flavio Giuseppe e lo storico romano Tacito, che lo menzionano. La distinzione tra il Gesù storico (l'uomo vissuto in Palestina nel I sec.) e il Cristo della fede (il Figlio di Dio risuscitato) è centrale nella teologia moderna. Il messaggio di Gesù si concentra sull'amore di Dio per tutti gli esseri umani, sul perdono, sulla difesa dei poveri e degli emarginati, sull'interiorizzazione della legge morale. Le parabole (il Figliol Prodigo, il Buon Samaritano, il Padre misericordioso) sono lo strumento narrativo preferito di Gesù per trasmettere il suo insegnamento. Il titolo Cristo (Messia in greco) significa 'l'Unto', il re atteso dal popolo di Israele.",
    studyTips:
      "Studia Gesù in due dimensioni: la figura storica (fonti, contesto della Palestina del I sec.) e la figura teologica (come i cristiani lo interpretano). Impara le parabole più famose con il loro messaggio centrale. Comprendi il significato dei titoli: Messia, Figlio di Dio, Signore, Figlio dell'uomo. La crocifissione e la risurrezione sono gli eventi teologicamente centrali del Cristianesimo.",
  },
  "rel-09": {
    explain:
      "La Chiesa cattolica è la più grande comunità cristiana al mondo, con oltre un miliardo di fedeli. È guidata dal Papa, vescovo di Roma, considerato successore di San Pietro. La struttura gerarchica comprende: Papa, cardinali, vescovi, sacerdoti e diaconi. La storia della Chiesa abbraccia 2000 anni, con momenti di grande splendore culturale e periodi bui (persecuzioni, Inquisizione, Crociate). Il Concilio Vaticano II (1962–65) ha avviato una profonda riforma.",
    deepen:
      "La storia della Chiesa si può periodizzare in: Chiesa delle origini e dei martiri (I–III sec.), Chiesa dell'Impero Romano e Padri della Chiesa (IV–V sec.), Chiesa medievale (VI–XV sec., con sviluppo del monachesimo, scisma del 1054, Crociate, Inquisizione), Riforma e Controriforma (XVI sec.), Chiesa moderna (XVII–XIX sec., perdita degli stati pontifici), Chiesa contemporanea (XX–XXI sec., Vaticano II, dialogo ecumenico e interreligioso). La struttura amministrativa della Chiesa è organizzata in parrocchie → diocesi → province ecclesiastiche → conferenze episcopali nazionali → Santa Sede. La dottrina si fonda su Scrittura, Tradizione e Magistero (insegnamento ufficiale della Chiesa). I papi più influenti del Novecento: Pio XII, Giovanni XXIII, Paolo VI, Giovanni Paolo II, Benedetto XVI, Francesco.",
    studyTips:
      "Studia la storia della Chiesa come arco di 2000 anni con i suoi momenti chiave. Comprendi la struttura gerarchica con il ruolo specifico di ogni ministero. Il Concilio Vaticano II è fondamentale: studia i suoi documenti principali (Lumen Gentium, Gaudium et Spes) e le riforme che introdusse (liturgia in lingua locale, dialogo con il mondo moderno). Impara i Papi del Novecento e il loro contributo.",
  },
  "rel-10": {
    explain:
      "I sacramenti sono riti sacri istituiti da Gesù che, secondo la fede cattolica, comunicano la grazia di Dio. Sono sette: Battesimo (nasce nella fede), Cresima (matura nella fede), Eucaristia (nutrimento spirituale con il corpo e il sangue di Cristo), Riconciliazione (perdono dei peccati), Unzione degli Infermi (assistenza spirituale nella malattia), Ordine Sacro (consacrazione dei ministri) e Matrimonio (unione sponsale come sacramento).",
    deepen:
      "Il Battesimo è il sacramento d'iniziazione che incorpora nella Chiesa, cancella il peccato originale e dona la vita divina. L'Eucaristia è considerata il sacramento centrale: la messa è la sua celebrazione. La dottrina della transustanziazione afferma che nel pane e nel vino consacrati è realmente presente Cristo. La Riconciliazione (o Confessione) prevede il pentimento, la confessione al sacerdote, l'assoluzione e la soddisfazione. I sacramenti sono divisi in sacramenti di iniziazione (Battesimo, Cresima, Eucaristia), di guarigione (Riconciliazione, Unzione degli Infermi) e a servizio della comunità (Ordine, Matrimonio). Le Chiese protestanti riconoscono generalmente solo due sacramenti: Battesimo ed Eucaristia.",
    studyTips:
      "Memorizza i sette sacramenti con il loro scopo e il momento della vita in cui vengono celebrati. Studia la distinzione tra sacramenti di iniziazione, guarigione e servizio. Il concetto di grazia sacramentale è centrale: i sacramenti non sono solo riti, ma incontri con Cristo che trasformano la persona. Confronta la dottrina cattolica (7 sacramenti) con quella protestante (2 sacramenti) per capire le differenze teologiche.",
  },
  "rel-11": {
    explain:
      "La morale cristiana è l'insieme dei principi etici che guidano la vita del credente, fondati sul Vangelo e sulle norme della Chiesa. Il comandamento centrale di Gesù è duplice: amare Dio con tutto se stessi e amare il prossimo come se stessi. La morale cristiana si occupa di distinguere il bene dal male, di formare la coscienza e di orientare le scelte della vita. Temi fondamentali: rispetto della vita umana, giustizia sociale, onestà, sessualità e famiglia.",
    deepen:
      "La morale cristiana si fonda su tre fonti: la legge naturale (inscritta nella ragione umana), la Rivelazione (Bibbia e Tradizione) e il Magistero (insegnamento della Chiesa). La coscienza morale è il giudizio interiore che applica i principi morali alle situazioni concrete. La legge morale naturale, teorizzata da Tommaso d'Aquino, afferma che esistono valori morali universali accessibili alla ragione di tutti. Le virtù cardinali (prudenza, giustizia, fortezza, temperanza) e teologali (fede, speranza, carità) sono le qualità morali fondamentali. La bioetica cattolica affronta temi come aborto, eutanasia, fecondazione assistita applicando il principio del valore sacro della vita umana dall'inizio alla fine.",
    studyTips:
      "Studia la morale cristiana partendo dal doppio comandamento dell'amore come principio fondamentale. Comprendi il ruolo della coscienza come strumento personale di discernimento morale. Le virtù cardinali e teologali sono fondamentali: memorizzale con un esempio applicativo per ciascuna. I temi di bioetica sono frequenti nelle discussioni etiche contemporanee: studia la posizione cattolica su almeno due di essi.",
  },
  "rel-12": {
    explain:
      "I Dieci Comandamenti sono le norme morali fondamentali che, secondo la Bibbia, Dio rivelò a Mosè sul Monte Sinai. Si trovano nel libro dell'Esodo e nel Deuteronomio. I primi tre riguardano il rapporto con Dio (non avere altri dei, non nominare il nome di Dio invano, osservare il giorno di riposo). Gli altri sette riguardano i rapporti tra gli esseri umani (onorare i genitori, non uccidere, non commettere adulterio, non rubare, non mentire, non desiderare la donna/i beni d'altri).",
    deepen:
      "I Dieci Comandamenti (in ebraico Decalogo, 'dieci parole') sono condivisi da Ebraismo, Cristianesimo e Islam (con varianti). Nella tradizione ebraica e protestante la numerazione differisce leggermente da quella cattolica. Il Catechismo della Chiesa Cattolica li commenta estesamente come sintesi di tutta la morale naturale. Gesù nel Nuovo Testamento non abolisce i Comandamenti ma li radicalizza: 'non uccidere' diventa 'non odiare nel cuore'. Le Beatitudini del Sermone della Montagna (Matteo 5) sono la versione evangelica delle esigenze morali cristiane, andando oltre la pura osservanza legale. Nell'Islam i comandamenti si ritrovano nel Corano dispersi e sistematizzati dai giuristi.",
    studyTips:
      "Memorizza i dieci comandamenti divisi nelle due tavole: i primi tre (rapporto con Dio) e gli altri sette (rapporti con il prossimo). Studia come Gesù li radicalizza nel Discorso della Montagna: da norme esterne a impegno del cuore. Confronta i Comandamenti con le Beatitudini come due livelli di esigenza morale. Comprendi che i Comandamenti non sono solo norme religiose ma l'etica universale fondamentale riconosciuta da miliardi di persone.",
  },
  "rel-13": {
    explain:
      "Il Concilio Vaticano II (1962–1965) fu il più grande evento della Chiesa cattolica nel XX secolo. Fu convocato da Papa Giovanni XXIII e concluso da Paolo VI. L'obiettivo era aggiornare la Chiesa al mondo moderno (aggiornaménto). Le principali novità: la messa in lingua nazionale (invece del latino), il dialogo con le altre religioni, la rivalutazione del ruolo dei laici, la libertà religiosa. Fu un evento storico che cambiò il volto del Cattolicesimo.",
    deepen:
      "Il Concilio Vaticano II produsse 16 documenti ufficiali, tra cui i più importanti sono: Lumen Gentium (la Chiesa come Popolo di Dio, non solo gerarchia), Gaudium et Spes (la Chiesa nel mondo contemporaneo, apertura positiva alla modernità), Dei Verbum (la Rivelazione divina, equilibrio tra Scrittura e Tradizione), Sacrosanctum Concilium (riforma della liturgia), Nostra Aetate (dialogo con le religioni non cristiane, con la storica dichiarazione che gli ebrei non sono responsabili collettivamente della morte di Gesù). La distinzione tra 'progressisti' (favorevoli alle riforme) e 'conservatori' (preoccupati della continuità con la tradizione) segnò il Concilio e il dibattito cattolico successivo. L'interpretazione del Vaticano II rimane un tema dibattuto: ermeneutica della continuità (Ratzinger/Benedetto XVI) vs rottura (posizioni più progressive).",
    studyTips:
      "Studia il Vaticano II come evento storico e teologico: chi lo convocò, quando, perché e quali risultati produsse. Memorizza i documenti principali con il loro tema centrale. Comprendi il concetto di 'aggiornamento' come chiave interpretativa del Concilio. Le novità liturgiche (messa in lingua nazionale) e il dialogo interreligioso (Nostra Aetate) sono i cambiamenti più visibili e importanti da ricordare.",
  },
  "rel-14": {
    explain:
      "L'ecumenismo è il movimento per l'unità tra i cristiani divisi dopo i grandi scismi. Il dialogo interreligioso è invece il dialogo tra le diverse religioni del mondo. La Chiesa cattolica partecipa attivamente a entrambi attraverso il Pontificio Consiglio per l'Unità dei Cristiani e il Pontificio Consiglio per il Dialogo Interreligioso. Il Consiglio Ecumenico delle Chiese (CEC) riunisce la maggior parte delle Chiese cristiane non cattoliche.",
    deepen:
      "Il movimento ecumenico moderno nacque nel XX secolo, con un impulso decisivo dal Vaticano II. Il dialogo cattolico-ortodosso ha compiuto progressi significativi: la dichiarazione congiunta del 1964 tra Papa Paolo VI e il Patriarca di Costantinopoli Atenagora cancellò le scomuniche reciproche del 1054. Il dialogo cattolico-luterano ha prodotto la Dichiarazione congiunta sulla giustificazione (1999), che superò la principale disputa teologica della Riforma. La Dichiarazione di Assisi del 1986 (convocata da Giovanni Paolo II) fu un momento storico di preghiera interreligiosa per la pace. Il dialogo con l'Islam si è intensificato dopo il Vaticano II, con alti e bassi. Il dialogo con il Buddhismo e l'Induismo avviene principalmente su temi di spiritualità, pace e tutela dell'ambiente.",
    studyTips:
      "Distingui ecumenismo (unità tra cristiani) e dialogo interreligioso (dialogo tra religioni diverse). Studia la storia dell'ecumenismo dal Vaticano II con gli eventi principali. Comprendi gli ostacoli all'unità dei cristiani: diversità teologiche, liturgiche, ecclesiologiche. Il dialogo interreligioso va compreso come rispetto e collaborazione, non come sincretismo (mescolare le religioni).",
  },
  "rel-15": {
    explain:
      "Arte e religione sono strettamente collegate nella storia dell'umanità. Le grandi cattedrali gotiche, le icone bizantine, le moschee islamiche, i templi induisti e buddhisti sono tutti esempi di come la fede ispiri l'arte. L'arte sacra non è solo decorazione: è teologia in immagine, strumento di evangelizzazione e di preghiera. Alcune delle più grandi opere d'arte della storia — la Cappella Sistina di Michelangelo, la Pietà, le Madonne di Raffaello — sono di tema religioso.",
    deepen:
      "Nell'arte cristiana, il ciclo iconografico si sviluppò dall'arte paleocristiana delle catacombe (simboli come il pesce, il Buon Pastore) all'arte bizantina (icone, mosaici, Cristo Pantocrator), all'arte romanica (sculture dei portali, affreschi), all'arte gotica (vetrate colorate, cattedrali come preghiera in pietra), al Rinascimento (umanesimo cristiano: Botticelli, Leonardo, Michelangelo), al Barocco (arte al servizio della Controriforma, Bernini, Caravaggio). Nell'arte islamica, la rappresentazione figurativa è generalmente evitata: si sviluppano arabeschi, calligrafia coranica e architettura geometrica (la Grande Moschea di Cordova, l'Alhambra). Nell'arte induista e buddhista le statue e i dipinti delle divinità servono come supporto per la meditazione e la devozione.",
    studyTips:
      "Studia l'arte sacra come linguaggio teologico: ogni immagine ha un significato preciso. Per l'arte cristiana, segui l'evoluzione storica dai simboli paleocristiani al Barocco. Impara a 'leggere' un'opera d'arte religiosa: identifica i personaggi (tramite gli attributi iconografici), la scena narrata, il messaggio teologico. La Cappella Sistina è il testo d'arte religiosa più ricco e frequentemente chiesto nelle verifiche.",
  },
  "rel-16": {
    explain:
      "Le feste religiose cristiane scandiscono il calendario liturgico. Le principali sono: Natale (nascita di Gesù, 25 dicembre), Pasqua (risurrezione di Gesù, variabile tra marzo e aprile), Pentecoste (discesa dello Spirito Santo, 50 giorni dopo Pasqua), Epifania (visita dei Magi, 6 gennaio), Corpus Domini (corpo di Cristo), l'Assunzione della Vergine Maria (15 agosto). La Pasqua è la festa più importante del calendario cristiano.",
    deepen:
      "Il calendario liturgico cattolico si articola in tempi: Avvento (4 settimane prima di Natale, tempo di preparazione), Natale (25 dicembre – Battesimo del Signore), Tempo Ordinario (prima sezione), Quaresima (40 giorni prima di Pasqua, tempo di penitenza e conversione), Triduo Pasquale (Giovedì Santo, Venerdì Santo, Veglia Pasquale), Pasqua (50 giorni), Pentecoste, Tempo Ordinario (seconda sezione). La Settimana Santa comprende i momenti più intensi: domenica delle Palme, Giovedì Santo (Ultima Cena), Venerdì Santo (morte di Gesù), Sabato Santo (silenzio), Domenica di Pasqua (resurrezione). I colori liturgici (viola per Avvento e Quaresima, bianco per Natale e Pasqua, rosso per Pentecoste) segnano visivamente i tempi.",
    studyTips:
      "Studia il calendario liturgico come ciclo annuale con i suoi momenti principali. Comprendi il significato teologico di ogni festa: non sono solo tradizioni ma celebrazioni dei misteri della fede. Pasqua è la festa fondamentale: tutto il calendario ruota attorno alla Resurrezione di Cristo. Memorizza i colori liturgici e i tempi forti (Avvento, Quaresima, tempo pasquale).",
  },
  "rel-17": {
    explain:
      "I luoghi sacri sono spazi dove le tradizioni religiose localizzano la presenza particolare del divino o dove si sono verificati eventi fondativi della fede. I principali luoghi sacri del mondo: la Mecca e Medina per l'Islam, Gerusalemme per le tre religioni abramitiche (Ebraismo, Cristianesimo, Islam), Vaticano per il Cattolicesimo, il fiume Gange e Varanasi per l'Induismo, Bodh Gaya per il Buddhismo. Questi luoghi sono mete di pellegrinaggio per milioni di fedeli.",
    deepen:
      "Gerusalemme è unica nella storia religiosa mondiale: è sacra a tre religioni. Per gli ebrei è la città del Tempio (del quale rimane il Muro del Pianto/Muro Occidentale). Per i cristiani è il luogo della vita, morte e risurrezione di Gesù (il Santo Sepolcro). Per i musulmani è la terza città più sacra (dopo Mecca e Medina): il Monte del Tempio ospita la Cupola della Roccia e la moschea di Al-Aqsa. Il pellegrinaggio (hajj alla Mecca, Cammino di Santiago, pellegrinaggio a Roma o Gerusalemme per i cristiani, il pellegrinaggio al Gange per gli indù) è pratica spirituale in tutte le grandi religioni. La sacralità dello spazio esprime l'idea che il divino si manifesta in luoghi particolari della terra.",
    studyTips:
      "Crea una mappa mentale dei luoghi sacri con: nome del luogo, religione, perché è sacro, forma di pellegrinaggio. Gerusalemme va studiata in modo speciale come luogo di incontro e di conflitto tra le tre religioni abramitiche. Comprendi il significato del pellegrinaggio come pratica spirituale: è più che un viaggio fisico, è un cammino interiore. I conflitti per i luoghi sacri (soprattutto Gerusalemme) sono ancora oggi fonte di tensioni geopolitiche.",
  },
  "rel-18": {
    explain:
      "Il monachesimo è una forma di vita religiosa basata sul ritiro dal mondo per dedicarsi completamente a Dio. I monaci vivono in comunità (monasteri) o in solitudine (eremiti) seguendo una Regola di vita. La Regola di San Benedetto (VI sec.) è la base del monachesimo occidentale: ora et labora (prega e lavora). I monasteri sono stati centri di cultura, arte e agricoltura nel Medioevo. Oggi il monachesimo è presente in tutte le grandi religioni.",
    deepen:
      "Il monachesimo cristiano nacque in Egitto nel III-IV secolo con i Padri del Deserto (Sant'Antonio Abate è il primo monaco storico). San Benedetto di Norsia (480-547 d.C.) fondò il monastero di Montecassino e scrisse la Regola che divenne il modello per il monachesimo occidentale. Gli ordini monastici principali: benedettini (ora et labora), cistercensi (riforma benedettina, XII sec.), certosini (contemplazione), ordini mendicanti fondati nel XIII sec. (francescani di Francesco d'Assisi, domenicani di Domenico di Guzman). La vita consacrata femminile ha radici antiche: le vergini, le diaconesse, poi le monache. Oggi esistono anche comunità laiche che vivono carismi religiosi nel mondo. Il monachesimo è presente anche nell'Islam (sufismo), nel Buddhismo (i monaci bhikkhu sono alla base della comunità buddhista) e nell'Induismo (i sadhu).",
    studyTips:
      "Studia il monachesimo cristiano in due fasi: le origini orientali (Padri del Deserto) e lo sviluppo occidentale (Benedetto e la sua Regola). Comprendi il motto ora et labora come sintesi della vita monastica: equilibrio tra preghiera e lavoro. Gli ordini mendicanti (francescani, domenicani) vanno distinti dai monastici: vivono nel mondo invece di ritirarsi. Il ruolo culturale dei monasteri nel Medioevo è fondamentale.",
  },
  "rel-19": {
    explain:
      "Un santo è, nel Cristianesimo cattolico, una persona che ha vissuto con eroica virtù cristiana e che, dopo la morte, è stata riconosciuta dalla Chiesa come modello di fede e come intercessore davanti a Dio. Il processo di canonizzazione include: indagine sulla vita e le virtù, verifica dei miracoli e proclamazione ufficiale del Papa. Ogni giorno del calendario è dedicato a un santo patrono. I santi sono anche presenti nell'Ortodossia e in altre tradizioni religiose.",
    deepen:
      "Il processo di canonizzazione cattolico prevede quattro fasi: servo di Dio (apertura del processo), venerabile (riconoscimento delle virtù eroiche), beato (beatificazione, richiede un miracolo verificato), santo (canonizzazione, richiede un secondo miracolo). I santi svolgono un ruolo di intercessori: i fedeli chiedono la loro intercessione presso Dio. La venerazione dei santi è distinta dall'adorazione (che spetta solo a Dio). I santi patroni proteggono nazioni, città, professioni e categorie: San Giorgio (Inghilterra), San Francesco (Italia), Santa Caterina da Siena (patrona d'Italia), San Gennaro (Napoli). La santità non è solo per i grandi fondatori: molti santi moderni sono persone ordinarie che hanno vissuto con straordinaria fedeltà (Santa Gianna Beretta Molla, Carlo Acutis, beatificato nel 2020).",
    studyTips:
      "Studia il processo di canonizzazione nelle sue fasi: servo di Dio → venerabile → beato → santo. Comprendi la differenza teologica tra venerazione dei santi (rispetto e intercessione) e adorazione (solo per Dio). Impara alcuni santi importanti con la loro storia e il loro patronato. La santità come vocazione universale (non solo per i consacrati) è un insegnamento chiave del Vaticano II.",
  },
  "rel-20": {
    explain:
      "La preghiera è il dialogo tra l'essere umano e Dio (o il divino). È presente in tutte le grandi religioni, anche se con forme molto diverse. Nel Cristianesimo si distinguono diversi tipi di preghiera: lode (ringraziare Dio per la sua grandezza), supplica (chiedere qualcosa a Dio), ringraziamento, intercessione (pregare per gli altri), contrizione (chiedere perdono). Il Padre Nostro è la preghiera insegnata direttamente da Gesù.",
    deepen:
      "Le forme di preghiera cristiana includono: la Liturgia delle Ore (salmi e testi biblici distribuiti nelle ore del giorno), la Messa, il Rosario, la meditazione e la contemplazione. Il misticismo cristiano (Teresa d'Avila, Giovanni della Croce, Meister Eckhart) descrive l'esperienza di unione con Dio come apice della vita spirituale. Nell'Islam la preghiera (Salat) è strutturata: cinque volte al giorno, orientata verso la Mecca, con posture codificate. Nell'Induismo la preghiera (puja) è un rito devozionale che include fiori, incenso, cibo offerto alla divinità. Nel Buddhismo la meditazione sostituisce la preghiera: non si prega un Dio ma ci si allena alla presenza consapevole. Nella tradizione ebraica la preghiera è codificata nel Siddur, il libro di preghiere.",
    studyTips:
      "Studia i tipi di preghiera cristiana con un esempio per ciascuno. Comprendi la preghiera come dialogo: non solo chiedere ma anche ascoltare, lodare, ringraziare. Confronta le forme di preghiera nelle diverse religioni: strutturata (Islam, Ebraismo) vs contemplativa (Buddhismo, misticismo cristiano). Il Padre Nostro è il testo da conoscere perfettamente come sintesi della preghiera cristiana.",
  },
  "rel-21": {
    explain:
      "La bioetica è la disciplina che studia i problemi etici legati alla vita umana e alle scienze biomediche. La religione offre valori e principi per affrontare queste domande. I temi principali della bioetica religiosa sono: aborto, eutanasia, fecondazione assistita, clonazione, ricerca sulle cellule staminali. Le diverse religioni hanno posizioni diverse, anche se molte convergono sul rispetto della vita umana.",
    deepen:
      "La posizione cattolica in bioetica si fonda sul principio del valore sacro della vita umana dall'inizio (fecondazione) alla fine (morte naturale). L'aborto è considerato intrinsecamente malvagio; l'eutanasia è rifiutata ma si ammette la rinuncia ad accanimento terapeutico. La fecondazione artificiale eterologa è vietata, quella omologa è problematica per le 'vite di scarto'. La bioetica laica propone princìpi come autonomia (il paziente decide), beneficenza (fare il bene del paziente), non maleficenza, giustizia. Il dibattito sull'inizio della vita umana (quando inizia la persona?) è centrale: la tradizione cattolica afferma che inizia al momento della fecondazione. Le questioni di bioetica sono trattate nell'enciclica Evangelium Vitae (Giovanni Paolo II, 1995). Anche l'Islam, l'Ebraismo e il Buddhismo hanno posizioni articolate sui temi bioetici.",
    studyTips:
      "Studia la bioetica religiosa come applicazione dei principi morali alle situazioni mediche concrete. Per la posizione cattolica, parti dal principio fondamentale: sacralità della vita dal concepimento alla morte naturale. Confronta posizione religiosa e posizione laica su almeno uno dei grandi temi (aborto, eutanasia). Comprendi che il dibattito bioetico richiede rispetto per le diverse posizioni: è una questione eticamente complessa.",
  },
  "rel-22": {
    explain:
      "Il rapporto tra religione e scienza è stato spesso conflittuale nella storia, ma oggi è più comunemente visto come un dialogo tra due modi diversi di conoscere la realtà. La scienza studia il 'come' del mondo fisico; la religione si occupa del 'perché' dell'esistenza. Il caso Galileo (condannato dalla Chiesa per aver sostenuto l'eliocentrismo) è il simbolo storico del conflitto. Oggi la Chiesa cattolica ammette la teoria dell'evoluzione come compatibile con la fede.",
    deepen:
      "I modelli di relazione tra scienza e religione (secondo il teologo Ian Barbour) sono quattro: conflitto (una nega l'altra), indipendenza (occupano campi separati, nessun contatto), dialogo (si parlano pur rimanendo distinte), integrazione (sintesi tra visione scientifica e religiosa). La posizione cattolica ufficiale è nel dialogo/integrazione: non c'è contraddizione tra fede e ragione (Fides et Ratio, Giovanni Paolo II, 1998). La teoria del Big Bang fu elaborata dal sacerdote-fisico belga Georges Lemaître nel 1927: un esempio di scienziato credente. Pierre Teilhard de Chardin (gesuita) propose una sintesi evoluzione-Cristianesimo. Il confine tra scienza e religione emerge soprattutto sull'origine della vita, la coscienza umana e l'etica della ricerca.",
    studyTips:
      "Studia i quattro modelli di Barbour (conflitto, indipendenza, dialogo, integrazione) come griglia interpretativa. Il caso Galileo va compreso nel suo contesto storico: non fu solo uno scontro scienza-fede ma anche politico-ecclesiale. Studia la posizione cattolica ufficiale: la fede non teme la ragione, la scienza non esclude Dio. Esempi di scienziati credenti (Mendel, Lemaître, Heisenberg) mostrano che il conflitto non è necessario.",
  },
  "rel-23": {
    explain:
      "La dottrina sociale della Chiesa cattolica è l'insieme degli insegnamenti religiosi su economia, politica, lavoro e giustizia sociale. I principi fondamentali sono: dignità della persona umana (ogni essere umano ha un valore assoluto), bene comune (il bene di tutta la società viene prima di quello individuale), solidarietà (responsabilità verso chi è più debole), sussidiarietà (le decisioni vanno prese al livello più vicino alla persona). Nasce ufficialmente con l'enciclica Rerum Novarum di Leone XIII (1891).",
    deepen:
      "La dottrina sociale della Chiesa si è sviluppata attraverso una serie di encicliche papali: Rerum Novarum (1891, Leone XIII: difesa dei lavoratori e critica del capitalismo senza regole), Quadragesimo Anno (1931, Pio XI: corporativismo e critica al totalitarismo), Mater et Magistra (1961, Giovanni XXIII), Pacem in Terris (1963, la prima enciclica indirizzata a tutti gli uomini di buona volontà), Populorum Progressio (1967, Paolo VI: sviluppo dei popoli), Sollicitudo Rei Socialis (1987, Giovanni Paolo II), Centesimus Annus (1991, cent'anni dalla Rerum Novarum), Caritas in Veritate (2009, Benedetto XVI: economia e globalizzazione), Laudato Si' (2015, Francesco: ecologia integrale). La dottrina sociale della Chiesa propone una 'terza via' tra capitalismo selvaggio e marxismo.",
    studyTips:
      "Studia i quattro principi fondamentali (dignità, bene comune, solidarietà, sussidiarietà) come colonne della dottrina sociale. Impara la Rerum Novarum come documento fondativo e il suo contesto storico (la questione operaia nell'800). Per le encicliche successive, impara il titolo, il papa, l'anno e il tema centrale di ciascuna. La Laudato Si' è particolarmente attuale per il tema ecologico.",
  },
  "rel-24": {
    explain:
      "La teodicea è il tentativo di giustificare Dio di fronte all'esistenza del male nel mondo. La domanda è: se Dio è buono, onnipotente e onnisciente, perché esiste il male? Il termine fu coniato da Leibniz nel 1710. Le principali risposte religiose: il male è conseguenza della libertà umana (il peccato), il male permette la crescita spirituale, il male fa parte di un piano divino incomprensibile all'uomo.",
    deepen:
      "Le risposte alla teodicea nella tradizione cristiana sono molteplici. La 'risposta dell'anima' (Irenaeus, Hick): il mondo è una 'valle di formazione delle anime', il male permette la crescita morale. La 'risposta agostiniana': il male non è una sostanza ma assenza di bene (privatio boni), causato dalla libertà creaturale che si è ribellata a Dio (peccato originale). La croce di Cristo è la risposta cristiana al male: Dio non rimane estraneo alla sofferenza ma la assume in se stesso. Il libro biblico di Giobbe affronta la sofferenza del giusto innocente: la risposta non è razionale ma è l'incontro con il mistero di Dio. L'Olocausto ha prodotto un ripensamento profondo della teodicea ebraica: alcune teologie post-Shoah mettono in discussione le risposte tradizionali. Il buddismo affronta il problema del male senza ricorrere a un Dio: il male nasce dall'ignoranza (avidya) e dal desiderio.",
    studyTips:
      "Comprendi la domanda della teodicea come la più difficile del pensiero religioso: non esiste una risposta completamente soddisfacente. Studia le principali risposte (libertà umana, crescita spirituale, mistero divino) con i teologi che le propongono. Il libro di Giobbe è il testo biblico fondamentale per la teodicea: leggi almeno i capitoli iniziali e finali. La croce di Cristo come risposta cristiana al male va compresa teologicamente: non giustifica il male ma lo trasforma.",
  },
  "rel-25": {
    explain:
      "L'escatologia è la parte della teologia che studia le 'cose ultime': la morte, il giudizio, il paradiso, l'inferno e il purgatorio (per i cattolici). Ogni religione ha la sua visione della vita dopo la morte. I cristiani credono nella risurrezione del corpo alla fine dei tempi e nel giudizio finale. Il paradiso è la vita eterna in comunione con Dio; l'inferno è la separazione definitiva da Dio (scelta liberamente dall'essere umano).",
    deepen:
      "Il Catechismo della Chiesa Cattolica insegna: la morte come fine della vita terrena e separazione dell'anima dal corpo; il giudizio particolare subito dopo la morte; il purgatorio come purificazione delle anime che muoiono in grazia di Dio ma non ancora pienamente purificate; il paradiso come la visione beatifica di Dio; l'inferno come stato di separazione definitiva da Dio. La Parusia è il ritorno glorioso di Cristo alla fine della storia. La risurrezione finale: i corpi risorgeranno e si riuniranno alle anime. Le diverse escatologie: nell'Islam vi è il Giorno del Giudizio (Yawm al-Qiyama), nella resurrezione fisica e nel paradiso (Jannah) e nell'inferno (Jahannam). Nell'Induismo e nel Buddhismo il ciclo delle reincarnazioni si conclude con la liberazione (moksha/nirvana). Nell'Ebraismo l'escatologia è meno sistematizzata: l'accento è sulla vita terrena e sulla speranza messianica.",
    studyTips:
      "Studia l'escatologia cattolica nei suoi elementi principali: morte → giudizio particolare → purgatorio/paradiso/inferno → risurrezione finale → giudizio universale. Comprendi il paradiso non come luogo geografico ma come stato di comunione piena con Dio. Confronta l'escatologia cristiana con quella islamica e con le dottrine orientali della reincarnazione. Il purgatorio è specificatamente cattolico: non è condiviso da protestanti e ortodossi.",
  },
  "rel-26": {
    explain:
      "Il Protestantesimo nacque nel XVI secolo dalla Riforma religiosa avviata da Martin Lutero nel 1517. Lutero criticò la corruzione della Chiesa cattolica e affisse le sue 95 tesi a Wittenberg. I principi fondamentali del Protestantesimo sono: sola Scriptura (solo la Bibbia è autorità in materia di fede), sola fide (la salvezza si ottiene per fede sola, non per le opere), sola gratia (la salvezza è dono gratuito di Dio), solo Christus (Cristo solo è mediatore della salvezza). Oggi il Protestantesimo comprende migliaia di denominazioni.",
    deepen:
      "La Riforma protestante si articola in diverse tradizioni: luteranesimo (Germania, paesi scandinavi: Lutero), calvinismo/riformato (Svizzera, Paesi Bassi, Scozia: Calvino), anglicanesimo (Inghilterra: Enrico VIII), anabattismo (riformatori radicali: rifiuto del battesimo infantile). Le differenze teologiche principali con il Cattolicesimo: rifiuto dell'autorità papale e del Magistero della Chiesa, riduzione dei sacramenti a due (Battesimo ed Eucaristia), diversa interpretazione dell'Eucaristia (consubstanziazione per Lutero, simbolo per Calvino vs transustanziazione per i cattolici), diverso rapporto con la tradizione. Il protestantesimo ha avuto un'enorme influenza sulla cultura occidentale: etica del lavoro (Weber), sviluppo della democrazia, alfabetizzazione di massa (leggere la Bibbia da soli).",
    studyTips:
      "Memorizza i cinque 'sola' del Protestantesimo come sintesi della teologia riformata. Studia i tre grandi riformatori: Lutero (Germania), Calvino (Svizzera), Enrico VIII (Inghilterra) con le rispettive tradizioni. Comprendi le differenze teologiche con il Cattolicesimo: non sono solo divisioni storiche ma riguardano questioni fondamentali di fede. Il dialogo ecumenico attuale cerca di superare queste divisioni.",
  },
  "rel-27": {
    explain:
      "L'Ortodossia cristiana è la tradizione della seconda grande famiglia del Cristianesimo, originata dallo Scisma del 1054 che divise la Chiesa in romana (cattolica) e orientale (ortodossa). Le Chiese ortodosse sono presenti soprattutto in Grecia, Russia, Romania, Serbia, Bulgaria e in tutto il Medio Oriente. Il Patriarca Ecumenico di Costantinopoli (Istanbul) ha un ruolo di primus inter pares (primo tra i pari). La liturgia ortodossa è di straordinaria ricchezza e solennità.",
    deepen:
      "Le principali Chiese ortodosse sono autocefale (indipendenti): il Patriarcato di Costantinopoli, la Chiesa ortodossa russa, la Chiesa ortodossa greca, la Chiesa ortodossa rumena, la Chiesa ortodossa serba, la Chiesa ortodossa di Gerusalemme, ecc. Le differenze teologiche con il Cattolicesimo: il Filioque (la questione se lo Spirito Santo procede dal Padre solo, come insegnano gli ortodossi, o anche dal Figlio, come insegnano i cattolici) fu una delle cause dello Scisma. Gli ortodossi rifiutano il primato giurisdizionale del Papa (ammettono solo un primato d'onore) e l'infallibilità papale. La teologia apofatica (via negativa) e la teologia della divinizzazione (theosis) sono elementi distintivi della spiritualità ortodossa. Le icone hanno una funzione teologica centrale nella liturgia ortodossa.",
    studyTips:
      "Studia l'Ortodossia partendo dallo Scisma del 1054 e le sue cause (Filioque, primato papale). Comprendi la struttura della Comunione ortodossa: non ha un capo unico come il Papa ma è una famiglia di Chiese autocefale. Le icone sono fondamentali: studia il loro ruolo teologico (finestre sul divino, non idoli). Il confronto cattolico-ortodosso è utile per capire le differenze e le convergenze tra le due tradizioni.",
  },
  "rel-28": {
    explain:
      "Le religioni primitive o tradizionali sono le forme religiose che hanno preceduto le grandi religioni storiche e che sopravvivono ancora oggi in molte culture indigene. L'animismo è la credenza che gli oggetti naturali, gli animali e i fenomeni naturali abbiano uno spirito. Il totemismo identifica un animale o un oggetto come simbolo sacro per un gruppo. Lo sciamanesimo è una pratica religiosa in cui figure speciali (sciamani) fungono da mediatori tra il mondo umano e quello spirituale.",
    deepen:
      "Le religioni tradizionali africane, americane, australiane e oceaniche presentano caratteristiche comuni: il culto degli antenati (gli spiriti dei morti continuano a influenzare i vivi), il monismo (l'unità di tutto ciò che esiste), la comunicazione con il mondo degli spiriti tramite rituali, musica, danza, stati alterati di coscienza. L'animismo, come termine antropologico, fu proposto da Edward Tylor nel 1871 per indicare la forma più 'primitiva' di religione — una classificazione oggi criticata per il suo carattere evoluzionistico. Lo sciamanesimo è diffuso nelle culture siberiane, americane e asiatiche: lo sciamano viaggia nel mondo degli spiriti per guarire, proteggere e ottenere conoscenza. Il sincretismo — la fusione di elementi di religioni diverse — è molto comune nelle religioni tradizionali a contatto con il Cristianesimo o l'Islam (es. voodoo, candomblé, santeria).",
    studyTips:
      "Studia le religioni tradizionali con rispetto, evitando la visione evoluzionistica che le considera 'inferiori'. Comprendi i concetti chiave: animismo (tutto ha spirito), totemismo (simbolo sacro collettivo), sciamanesimo (mediazione spirituale). Il culto degli antenati è una pratica diffusa in moltissime culture: studia come funziona in almeno una tradizione specifica. Il sincretismo religioso mostra come le religioni si influenzino reciprocamente.",
  },
  "rel-29": {
    explain:
      "La mistica è la dimensione della vita religiosa orientata all'esperienza diretta e personale del divino. I mistici sono persone che descrivono un'esperienza di contatto immediato, di unione con Dio o con il divino. La mistica è presente in tutte le grandi religioni: mistica cristiana (Teresa d'Avila, Giovanni della Croce, Meister Eckhart), mistica islamica (sufismo), mistica ebraica (cabbalà), mistica induista (yoga), mistica buddhista (meditazione, satori).",
    deepen:
      "La mistica cristiana descrive le tappe dell'unione con Dio: via purgativa (purificazione dai vizi), via illuminativa (crescita nella conoscenza di Dio), via unitiva (unione mistica). Giovanni della Croce descrive la 'notte oscura dell'anima' come il momento di purificazione interiore più profonda, preludio all'unione con Dio. Il sufismo islamico è la corrente mistica dell'Islam: la confraternita dei dervisci rotanti (Mevlevi) ne è l'espressione più nota. La cabbalà ebraica è un sistema di interpretazione mistica della Torah e di meditazione sui Nomi di Dio. William James (Varieties of Religious Experience, 1902) identifica quattro caratteristiche dell'esperienza mistica: ineffabilità (non si può descrivere a parole), qualità noetica (è una conoscenza), transienzialità (non dura), passività (avviene senza che il soggetto la produca attivamente). La mistica è distinta dalla magia: il mistico cerca l'unione con Dio, il mago cerca di controllare le forze soprannaturali.",
    studyTips:
      "Studia la mistica come esperienza trasversale a tutte le religioni: è la dimensione più intensa e profonda dell'esperienza religiosa. Per la mistica cristiana, Teresa d'Avila (Il Castello Interiore) e Giovanni della Croce (La notte oscura) sono i testi fondamentali. Comprendi il sufismo come la dimensione interiore dell'Islam: non è una corrente eretica ma una scuola spirituale. Le quattro caratteristiche di James sono utili per analizzare qualsiasi esperienza mistica.",
  },
  "rel-30": {
    explain:
      "La laicità è il principio che separa la sfera religiosa da quella civile e politica: lo Stato non si fonda su principi religiosi e garantisce la libertà religiosa di tutti. La laicità non è ateismo né ostilità alla religione, ma neutralità dello Stato rispetto alle confessioni religiose. In Italia il principio è sancito dalla Costituzione (art. 7 e 8: rapporti tra Stato e confessioni religiose). Il Concordato tra Italia e Santa Sede regola i rapporti tra Stato italiano e Chiesa cattolica.",
    deepen:
      "La laicità ha diverse interpretazioni: la laicità 'aperta' o 'sana' (come la chiama papa Benedetto XVI) che riconosce il contributo delle religioni alla vita pubblica; la laicità 'militante' o 'laicismo' che tende a escludere la religione dallo spazio pubblico (tradizione francese, laïcité). Il Concordato Lateranense (1929, tra Mussolini e Pio XI) riconobbe la sovranità della Santa Sede e i Patti Lateranensi (comprensivi del Concordato e del Trattato) che stabilirono i confini della Città del Vaticano. Il Concordato fu riformato nel 1984 con gli Accordi di Villa Madama: il Cattolicesimo cessò di essere religione di Stato, ma l'insegnamento della religione cattolica nelle scuole rimase (con opzione di non avvalersene). Le religioni nel dibattito pubblico: devono tacere, parlare con argomenti 'tradotti' in linguaggio razionale accessibile a tutti (Habermas), o parlare nel proprio linguaggio (posizione religiosa)? Il pluralismo religioso delle società moderne richiede nuove forme di convivenza.",
    studyTips:
      "Distingui laicità (neutralità dello Stato) da laicismo (ostilità alla religione) e da teocrazia (coincidenza di potere politico e religioso). Studia il Concordato italiano del 1929 e la sua revisione del 1984 come caso concreto di regolazione dei rapporti Stato-Chiesa. Comprendi il dibattito sulla religione nello spazio pubblico: le religioni hanno diritto di esprimere posizioni su questioni politiche e sociali? Rifletti sul significato della libertà religiosa come diritto fondamentale della persona.",
  },
  ...religione31_70,
};

/**
 * Topic-specific responses for Meccanica.
 * Keys are topic IDs (mec-01 … mec-30).
 */
export const MECCANICA_RESPONSES: Record<string, TopicResponses> = {
  "mec-01": {
    explain:
      "Una forza è una spinta o trazione che agisce su un oggetto e può cambiarne il movimento. Il moto descrive come un corpo cambia posizione nel tempo. Forza e moto sono collegati: senza forza, un corpo in moto resta in moto e uno fermo resta fermo.",
    deepen:
      "Le forze si misurano in Newton (N) e sono vettori con intensità, direzione e verso. Il moto può essere rettilineo, curvilineo, uniforme o accelerato. La risultante di più forze determina l'accelerazione del corpo. In meccanica si distingue tra forze di contatto (attrito, normale) e forze a distanza (gravità). La sovrapposizione di forze si calcola vettorialmente: la forza risultante determina il comportamento del sistema.",
    studyTips:
      "Disegna sempre le forze con frecce sulle figure. Ricorda che più forze si sommano vettorialmente. Fai esempi concreti: spingere un carrello, tirare una corda. Usa diagrammi di corpo libero per visualizzare tutte le forze che agiscono contemporaneamente.",
  },
  "mec-02": {
    explain:
      "Nel moto rettilineo uniforme la velocità è costante e il corpo percorre spazi uguali in tempi uguali. Nel moto uniformemente accelerato la velocità cambia in modo costante nel tempo. Il primo è quando non agisce nessuna forza netta, il secondo quando c'è una forza costante.",
    deepen:
      "MRU: spazio = velocità × tempo (s = v·t). MRUA: velocità = accelerazione × tempo (v = a·t), spazio = ½·a·t². Il grafico v-t del MRU è una retta orizzontale; nel MRUA è una retta inclinata. L'area sotto il grafico v-t rappresenta lo spazio percorso. La derivata dello spazio nel tempo dà la velocità; la derivata della velocità dà l'accelerazione.",
    studyTips:
      "Impara bene le formule di MRU e MRUA. Allena la risoluzione di problemi numerici con dati reali. Disegna i grafici spazio-tempo e velocità-tempo per visualizzare meglio la differenza tra i due tipi di moto. Ricorda: nel MRU il grafico s-t è una retta, nel MRUA è una parabola.",
  },
  "mec-03": {
    explain:
      "Newton descrisse il moto con tre leggi fondamentali. La prima dice che un corpo resta fermo o in moto uniforme se non c'è una forza netta. La seconda dice che la forza è uguale a massa per accelerazione (F=ma). La terza dice che ad ogni azione corrisponde una reazione uguale e contraria.",
    deepen:
      "Prima legge (inerzia): un corpo resiste ai cambiamenti di moto; questo spiega perché ci si inclina in avanti frenando. Seconda legge: F=m·a — se la massa raddoppia, serve il doppio della forza per la stessa accelerazione. Terza legge (azione-reazione): le forze agiscono sempre in coppia su corpi diversi; esempio: il razzo spinge i gas verso il basso, i gas spingono il razzo verso l'alto. Queste leggi sono valide in sistemi di riferimento inerziali.",
    studyTips:
      "Memorizza le tre leggi con esempi pratici (auto che frena = inerzia, pallone calciato = F=ma, razzo = azione-reazione). Fai problemi con F=ma in tutte le varianti: trova F, trova m, trova a. Disegna sempre le forze e identifica coppie azione-reazione in ogni problema.",
  },
  "mec-04": {
    explain:
      "Il lavoro è la forza applicata su uno spostamento: si fa lavoro quando una forza sposta un oggetto. L'energia è la capacità di compiere lavoro. Esistono energia cinetica (del movimento) e energia potenziale (di posizione). L'energia si conserva: si trasforma ma non si crea né si distrugge.",
    deepen:
      "Lavoro: W = F·s·cos(θ) in Joule. Energia cinetica: Ec = ½·m·v². Energia potenziale gravitazionale: Ep = m·g·h. Teorema dell'energia cinetica: il lavoro totale su un corpo = variazione di energia cinetica. Conservazione dell'energia: in un sistema isolato, energia totale costante. Quando θ=90° il lavoro è zero (forza perpendicolare allo spostamento).",
    studyTips:
      "Distingui sempre lavoro positivo (forza nella direzione del moto) da negativo (forza contraria). Usa la conservazione dell'energia per risolvere problemi senza calcolare accelerazioni. Ricorda le unità: lavoro in Joule [J], potenza in Watt [W = J/s], energia in Joule.",
  },
  "mec-05": {
    explain:
      "La potenza misura quanta energia viene trasformata nell'unità di tempo: una macchina potente fa più lavoro in meno tempo. Il rendimento indica quanto lavoro utile si ottiene rispetto all'energia fornita: nessuna macchina è perfetta, parte dell'energia si perde di solito in calore.",
    deepen:
      "Potenza: P = W/t = F·v, misurata in Watt (W) o kW. Rendimento: η = W_utile / W_totale × 100%. Un motore con rendimento 80% converte 80J su 100J in lavoro utile, 20J si perdono in calore. In pratica η < 1 sempre per il secondo principio della termodinamica. In serie: η_totale = η₁ × η₂ × η₃. 1 CV (cavallo vapore) = 736 W.",
    studyTips:
      "Ricorda che rendimento è sempre minore di 1 (o 100%): nessuna macchina è perfetta. Per i problemi, identifica prima l'energia fornita e quella utile. Fai attenzione alle unità: W = J/s. Esercitati con le macchine in serie moltiplicando i rendimenti.",
  },
  "mec-06": {
    explain:
      "L'attrito è una forza che si oppone allo scorrimento tra due superfici a contatto. Può essere statico (impedisce il movimento) o dinamico (rallenta il movimento già in corso). L'attrito è utile in molte situazioni (frenare, camminare) ma anche dannoso perché causa usura e perdita di energia.",
    deepen:
      "Forza d'attrito: Fa = μ·N, dove μ è il coefficiente d'attrito e N la forza normale. μ_statico > μ_dinamico. L'attrito dipende dalla natura delle superfici e dalla forza normale, NON dall'area di contatto. Applicazioni: freni, ruote dentate, cinghie, sistemi di bloccaggio. L'attrito volvente (rotolamento) è molto minore di quello radente: per questo si usano i cuscinetti a rotolamento.",
    studyTips:
      "Memorizza la formula Fa = μ·N. Distingui attrito statico (impedisce moto) da dinamico (oppone moto): il μ_statico è sempre maggiore. Fai esempi pratici: auto che frena, cassa sul pavimento. Ricorda che l'attrito non dipende dall'area — questo contro-intuitivo è spesso oggetto di domanda.",
  },
  "mec-07": {
    explain:
      "Una leva è un'asta rigida che ruota intorno a un punto fisso (fulcro) e permette di sollevare o spostare carichi con meno forza. Esistono tre tipi di leva a seconda di dove si trova il fulcro rispetto al carico e alla forza applicata. Le leve si trovano ovunque: forbici, bilance, carriole.",
    deepen:
      "Principio della leva: forza × braccio_forza = carico × braccio_carico. Leva di 1° genere: fulcro tra forza e carico (bilancia, forbici, piede di porco). Leva di 2° genere: carico tra fulcro e forza (carriola, schiaccianoci). Leva di 3° genere: forza tra fulcro e carico (pinzette, bocca). Vantaggio meccanico: VM = braccio_forza / braccio_carico. Se VM > 1 si guadagna forza ma si perde spostamento.",
    studyTips:
      "Impara i tre tipi di leva con esempi reali. La formula della leva è semplice: allena i calcoli di braccio e forza. Disegna ogni tipo di leva con i suoi elementi per memorizzarli meglio. Ricorda: leva di 1° genere può avere VM maggiore o minore di 1 a seconda della posizione del fulcro.",
  },
  "mec-08": {
    explain:
      "Gli ingranaggi sono ruote dentate che ingranano tra loro per trasmettere forza e movimento. Cambiano la velocità di rotazione e la coppia (forza rotante): se un ingranaggio grande gira lento, quello piccolo gira veloce. Sono usati in cambio di velocità, orologi, motori, macchinari industriali.",
    deepen:
      "Rapporto di trasmissione: i = n₁/n₂ = Z₂/Z₁ (n = giri/min, Z = numero denti). Se Z₁=10, Z₂=30: i = 3, la ruota 2 gira 3 volte più lento. La coppia si moltiplica inversamente alla velocità (P = coppia × velocità = costante se rendimento ideale). Tipi: ingranaggi cilindrici (assi paralleli), conici (assi incidenti), vite senza fine (grande riduzione, assi sghembi, irreversibile).",
    studyTips:
      "Il concetto chiave è il rapporto di trasmissione. Fai esercizi su velocità e coppie in treni di ingranaggi. Ricorda: più lento = più coppia, più veloce = meno coppia (a potenza costante). Studia la differenza tra i tre tipi di ingranaggio e quando si usa ciascuno.",
  },
  "mec-09": {
    explain:
      "Cinghie e catene trasmettono il moto da un albero all'altro tramite pulegge o ruote dentate. La cinghia è una fascia flessibile (piatta, trapezoidale o dentata), la catena è una serie di maglie metalliche collegate. Si usano quando i due alberi sono distanti e non si possono collegare direttamente con ingranaggi.",
    deepen:
      "Cinghia: economica, silenziosa, ammortizza vibrazioni, ma può slittare. Catena: più precisa (no slittamento), resiste a carichi elevati, richiede lubrificazione. Rapporto di trasmissione: i = d₂/d₁ (diametri pulegge) o i = Z₂/Z₁ (denti pignoni). Tensione della cinghia: fondamentale per evitare slittamento o usura. Applicazioni: cinghia di distribuzione auto, catena bicicletta, nastri trasportatori.",
    studyTips:
      "Confronta cinghia e catena: vantaggi e svantaggi di ciascuna. Studia il rapporto di trasmissione come per gli ingranaggi. Pensa alle applicazioni reali: moto di una bici (catena), cinghia di distribuzione auto (sincrona). Ricorda che la cinghia trapezoidale è la più usata nell'industria.",
  },
  "mec-10": {
    explain:
      "Un albero è un elemento meccanico che trasmette il moto di rotazione tra due punti. I cuscinetti sono organi che supportano gli alberi in rotazione riducendo l'attrito tra albero e struttura. Senza cuscinetti, l'attrito distruggerebbe rapidamente le superfici degli alberi.",
    deepen:
      "Alberi: trasmettono coppia e/o forze radiali/assiali. Possono essere fissi (asse) o rotanti. Materiali: acciai legati, trattati termicamente. Cuscinetti a strisciamento: bronzo, babbitt — attrito elevato, economici, silenziosi. Cuscinetti a rotolamento (sfere, rulli, conici): attrito molto basso, maggiore durata. Classificazione per carichi: radiali (forze perpendicolari all'asse), assiali (forze lungo l'asse), combinati (entrambi).",
    studyTips:
      "Distingui cuscinetto a strisciamento da a rotolamento: il secondo ha attrito molto inferiore. Studia i carichi che agiscono su alberi e come scegliere il cuscinetto giusto. Impara i tipi principali di cuscinetti a rotolamento: a sfere (carichi leggeri), a rulli (carichi pesanti), a rulli conici (carichi assiali e radiali).",
  },
  "mec-11": {
    explain:
      "Le proprietà meccaniche descrivono come un materiale risponde alle forze esterne. Le principali sono: resistenza (quanto carico sopporta), durezza (resistenza ai graffi), tenacità (resistenza agli urti), elasticità (torna alla forma originale), plasticità (si deforma senza rompersi). Scegliere il materiale giusto è fondamentale in ogni progetto meccanico.",
    deepen:
      "Resistenza a trazione: σ = F/A (Pascal). Curva sforzo-deformazione: zona elastica (Hooke: σ=E·ε), limite elastico, zona plastica, rottura. Durezza: Brinell (HB — sfera su superficie morbida), Vickers (HV — piramide diamante), Rockwell (HR — penetratore a cono). Tenacità: energia assorbita prima della rottura, si misura con la prova Charpy. Modulo elastico E: rigidità del materiale (acciaio ≈ 210 GPa, alluminio ≈ 70 GPa).",
    studyTips:
      "Studia la curva sforzo-deformazione come base di tutto: impara a leggere il limite elastico, la resistenza a trazione e l'allungamento a rottura. Memorizza le scale di durezza più comuni. Crea una tabella comparativa dei materiali principali con le loro proprietà meccaniche tipiche.",
  },
  "mec-12": {
    explain:
      "I metalli sono materiali con buona conduttività elettrica e termica, duttilità e resistenza meccanica. Le leghe sono miscele di due o più metalli per ottenere proprietà migliori. Le più usate in meccanica sono gli acciai (ferro + carbonio), le ghise, le leghe di alluminio e di rame.",
    deepen:
      "Acciaio: Fe + C (< 2.1%). Acciaio dolce (C < 0.25%): duttile, saldabile. Acciaio duro (C > 0.6%): resistente, fragile. Acciai inossidabili: + Cr (>10.5%), Ni. Ghisa: Fe + C (> 2.1%): fragile ma ottima fusibilità, buona resistenza alla compressione. Alluminio: leggerezza (densità 2.7 g/cm³), anticorrosione. Rame: conduttività elettrica eccellente. Leghe: ottone (Cu+Zn), bronzo (Cu+Sn), duraluminio (Al+Cu+Mg).",
    studyTips:
      "Crea una tabella con i principali materiali, composizione e applicazioni tipiche. Memorizza la distinzione fondamentale tra acciaio (C < 2.1%) e ghisa (C > 2.1%). Collega i materiali agli usi pratici in officina: acciaio per strutture, ghisa per basamenti, alluminio per leggerezza.",
  },
  "mec-13": {
    explain:
      "I trattamenti termici modificano le proprietà meccaniche dei metalli attraverso cicli controllati di riscaldamento e raffreddamento. Si usano per indurire, ammorbidire, ridurre le tensioni interne o migliorare la lavorabilità. I principali sono tempra, rinvenimento, ricottura e normalizzazione.",
    deepen:
      "Tempra: riscaldamento ad alta T (720-900°C per acciaio) + raffreddamento rapido in acqua o olio → struttura martensitica, molto dura e fragile. Rinvenimento (dopo tempra): riscaldamento a T moderata (150-650°C) → riduce fragilità, migliora tenacità. Ricottura: riscaldamento + raffreddamento lento in forno → ammorbidisce, riduce tensioni interne, migliora lavorabilità. Normalizzazione: raffreddamento in aria → struttura fine, buone proprietà meccaniche. Cementazione: arricchisce la superficie in carbonio per indurire solo lo strato esterno.",
    studyTips:
      "Impara ogni trattamento con il suo scopo principale e la velocità di raffreddamento. Ricorda la sequenza tempra → rinvenimento per ottenere durezza con tenacità. Fai uno schema riassuntivo con temperatura e velocità di raffreddamento per ciascun trattamento. La cementazione è trattamento di superficie: studia perché si preferisce a volte trattare solo lo strato esterno.",
  },
  "mec-14": {
    explain:
      "La tornitura e la fresatura sono lavorazioni per asportazione di truciolo: si rimuove materiale dal pezzo per ottenere la forma desiderata. Nel tornio il pezzo ruota e l'utensile avanza; nella fresatrice l'utensile ruota e il pezzo avanza. Entrambe permettono di lavorare con elevata precisione.",
    deepen:
      "Tornitura: pezzi cilindrici, operazioni di cilindatura, sfacciatura, filettatura, foratura assiale. Parametri di taglio: velocità di taglio Vc (m/min), avanzamento f (mm/giro), profondità di passata ap (mm). Fresatura: piani, scanalature, profili, cave. Fresa periferica, frontale, a disco, a dito. CNC (controllo numerico computerizzato): lavorazioni automatizzate con alta precisione e ripetibilità. Rugosità superficiale Ra: dipende da materiale, utensile e parametri di taglio.",
    studyTips:
      "Studia le operazioni principali del tornio (cilindro, sfacciatura, filettatura) con disegni. Memorizza i tre parametri di taglio e il loro effetto su qualità e produttività: velocità alta → migliore finitura ma più calore; avanzamento alto → più produttività ma rugosità peggiore. Collega le lavorazioni alle tolleranze dimensionali richieste.",
  },
  "mec-15": {
    explain:
      "La saldatura è un procedimento per unire due o più pezzi metallici attraverso fusione locale del materiale, con o senza materiale d'apporto. Il giunto saldato diventa parte integrante del pezzo. Esistono molti metodi: a gas, ad arco, TIG, MIG/MAG, a resistenza.",
    deepen:
      "Saldatura ossiacetilenica (gas): flessibile ma lenta, per riparazioni. Saldatura ad arco con elettrodo rivestito (MMA): economica, versatile, per acciai. MIG/MAG: filo continuo, veloce, buona per spessori medi-grandi; MIG = gas inerte, MAG = gas attivo. TIG: alta qualità, per inox e alluminio, lenta. Resistenza: lamiere sottili, industria automobilistica. Difetti di saldatura: porosità, cricche, distorsioni termiche, inclusioni di scoria. Controlli non distruttivi: radiografia, ultrasuoni, liquidi penetranti.",
    studyTips:
      "Studia i principali processi di saldatura con le loro applicazioni tipiche e materiali adatti. Impara a riconoscere i difetti di saldatura più comuni: le porosità sono bolle d'aria intrappolate, le cricche sono fratture, le distorsioni termiche derivano dalla dilatazione differenziale. Collega ogni processo alla tipologia di materiale e spessore.",
  },
  "mec-16": {
    explain:
      "Il disegno tecnico è il linguaggio universale dei costruttori meccanici: permette di definire con precisione la forma, le dimensioni e le caratteristiche di un pezzo. Le tolleranze indicano quanto una dimensione può variare rispetto al valore nominale senza compromettere il funzionamento.",
    deepen:
      "Proiezioni ortogonali: tre viste (frontale, laterale, dall'alto) in primo o terzo angolo di proiezione. Sezioni: tagli per mostrare l'interno del pezzo, con tratteggio specifico. Quotatura: dimensioni con linee di misura, frecce e valori in mm. Tolleranze dimensionali: es. Ø20±0.1 mm. Sistema ISO di tolleranze: lettera (posizione del campo) + numero (ampiezza del campo). Accoppiamenti: gioco (albero < foro), interferenza (albero > foro), transizione. Rugosità Ra: qualità superficiale — Ra 0.8 è una finitura fine, Ra 6.3 è una lavorazione grezza.",
    studyTips:
      "Esercitati a leggere e interpretare disegni tecnici con tolleranze. Studia il sistema ISO di tolleranze con una tabella di riferimento. Pratica la quotatura di pezzi semplici con righello e matita. Ricorda che la lettera maiuscola indica il foro, minuscola l'albero nel sistema ISO.",
  },
  "mec-17": {
    explain:
      "Il motore a combustione interna trasforma l'energia chimica del carburante in energia meccanica attraverso la combustione all'interno dei cilindri. I pistoni si muovono su e giù trasformando il moto lineare in rotativo grazie all'albero a gomiti. Può essere a benzina (ciclo Otto) o a gasolio (ciclo Diesel).",
    deepen:
      "Componenti principali: cilindro, pistone, fasce elastiche (tenuta), bielle, albero a gomiti (manovella), valvole, testa del motore, coppa dell'olio. Motore 4 tempi: 1° aspirazione, 2° compressione, 3° combustione-espansione (tempo motore), 4° scarico. Cilindrata: volume totale spazzato dai pistoni. Rapporto di compressione: più alto = più efficiente (Diesel 14-22:1, Otto 8-12:1). Motore 2 tempi: ciclo in 2 movimenti del pistone, più potente per peso ma meno efficiente e più inquinante.",
    studyTips:
      "Studia i 4 tempi del motore con diagrammi chiari: aspira → comprime → brucia → scarica. Memorizza i componenti principali con le loro funzioni. Confronta il motore Otto e Diesel nelle differenze principali: rapporto di compressione, accensione (scintilla vs compressione), carburante.",
  },
  "mec-18": {
    explain:
      "Il ciclo Otto descrive il funzionamento teorico del motore a benzina, mentre il ciclo Diesel descrive il motore a gasolio. Entrambi trasformano calore in lavoro meccanico attraverso fasi di compressione e espansione del gas. Il Diesel è più efficiente perché comprime di più, ma produce più NOx.",
    deepen:
      "Ciclo Otto (benzina): 1→2 compressione isentropica, 2→3 combustione isocora (a volume costante), 3→4 espansione isentropica, 4→1 scarico isocoro. Rendimento: η = 1 - (1/r^(γ-1)), dove r = rapporto di compressione e γ ≈ 1.4. Ciclo Diesel (gasolio): la combustione avviene a pressione costante (isobara). Rendimento Diesel > Otto a parità di cilindrata. Diagramma P-V: l'area racchiusa è il lavoro prodotto. Detonazione (battito in testa): nel ciclo Otto, combustione incontrollata che danneggia il motore.",
    studyTips:
      "Disegna entrambi i cicli nel diagramma P-V per capirli visivamente. Studia le formule di rendimento collegandole al rapporto di compressione: più alta è la compressione, più efficiente è il motore. Confronta i due cicli con una tabella vantaggi/svantaggi. La differenza combustione isocora (Otto) vs isobara (Diesel) è fondamentale.",
  },
  "mec-19": {
    explain:
      "Il sistema di distribuzione controlla l'apertura e la chiusura delle valvole di aspirazione e scarico in sincronismo con il moto del pistone. Garantisce che ogni cilindro riceva la miscela aria-carburante al momento giusto ed espella i gas di scarico correttamente.",
    deepen:
      "Componenti: albero a camme (con profili cam che aprono le valvole), valvole (aspirazione e scarico), molle delle valvole (richiudono le valvole), bilancieri, punterie, catena o cinghia di distribuzione. Rapporto di trasmissione: l'albero a camme gira a metà velocità dell'albero motore (1:2). Distribuzione variabile (VVT, VTEC): cambia il profilo di apertura delle valvole per ottimizzare prestazioni ed efficienza a diversi regimi. Cinghia di distribuzione: manutenzione periodica obbligatoria — la rottura provoca danni gravi al motore.",
    studyTips:
      "Studia la sequenza di apertura/chiusura valvole nei 4 tempi. Impara i componenti e le loro funzioni con un disegno esploso del sistema di distribuzione. Ricorda l'importanza della sostituzione periodica della cinghia di distribuzione — questo è un concetto pratico fondamentale. Studia perché il rapporto tra albero motore e albero a camme è 2:1.",
  },
  "mec-20": {
    explain:
      "Il sistema di lubrificazione distribuisce l'olio a tutte le parti in movimento del motore per ridurre l'attrito, raffreddare, pulire e proteggere le superfici dall'usura. Senza lubrificazione adeguata, il motore si grippa in pochi minuti.",
    deepen:
      "Componenti: carter (serbatoio olio), pompa olio (a ingranaggi o lobi), filtro olio, gallerie di distribuzione nei monoblocco e nella testa, indicatori di pressione. Tipi di lubrificazione: a bagno d'olio (semiassi, cambio), a pressione (motore principale), a nebbia (2 tempi). Viscosità olio: classificazione SAE — 5W-30 (5W = viscosità a freddo invernale, 30 = viscosità a caldo). Pressione olio bassa: usura rapida, possibile grippaggio — la spia rossa è un'emergenza. Intervalli di cambio olio: 10.000-30.000 km secondo il tipo di olio (minerale, semisintetico, sintetico).",
    studyTips:
      "Studia il percorso dell'olio nel motore dalla pompa alle parti in movimento. Impara a leggere la classificazione SAE degli oli: il primo numero (con W) è la fluidità a freddo, il secondo la viscosità a caldo. Comprendi i segnali di problema: spia pressione accesa, consumo elevato di olio, fumo blu dallo scarico.",
  },
  "mec-21": {
    explain:
      "Il sistema di raffreddamento mantiene il motore a una temperatura ottimale di lavoro (circa 85-95°C), evitando sia il surriscaldamento che il funzionamento troppo freddo. Il calore in eccesso viene trasferito al liquido refrigerante che poi viene raffreddato dal radiatore.",
    deepen:
      "Raffreddamento a liquido: acqua + antigelo (glicole etilenico), circolazione forzata con pompa acqua. Componenti principali: radiatore (scambiatore di calore), pompa acqua, termostato, ventola (elettrica o meccanica), serbatoio d'espansione, tappo pressurizzato. Termostato: mantiene T costante — chiuso sotto 80°C (liquido circola solo nel motore), poi apre il grande circuito verso il radiatore. Raffreddamento ad aria: più semplice e leggero, usato su moto e vecchi VW Beetle. Antigelo abbassa il punto di congelamento e alza il punto di ebollizione del liquido.",
    studyTips:
      "Studia il circuito del raffreddamento con un diagramma del flusso del liquido: piccolo circuito (senza radiatore) e grande circuito (con radiatore). Comprendi il ruolo del termostato nella regolazione della temperatura. Impara i segnali di surriscaldamento e le cause più comuni: livello basso, pompa rotta, termostato bloccato.",
  },
  "mec-22": {
    explain:
      "Il sistema di alimentazione fornisce la giusta quantità di carburante al motore nel momento opportuno. Nei motori moderni l'iniezione diretta o indiretta sostituisce il vecchio carburatore, garantendo maggiore precisione, efficienza e minor consumo.",
    deepen:
      "Componenti: serbatoio, pompa carburante (elettrica nel serbatoio), filtro carburante, iniettori, rail (rampa di alta pressione), centralina ECU. Carburatore (obsoleto): miscela aria-carburante meccanicamente tramite effetto Venturi. Iniezione elettronica (EFI/PFI): la centralina calcola la quantità esatta in base a sensori (MAF, TPS, lambda, temperatura). Iniezione diretta (GDI per benzina, CR per diesel): carburante iniettato direttamente in camera di combustione → maggiore efficienza. Turbocompressore: aumenta la quantità d'aria aspirata aumentando la potenza specifica.",
    studyTips:
      "Confronta carburatore vs iniezione elettronica: vantaggi dell'iniezione (precisione, efficienza, emissioni). Studia il funzionamento degli iniettori elettromagnetici e il ruolo della centralina ECU. Impara i problemi tipici del sistema: filtro intasato, iniettori sporchi, pompa carburante difettosa.",
  },
  "mec-23": {
    explain:
      "La frizione separa il motore dal cambio per permettere il cambio marcia senza rompere gli ingranaggi. Il cambio adatta la coppia e la velocità del motore alle esigenze del moto: in prima marcia più forza e meno velocità, in quinta marcia meno forza e più velocità.",
    deepen:
      "Frizione: disco frizione (in materiale d'attrito), spingidisco (pressa con molle diaframma), cuscinetto di rilascio. Funziona per attrito: premendo il pedale si disinnesta la coppia motrice. Cambio manuale: albero primario (dal motore), secondario (alle ruote), sincronizzatori (match di velocità prima dell'ingranamento). Rapporti di trasmissione tipici: prima i≈3.5, quinta i≈0.8. Cambio automatico: convertitore di coppia (idraulico) + planetari + centralina di controllo. Cambio robotizzato (DCT, DSG): doppia frizione per cambiate rapidissime.",
    studyTips:
      "Studia il funzionamento della frizione con uno schema meccanico: capire la funzione del disco e dello spingidisco. Impara i rapporti di trasmissione delle marce e il loro effetto su velocità e coppia. Confronta cambio manuale, automatico e robotizzato: vantaggi e svantaggi di ciascuno.",
  },
  "mec-24": {
    explain:
      "Il differenziale permette alle ruote dello stesso asse di girare a velocità diverse, necessario nelle curve dove la ruota esterna percorre un arco più lungo. Senza differenziale in curva una ruota slitterebbe. Gli assali trasmettono il moto dal differenziale alle ruote.",
    deepen:
      "Differenziale aperto (standard): distribuisce coppia uguale ma consente velocità diverse grazie ai pignoni conici. Problema: se una ruota perde aderenza, tutta la coppia va lì. Differenziale autobloccante (LSD — Limited Slip Differential): limita la differenza di velocità, migliore su terreni scivolosi. Differenziale elettronico (ELD): gestito dalla centralina. Semiassi: trasmettono il moto alle ruote; flottanti (supportati ai due estremi), semiportanti (supportati da un lato). Trazione integrale 4×4: differenziale anche tra asse anteriore e posteriore, con eventuale differenziale centrale.",
    studyTips:
      "Comprendi perché serve il differenziale tramite un esempio pratico in curva: calcola l'arco percorso dalla ruota interna ed esterna. Studia la differenza tra differenziale aperto e autobloccante con esempi di utilizzo (auto sportiva, fuoristrada). Collega la trazione integrale alla necessità di un terzo differenziale centrale.",
  },
  "mec-25": {
    explain:
      "Il sistema frenante trasforma l'energia cinetica del veicolo in calore attraverso l'attrito, rallentando o fermando il veicolo. I freni devono essere sicuri, precisi e bilanciati tra asse anteriore e posteriore. I sistemi moderni includono ABS per prevenire il bloccaggio delle ruote.",
    deepen:
      "Freni a disco: disco + pinza con pastiglie. Migliore raffreddamento, più efficaci ad alta velocità, facile ispezione. Freni a tamburo: ganasce interne al tamburo. Economici, buona frenata in retromarcia, usati su posteriori di auto economiche. Circuito idraulico: pedale → pompa freno principale → liquido freni (DOT3/4) → pinze/cilindri ruota. ABS (Anti-lock Braking System): sensori di velocità ruote + centralina + modulatori pressione — impedisce il bloccaggio modulando la frenata. EBD: distribuzione elettronica della frenata. Servofreno: amplifica la forza del piede.",
    studyTips:
      "Studia il circuito idraulico dei freni con uno schema: dalla pompa principale alle singole pinze. Confronta freni a disco e a tamburo con vantaggi e svantaggi. Impara come funziona l'ABS: sente il bloccaggio imminente e modula la pressione idraulica per mantenere la ruota in rotazione.",
  },
  "mec-26": {
    explain:
      "Il sistema di sterzo permette di dirigere il veicolo ruotando le ruote anteriori. Le sospensioni ammortizzano le irregolarità del fondo stradale, mantenendo il contatto delle ruote con la strada e il comfort a bordo. Insieme determinano la guidabilità e la sicurezza del veicolo.",
    deepen:
      "Sterzo a cremagliera: pignone sull'albero dello sterzo + cremagliera collegata ai tiranti delle ruote. Servosterzo idraulico: pompa idraulica assistita dal motore. EPS (Electronic Power Steering): motore elettrico — più efficiente. Geometria ruote: convergenza (ruote leggermente convergenti), campanatura (inclinazione verticale). Sospensioni MacPherson: ammortizzatore + molla coassiali, compatta ed economica. Doppio triangolo: migliore cinematica, usato su auto sportive. Ammortizzatore: smorza le oscillazioni delle molle attraverso la viscosità dell'olio.",
    studyTips:
      "Studia il funzionamento dello sterzo a cremagliera con uno schema. Comprendi il ruolo distinto di molla (accumula energia) e ammortizzatore (dissipa energia) nelle sospensioni. Impara i parametri di geometria delle ruote (convergenza, campanatura) e come influenzano l'usura dei pneumatici e la maneggevolezza.",
  },
  "mec-27": {
    explain:
      "L'idraulica studia il moto e le forze dei liquidi, la pneumatica dei gas compressi. In meccanica si usano sistemi idraulici e pneumatici per trasmettere forze e controllare movimenti con grande precisione. I freni, le sospensioni attive, i bracci delle gru, le presse industriali sono esempi idraulici.",
    deepen:
      "Principio di Pascal: la pressione in un fluido si trasmette ugualmente in tutte le direzioni → Pressa idraulica: F₂/F₁ = A₂/A₁. Portata: Q = A·v (m³/s). Attuatori idraulici: cilindri (lineari) e motori (rotativi). Valvole: distributrici (direzione del flusso), regolatrici di pressione (riduttori, limitatori), strozzatrici (portata). Differenza idraulico/pneumatico: olio incomprimibile → alta forza e precisione; aria comprimibile → velocità, pulizia, economia. Schema circuito idraulico: pompa → distributore → cilindro → serbatoio → filtro.",
    studyTips:
      "Comprendi il principio di Pascal come base di tutta l'idraulica: studia la pressa idraulica come applicazione concreta. Studia il circuito idraulico di base identificando ogni componente. Distingui quando conviene un sistema idraulico (alta forza, precisione) o pneumatico (velocità, ambienti puliti, economia di installazione).",
  },
  "mec-28": {
    explain:
      "La resistenza dei materiali studia come i materiali si comportano quando sono sottoposti a forze esterne: trazione, compressione, flessione, taglio e torsione. Serve a progettare strutture e componenti meccanici sicuri ed efficienti, scegliendo le dimensioni giuste per i carichi previsti.",
    deepen:
      "Sforzo normale: σ = F/A (Pa o N/mm²). Deformazione unitaria: ε = ΔL/L (adimensionale). Legge di Hooke: σ = E·ε (solo in zona elastica). Momento flettente M: causa tensioni di flessione nelle travi σ = M·y/I. Sforzo di taglio: τ = T/A. Momento torcente Mt: causa tensioni di torsione negli alberi τ = Mt·r/Ip. Coefficiente di sicurezza: σ_ammissibile = σ_snervamento / k (k tipicamente 1.5-3). Sezioni resistenti: travi a I, H, T per ottimizzare peso e resistenza a flessione.",
    studyTips:
      "Inizia con la trazione semplice (σ = F/A) e la Legge di Hooke come fondamento. Fai molti esercizi su trazione e compressione prima di affrontare la flessione. Usa sempre il coefficiente di sicurezza nei calcoli di progetto. Studia perché le travi a doppia T (HEA, IPE) sono efficienti a flessione: il materiale è dove serve di più.",
  },
  "mec-29": {
    explain:
      "La manutenzione preventiva consiste in interventi programmati per evitare i guasti prima che accadano. La manutenzione correttiva interviene dopo il guasto per ripristinare il funzionamento. La manutenzione preventiva è più economica perché evita fermi macchina improvvisi e danni secondari.",
    deepen:
      "Manutenzione preventiva programmata (TBM — Time Based Maintenance): interventi a scadenze fisse (tagliando auto ogni 15.000 km, cambio cinghia di distribuzione ogni 120.000 km). Manutenzione predittiva (CBM — Condition Based Maintenance): monitoraggio delle condizioni (vibrazione, temperatura, analisi olio) per prevedere il guasto. Manutenzione a guasto (RTF — Run To Failure): si ripara solo quando si rompe — accettabile solo su componenti non critici o ridondanti. MTBF (Mean Time Between Failures): tempo medio tra guasti → misura affidabilità. MTTR (Mean Time To Repair): tempo medio di riparazione → misura manutenibilità. OEE (Overall Equipment Effectiveness): indice globale di efficienza impianti.",
    studyTips:
      "Distingui chiaramente preventiva, predittiva e correttiva con esempi pratici per ciascuna. Comprendi il costo totale della manutenzione includendo i fermi macchina non pianificati: spesso la preventiva costa meno della correttiva. Impara le abbreviazioni MTBF e MTTR e il loro utilizzo nella pianificazione e nell'analisi dell'affidabilità.",
  },
  "mec-30": {
    explain:
      "La sicurezza in officina meccanica riguarda tutte le misure per proteggere i lavoratori da infortuni e malattie professionali. I rischi in officina includono schiacciamenti, tagli, scottature, esposizione a rumore e sostanze chimiche. La sicurezza è obbligo di legge e responsabilità di tutti.",
    deepen:
      "DPI (Dispositivi di Protezione Individuale): occhiali di protezione, guanti antitaglio o chimici, scarpe antinfortunistiche con punta rinforzata, cuffie antirumore, visiera, tuta ignifuga o antitaglio. Rischi meccanici: organi in movimento, proiezione di trucioli, caduta di oggetti. Rischi chimici: oli minerali, solventi, vapori di saldatura. D.Lgs. 81/2008 (Testo Unico Sicurezza sul Lavoro): valutazione dei rischi con DVR (Documento di Valutazione dei Rischi), formazione obbligatoria, figure della sicurezza (RSPP, RLS, MC). Prevenzione incendi: estintori in posizioni segnalate, vie di fuga libere. Regola STOP: Se vedi un pericolo, Tratta il problema, Organizza la soluzione, Previeni il ripetersi.",
    studyTips:
      "Studia i principali DPI e quando si devono usare obbligatoriamente. Impara i rischi specifici dell'officina meccanica divisi per categoria (meccanici, chimici, fisici). Collega le norme di sicurezza al D.Lgs. 81/2008: conosci le figure della sicurezza (RSPP — Responsabile del Servizio di Prevenzione e Protezione) e le loro responsabilità. L'ordine e la pulizia in officina sono la prima forma di prevenzione.",
  },
  // mec-31 through mec-70 — from partial file
  ...meccanica31_70,
};

/**
 * Topic-specific responses for Diagnostica e Manutenzione.
 * Keys are topic IDs (dm-01 … dm-70).
 */
export const DIAGNOSTICA_RESPONSES: Record<string, TopicResponses> = {
  "dm-01": {
    explain:
      "La diagnostica veicolare è il processo di ricerca dei guasti in un'automobile usando strumenti tecnici. Quando una spia si accende sul cruscotto, significa che la centralina ha rilevato un problema. Il tecnico collega uno scanner al veicolo per leggere i codici di errore e capire quale sistema non funziona correttamente. La diagnosi corretta permette di riparare solo ciò che è davvero guasto, risparmiando tempo e denaro.",
    deepen:
      "La diagnostica moderna si basa sull'OBD (On-Board Diagnostics), un sistema standardizzato che monitora continuamente i sistemi del veicolo. Prima dell'OBD, la diagnosi era empirica e basata sull'esperienza del meccanico. Oggi le auto hanno decine di sensori che inviano dati in tempo reale alla centralina ECU. La diagnosi si divide in: sintomatica (si parte dal sintomo del cliente), guidata dai codici DTC (si leggono gli errori memorizzati) e funzionale (si testano i sistemi attivamente). La diagnostica predittiva usa i dati storici per prevedere guasti futuri.",
    studyTips:
      "Impara a distinguere tra guasto reale e spia accesa per falso positivo: leggi sempre il contesto del codice DTC. Studia la struttura del sistema OBD-II come primo passo — capire come funziona la comunicazione tra scanner e centralina è fondamentale. Crea una mappa mentale dei sistemi monitorati dall'OBD (motore, trasmissione, emissioni, ecc.).",
  },
  "dm-02": {
    explain:
      "OBD-II è uno standard internazionale che obbliga tutti i veicoli prodotti dopo il 1996 ad avere una presa diagnostica standardizzata. Grazie a questo standard, qualsiasi scanner compatibile può comunicare con qualsiasi auto. La presa OBD-II si trova solitamente sotto il cruscotto, vicino al volante. Quando la centralina rileva un guasto, accende la spia MIL (spia motore) e memorizza un codice DTC.",
    deepen:
      "Il protocollo OBD-II definisce cinque protocolli di comunicazione: SAE J1850 PWM e VPW (usati da Ford e GM), ISO 9141-2 (europei e asiatici), ISO 14230 KWP2000 e il moderno CAN (ISO 15765-2, obbligatorio dal 2008). Il connettore OBD-II ha 16 pin con funzioni specifiche. I dati trasmessi si chiamano PID (Parameter Identification): ogni PID corrisponde a un parametro come temperatura motore, velocità, percentuale di carico. Il protocollo CAN (Controller Area Network) è un bus di comunicazione che collega tutte le centraline del veicolo in rete.",
    studyTips:
      "Memorizza la posizione standard del connettore OBD-II e i pin principali (pin 4 massa telaio, pin 16 alimentazione +12V). Studia i protocolli di comunicazione in ordine cronologico per capire l'evoluzione della diagnostica. Impara a interpretare un PID: ogni valore ha un range normale — imparare i range tipici è essenziale per la diagnosi.",
  },
  "dm-03": {
    explain:
      "I codici DTC (Diagnostic Trouble Code) sono codici alfanumerici che la centralina memorizza quando rileva un guasto. Ogni codice ha cinque caratteri: la prima lettera indica il sistema (P=powertrain/motore, B=body/carrozzeria, C=chassis/telaio, U=network/rete), il secondo carattere indica se è standard (0) o specifico del costruttore (1), gli ultimi tre cifre identificano il guasto preciso. Ad esempio P0301 significa 'mancata accensione cilindro 1'.",
    deepen:
      "I codici DTC si dividono in: codici in memoria permanente (confirmed fault), codici pendenti (pending, rilevato una sola volta, non ancora confermato), e codici in memoria permanente non cancellabili (permanent DTC, introdotti con OBD-II Enhanced). I codici generici (0xxx) sono uguali per tutti i costruttori, quelli specifici del costruttore (1xxx, 2xxx, 3xxx) variano da marca a marca. Un codice DTC non identifica sempre il componente guasto ma il circuito o il sistema anomalo: un P0113 (temperatura aria alta) potrebbe indicare un sensore guasto o un cablaggio interrotto. La cancellazione dei codici senza riparazione fa riaccendere la spia entro pochi cicli di guida.",
    studyTips:
      "Studia la struttura del codice DTC imparando a decodificare ogni carattere sistematicamente. Esercitati con esempi reali di codici comuni (P0300, P0420, P0171) interpretando cosa indicano. Ricorda che un codice è un punto di partenza per la diagnosi, non la soluzione: bisogna sempre verificare il sistema indicato prima di sostituire componenti.",
  },
  "dm-04": {
    explain:
      "Lo scanner diagnostico è lo strumento principale del tecnico per comunicare con la centralina del veicolo. Si collega alla presa OBD-II e permette di leggere i codici di errore, visualizzare i dati in tempo reale dei sensori, cancellare i codici e attivare componenti per testarli. Esistono scanner di diversi livelli: da quelli economici che leggono solo i codici fino a quelli professionali che eseguono test avanzati.",
    deepen:
      "Gli scanner professionali permettono di eseguire: lettura e cancellazione DTC, visualizzazione dati live (parametri in tempo reale), registrazione dati (freeze frame e data logger), test di attuatori (attivazione manuale di componenti come iniettori, elettrovalvole), programmazione e codifica (adattamenti centraline nuove), reset service (reset manutenzione). I costruttori hanno scanner dedicati (ODIS per VW/Audi, IDS per Ford, Tech2 per GM) con funzioni esclusive non disponibili su scanner universali. Il Passthru (SAE J2534) permette di eseguire aggiornamenti firmware delle centraline con un PC e un'interfaccia hardware.",
    studyTips:
      "Studia le funzioni principali di uno scanner in ordine di complessità: prima la lettura DTC, poi i dati live, poi gli attuatori. Comprendi la differenza tra scanner universale e scanner del costruttore: le funzioni avanzate (codifica, adattamento) spesso richiedono il tool specifico. Esercitati a navigare i menu di uno scanner reale — la pratica è fondamentale per la velocità diagnostica.",
  },
  "dm-05": {
    explain:
      "Il multimetro digitale è uno strumento fondamentale in officina che misura tensione elettrica (volt), corrente (ampere) e resistenza (ohm). In diagnostica si usa per verificare se un sensore funziona, se un circuito è interrotto o in cortocircuito, e se la batteria ha la tensione corretta. È uno strumento economico ma indispensabile per qualsiasi diagnosi elettrica.",
    deepen:
      "Le misure principali con il multimetro in diagnostica veicolare: tensione di alimentazione sensori (tipicamente 5V o 12V), segnale di uscita sensori (varia con la grandezza misurata), caduta di tensione su cavi (indica resistenza eccessiva), continuità circuiti (prova di continuità con segnale acustico), resistenza componenti (termistori NTC/PTC, sensori di posizione). La misurazione della caduta di tensione è più accurata della misurazione di resistenza nei cavi sotto carico. Il multimetro non può catturare segnali veloci o forme d'onda: per questo serve l'oscilloscopio. Attenzione alla categoria di sicurezza CAT (CAT III per uso automobilistico).",
    studyTips:
      "Memorizza i valori di riferimento tipici: alimentazione sensori 5V ±0,1V, batteria carica 12,6V a riposo, alternatore in carica 13,8–14,5V. Esercitati a misurare la caduta di tensione su un cavo: un cavo in buone condizioni ha caduta < 0,2V sotto carico. Impara quando usare il multimetro e quando serve l'oscilloscopio: il multimetro è per valori statici, l'oscilloscopio per segnali dinamici.",
  },
  "dm-06": {
    explain:
      "L'oscilloscopio è uno strumento che mostra l'andamento di un segnale elettrico nel tempo, visualizzandolo come un grafico (forma d'onda). In diagnostica è fondamentale per analizzare segnali rapidi come quelli dei sensori Hall, degli iniettori o dei sensori di posizione albero motore. Mentre il multimetro dice 'quanto vale' un segnale, l'oscilloscopio dice 'come cambia nel tempo'.",
    deepen:
      "L'oscilloscopio in diagnostica permette di: verificare la forma d'onda del sensore giri motore (CKP), analizzare il segnale dell'iniettore (picco di apertura, corrente di mantenimento), controllare il segnale della sonda lambda (oscillazione tra 0,1V e 0,9V), diagnosticare problemi di comunicazione CAN-bus (livelli di tensione e timing), analizzare la compressione del cilindro tramite il segnale del motorino di avviamento. I parametri fondamentali dell'oscilloscopio sono: base dei tempi (scala X, in ms/divisione) e scala di tensione (scala Y, in V/divisione). Gli oscilloscopi diagnostici moderni sono portatili e si collegano al laptop tramite USB.",
    studyTips:
      "Impara a impostare correttamente la base dei tempi in base al segnale da analizzare: segnali lenti (sonda lambda) richiedono scale in centinaia di ms, segnali veloci (iniettori) in millisecondi. Studia le forme d'onda tipiche dei principali sensori — impara a riconoscere una forma d'onda normale da una anomala. Esercitati a misurare frequenza e periodo di un segnale dall'oscilloscopio.",
  },
  "dm-07": {
    explain:
      "La centralina ECU (Engine Control Unit) è il 'cervello' del motore: riceve i dati da tutti i sensori e controlla tutti gli attuatori. Decide quanta benzina iniettare, quanto anticipare l'accensione e come gestire le emissioni. Quando un sensore manda un valore fuori range, la centralina lo rileva, accende la spia e memorizza il codice DTC. La ECU non si guasta spesso, ma quando lo fa la diagnosi deve escludere prima tutti i sensori e i cavi.",
    deepen:
      "La ECU elabora centinaia di parametri al secondo in loop chiuso (feedback) usando mappe tridimensionali calibrate in fabbrica. I sensori principali in ingresso: MAF/MAP (aria aspirata), TPS (posizione farfalla), ECT (temperatura liquido), CKP (giri motore), CMP (fase camme), O2/Lambda (gas di scarico). Gli attuatori in uscita: iniettori, bobine accensione, valvola EGR, canister EVAP, VVT. L'adattamento in tempo reale (long term e short term fuel trim) corregge il dosaggio carburante in base al segnale lambda. La ECU moderna ha funzioni di sicurezza (limp mode) che limitano le prestazioni in caso di guasto grave.",
    studyTips:
      "Studia il flusso di informazioni della ECU: sensori → elaborazione → attuatori. Memorizza i sensori principali con la loro funzione e il tipo di segnale (analogico, digitale, frequenza). Impara il concetto di fuel trim: STFT e LTFT indicano quanto la ECU sta correggendo il dosaggio — valori oltre ±10% indicano un problema nel sistema di alimentazione o misura aria.",
  },
  "dm-08": {
    explain:
      "Il sistema di iniezione benzina fornisce la quantità esatta di carburante al motore in base alle condizioni di funzionamento. Gli iniettori spruzzano benzina nel collettore di aspirazione (iniezione indiretta) o direttamente nel cilindro (iniezione diretta). La centralina ECU calcola il tempo di apertura degli iniettori (impulso) in base ai dati dei sensori. Un dosaggio corretto garantisce prestazioni ottimali e basse emissioni.",
    deepen:
      "I sistemi di iniezione benzina si dividono in: iniezione indiretta monopunto (SPI, un solo iniettore), multipoint sequenziale (MPI, un iniettore per cilindro, apertura coordinata con il ciclo), iniezione diretta (GDI/FSI/TFSI, pressione fino a 200 bar, iniezione direttamente in camera di combustione). I componenti principali: pompa carburante nel serbatoio (pressione 3–5 bar per indiretta, fino a 200 bar per diretta), regolatore di pressione, iniettori elettromagnetici o piezoelettrici, rail (collettore di distribuzione). La diagnosi degli iniettori prevede: misura della resistenza (tipicamente 12–16 ohm per indiretta), test di tenuta (fuga statica), analisi della forma d'onda iniettore con oscilloscopio.",
    studyTips:
      "Comprendi le differenze tra iniezione indiretta e diretta con vantaggi e svantaggi di ciascuna. Impara a diagnosticare un iniettore bloccato aperto (ricchezza, mancata accensione), chiuso (magro, mancata accensione) o che gocciola (allagamento cilindro). Studia i valori di riferimento della pressione carburante e come misurarla con il manometro.",
  },
  "dm-09": {
    explain:
      "Il sistema Common Rail è il sistema di iniezione diesel moderno. Il carburante viene portato ad alta pressione (fino a 2000 bar) in un condotto comune (rail) da cui partono i singoli iniettori. La centralina comanda ogni iniettore in modo indipendente con grande precisione, permettendo iniezioni multiple per ciclo. Questo garantisce minor rumore, maggior potenza e minori emissioni rispetto ai vecchi diesel.",
    deepen:
      "Il Common Rail è stato introdotto da Bosch e Fiat nel 1997 sulla Alfa Romeo 156. I componenti principali: pompa ad alta pressione (portata variabile), rail con sensore di pressione, iniettori ad azionamento elettromagnetico o piezoelettrico (tempi di risposta < 0,1 ms), centralina EDC (Electronic Diesel Control). Le iniezioni multiple per ciclo sono: pre-iniezione (riduce la rumorosità), iniezione principale (produce coppia), post-iniezione (riduce le emissioni, rigenera DPF). La pressione nel rail si misura con sensore dedicato — un valore basso indica problemi alla pompa o perdite negli iniettori. Gli iniettori piezoelettrici sono più precisi ma molto costosi.",
    studyTips:
      "Studia il ciclo delle iniezioni multiple del Common Rail: capire a cosa serve ogni iniezione (pre, principale, post) è fondamentale per diagnosticare problemi di emissioni e rumorosità. Impara i valori di riferimento della pressione rail alle diverse condizioni di funzionamento (minimo, carico parziale, pieno carico). La diagnosi degli iniettori diesel richiede sempre la taratura con banco di prova: non si può fare solo con lo scanner.",
  },
  "dm-10": {
    explain:
      "Il sistema di accensione fornisce la scintilla necessaria per infiammare la miscela aria-benzina nel cilindro al momento giusto. L'anticipo di accensione (il momento in cui scocca la scintilla rispetto al pistone) è gestito dalla centralina e varia in base al regime motore e al carico. Una bobina trasforma la bassa tensione della batteria in alta tensione (fino a 40.000 volt) necessaria per creare la scintilla.",
    deepen:
      "I sistemi di accensione moderni sono di tipo DIS (Direct Ignition System) o COP (Coil On Plug): ogni cilindro ha la sua bobina montata direttamente sulla candela, eliminando il distributore. I componenti principali: bobine di accensione (primario e secondario), candele, modulo di accensione (integrato nella ECU). L'anticipo di accensione ottimale massimizza l'efficienza termica ma deve evitare la detonazione (battito in testa). Il knock sensor (sensore di detonazione) rileva la detonazione e la ECU ritarda l'accensione automaticamente. La diagnosi include: misurazione della resistenza delle bobine (primario 0,4–1 ohm, secondario 6–12 kohm), test scintilla con strumento dedicato, analisi della forma d'onda con oscilloscopio.",
    studyTips:
      "Comprendi la differenza tra accensione con distributore (storica) e accensione elettronica diretta COP (moderna): le problematiche di diagnosi sono molto diverse. Impara i valori di resistenza delle bobine a memoria per verificarle rapidamente con il multimetro. Studia come leggere l'anticipo di accensione reale dallo scanner e confrontarlo con il valore ottimale.",
  },
  "dm-11": {
    explain:
      "Il sistema EGR (Exhaust Gas Recirculation) reimmette una parte dei gas di scarico nel collettore di aspirazione per ridurre la temperatura di combustione e diminuire la produzione di ossidi di azoto (NOx). È obbligatorio per rispettare le normative sulle emissioni. Quando si incrostà di nerofumo può causare problemi di avviamento, perdita di potenza e accensione della spia motore.",
    deepen:
      "La valvola EGR può essere di tipo pneumatico (comandata da una elettrovalvola che agisce sul vuoto), elettrico (motore DC che muove la valvola direttamente) o elettronico con posizione variabile (EGR lineare). Nei motori diesel il circuito EGR è ad alto flusso e si incrostà rapidamente di carbonio. La pulizia della valvola EGR e del collettore di aspirazione è una manutenzione periodica nei diesel moderni. Il diagnosta può verificare il funzionamento dell'EGR testando l'attuatore dallo scanner e osservando i valori di posizione reale vs richiesta. Un EGR bloccato aperto causa eccesso di ricircolo, marcia a scatti, fumo bianco. Bloccato chiuso: eccesso di NOx, luce spia.",
    studyTips:
      "Studia il funzionamento dell'EGR in relazione alle normative Euro: ogni standard Euro ha ridotto i limiti di NOx richiedendo EGR più performanti. Impara a diagnosticare i tre stati di guasto (bloccato aperto, bloccato chiuso, funzionamento intermittente) con i sintomi corrispondenti. Studia la procedura di pulizia meccanica dell'EGR — è una delle operazioni più comuni in officina sui diesel moderni.",
  },
  "dm-12": {
    explain:
      "Il catalizzatore è un dispositivo nel sistema di scarico che trasforma i gas inquinanti (CO, HC, NOx) in sostanze innocue (CO₂, H₂O, N₂) grazie a una reazione chimica. La sonda lambda misura la quantità di ossigeno nei gas di scarico e invia un segnale alla centralina per regolare il dosaggio del carburante. Insieme formano il sistema di controllo delle emissioni più importante dei motori a benzina.",
    deepen:
      "Il catalizzatore a tre vie (TWC) funziona solo in una finestra ristretta di lambda (λ=1 ±0,01) — per questo la sonda lambda upstream è fondamentale. La sonda lambda può essere di tipo lineare (wideband, misura λ esatto) o on/off (narrowband, segnala solo ricco o magro). Il catalizzatore funziona correttamente solo a temperatura operativa (>300°C), raggiunta dopo 2–3 minuti dal freddo. Il monitor catalizzatore dell'OBD-II confronta il segnale della sonda upstream (molto oscillante) con quella downstream (quasi piatta se il cat funziona): se le oscillazioni downstream aumentano, il cat è degradato. Il codice P0420 'catalyst efficiency below threshold' è uno dei più comuni.",
    studyTips:
      "Studia il triangolo sonda lambda – ECU – catalizzatore: capire come interagiscono è fondamentale per diagnosticare problemi di emissioni. Impara a leggere i grafici della sonda lambda con l'oscilloscopio: upstream deve oscillare rapidamente tra 0,1V e 0,9V, downstream deve essere stabile. Ricorda che P0420 non significa automaticamente catalizzatore guasto: prima verificare che non ci siano perdite di olio o antigelo nel motore.",
  },
  "dm-13": {
    explain:
      "Il filtro antiparticolato (DPF nei diesel europei, FAP in Francia) cattura le particelle di fumo prodotte dalla combustione diesel per ridurre l'inquinamento atmosferico. Si satura progressivamente di nerofumo e deve essere rigenerato (bruciato a temperatura elevata) per rimanere efficiente. La rigenerazione può essere passiva (in marcia autostrada) o attiva (gestita dalla centralina iniettando carburante extra).",
    deepen:
      "Il DPF è composto da canali in silicio carburo o cordierite che filtrano le particelle. La rigenerazione passiva avviene naturalmente a temperature di scarico > 550–600°C (tipicamente in autostrada). La rigenerazione attiva viene attivata dalla centralina quando il DPF supera un livello di saturazione (misurato tramite sensore di pressione differenziale): la ECU inietta carburante in post-iniezione elevando la temperatura dei gas a 600–650°C. Se le rigenerazioni attive non vengono completate (molti percorsi brevi urbani), il DPF si satura completamente e richiede rigenerazione forzata con scanner o sostituzione. Il livello di ceneri (ash) non è combustibile e accumula nel tempo: ogni 150.000–200.000 km il DPF va sostituito o rigenerato termicamente.",
    studyTips:
      "Comprendi la differenza tra rigenerazione passiva, attiva e forzata: è fondamentale per consigliare correttamente i clienti sull'uso del veicolo. Studia come leggere il livello di saturazione del DPF dallo scanner (soot loading in %, pressione differenziale). Impara la procedura di rigenerazione forzata con scanner: quali condizioni sono necessarie e come monitorarne l'andamento.",
  },
  "dm-14": {
    explain:
      "L'ABS (Anti-lock Braking System) impedisce alle ruote di bloccarsi durante la frenata brusca, permettendo al conducente di mantenere il controllo direzionale del veicolo. Ogni ruota ha un sensore di velocità che manda dati alla centralina ABS. Quando una ruota sta per bloccarsi, la centralina riduce la pressione frenante su quella ruota e la mantiene al limite di aderenza. Il pedale vibra leggermente quando l'ABS è attivo — è normale.",
    deepen:
      "Il sistema ABS è composto da: sensori di velocità ruota (Hall o magnetorefrattivi), centralina ABS/ESP, modulatore idraulico (con pompa e elettrovalvole). Il ciclo di controllo ABS avviene in millisecondi: la centralina modula la pressione su ogni freno in modo indipendente 10–15 volte al secondo. La diagnosi ABS prevede: lettura dei codici DTC specifici ABS, verifica dei segnali dei sensori di velocità ruota (con scanner o oscilloscopio), controllo della resistenza e continuità dei sensori, ispezione delle ruote dentate (tone ring). Un sensore ABS sporco di fango o con ruota dentata danneggiata è la causa più comune di malfunzionamento.",
    studyTips:
      "Studia il ciclo di modulazione della pressione ABS (aumento, mantenimento, riduzione) in dettaglio: capire la fisica del sistema aiuta a diagnosticarlo. Impara la differenza tra sensori di velocità passivi (magnetorefrattivi, due fili, producono una tensione AC) e attivi (Hall, tre fili, producono un segnale digitale). Ricorda che la spia ABS accesa isola solo il sistema ABS: i freni normali continuano a funzionare.",
  },
  "dm-15": {
    explain:
      "L'ESP (Electronic Stability Program) o ESC (Electronic Stability Control) è un sistema attivo di sicurezza che previene il sovrasterzo e il sottosterzo durante le manovre critiche. Confronta la direzione che il conducente vuole seguire (angolo del volante) con la direzione reale del veicolo (sensore di imbardata). Se rileva una differenza, frena selettivamente le singole ruote e riduce la coppia motore per stabilizzare il veicolo.",
    deepen:
      "L'ESP è obbligatorio su tutti i nuovi veicoli europei dal 2014. Integra e coordina l'ABS, il TCS (controllo trazione), il BAS (assistenza alla frenata) e altre funzioni di stabilità. I sensori aggiuntivi rispetto all'ABS: sensore angolo sterzo, sensore di imbardata/rollio (accelerometro a 2 assi), sensore di pressione freni. La centralina ESP calcola in tempo reale la traiettoria reale vs quella desiderata e interviene entro 20–50 ms. La diagnosi ESP prevede l'inizializzazione del sensore angolo sterzo dopo ogni intervento sullo sterzo o regolazione assetto. Un sensore di imbardata guasto può causare interventi ESP indesiderati o disinserimento del sistema.",
    studyTips:
      "Studia ESP come sistema di sistemi: capire come integra ABS, TCS e controllo coppia motore è fondamentale per diagnosticarne i malfunzionamenti. Impara la procedura di inizializzazione del sensore angolo sterzo — è obbligatoria dopo qualsiasi intervento allo sterzo e spesso dimenticata. Memorizza i DTC tipici dell'ESP e a quali sensori o attuatori corrispondono.",
  },
  "dm-16": {
    explain:
      "Il sistema di climatizzazione dell'auto raffredda, riscalda e deumidifica l'aria nell'abitacolo. Funziona come un frigorifero: un fluido refrigerante circola in un circuito chiuso assorbendo calore dall'abitacolo e rilasciandolo all'esterno. Il compressore è il cuore del sistema e viene azionato dal motore tramite una cinghia. Il sistema di riscaldamento sfrutta il calore del liquido di raffreddamento del motore.",
    deepen:
      "Il ciclo frigorifero del climatizzatore auto: il compressore comprime il refrigerante in fase gassosa, il condensatore (davanti al radiatore) raffredda e liquefa il gas cedendo calore all'esterno, la valvola di espansione o tubo orifizio abbassa la pressione, l'evaporatore (nell'abitacolo) assorbe calore dall'aria dell'abitacolo evaporando il refrigerante. Il refrigerante usato è R134a (pre-2017) o R1234yf (post-2017, meno impatto ambientale). La diagnosi del climatizzatore prevede: misurazione delle pressioni (lato alta e bassa pressione con manometri), verifica della carica di refrigerante (vista tramite spia liquido), controllo del compressore (attivazione, presa della frizione), verifica dell'assenza di perdite con il rilevatore di gas.",
    studyTips:
      "Impara il ciclo termodinamico del climatizzatore in modo pratico: alta pressione/calore sul lato condensatore, bassa pressione/freddo sul lato evaporatore. Studia i valori di riferimento delle pressioni lato alta e bassa a diverse temperature ambiente. Ricorda che l'uso dell'aria condizionata aumenta il consumo di carburante del 10–20% — informazione utile per i clienti.",
  },
  "dm-17": {
    explain:
      "I sistemi ADAS (Advanced Driver Assistance Systems) sono tecnologie che aiutano il conducente nella guida riducendo il rischio di incidenti. Includono: frenata autonoma di emergenza (AEB), mantenimento della corsia (LKA), controllo adattivo della velocità (ACC), riconoscimento segnali stradali, monitoraggio angoli ciechi. Usano telecamere, radar e sensori ultrasonici per 'vedere' l'ambiente intorno al veicolo.",
    deepen:
      "I sensori ADAS principali: telecamere frontali (riconoscimento corsie, pedoni, segnali), radar a corto/lungo raggio (ACC, rilevamento ostacoli), sensori LiDAR (rare sulle auto di serie), sensori ultrasonici (parcheggio, distanza breve). La calibrazione dei sensori ADAS è fondamentale dopo: sostituzione del parabrezza, lavori allo sterzo, modifica all'assetto. Esistono due tipi di calibrazione: statica (su piattaforma con target specifici in officina) e dinamica (guida su strada rettilinea). La mancata calibrazione dopo un intervento può rendere il sistema ADAS inaffidabile o inattivo con possibile responsabilità legale del tecnico.",
    studyTips:
      "Studia i sistemi ADAS come un insieme di sensori che devono lavorare in modo integrato. Impara quali interventi richiedono la calibrazione degli ADAS — è una competenza sempre più richiesta in officina. Comprendi la differenza tra calibrazione statica e dinamica e quando si applica ciascuna: sbagliare tipo di calibrazione può risultare in un sistema non funzionante.",
  },
  "dm-18": {
    explain:
      "La diagnosi del cambio automatico richiede l'uso dello scanner per leggere i dati della centralina TCM (Transmission Control Module). Il cambio automatico è controllato elettronicamente e usa oli speciali (ATF) a pressione idraulica per innestare i rapporti. I problemi più comuni sono: innesti bruschi, slittamento dell'embrayage, mancato inserimento di un rapporto. Spesso il problema non è meccanico ma elettronico o idraulico.",
    deepen:
      "Le tipologie di cambio automatico: cambio automatico tradizionale (torque converter + pacchi frizione), cambio a doppia frizione DCT (due alberi con frizioni separate per rapporti pari e dispari), CVT (trasmissione a variazione continua con cinghia o catena), cambio automatizzato AMT (cambio manuale con attuatori elettroattuati). La diagnosi prevede: lettura dei DTC specifici cambio, monitoraggio dei parametri in tempo reale (temperatura ATF, pressioni, slippage), test di adattamento. Il fluido ATF è fondamentale: il colore (deve essere rosso trasparente) e l'odore (bruciato indica surriscaldamento) sono indicatori immediati di stato. La sostituzione dell'ATF è una manutenzione spesso trascurata.",
    studyTips:
      "Studia i diversi tipi di cambio automatico con le specifiche di diagnosi di ciascuno: DCT e CVT hanno logiche di controllo molto diverse dal cambio automatico tradizionale. Impara a leggere i parametri del cambio in tempo reale: temperatura ATF (massima normale ~120°C), pressione idraulica, rapporto inserito vs richiesto. La sostituzione dell'ATF è un intervento di manutenzione preventiva che previene la maggior parte dei problemi.",
  },
  "dm-19": {
    explain:
      "La diagnosi del sistema di sterzo verifica che il volante risponda correttamente e che il veicolo segua la direzione impostata. I problemi più comuni sono: gioco eccessivo nel volante, tiro verso un lato, rumore durante la sterzata, spia ESP o EPS accesa. Lo sterzo moderno è spesso elettrico (EPS) e ha una centralina dedicata con codici DTC specifici.",
    deepen:
      "Il servosterzo elettrico EPS (Electric Power Steering) ha eliminato la pompa idraulica, migliorando l'efficienza e consentendo funzioni avanzate (variazione dell'assistenza con la velocità). I componenti dell'EPS: motore elettrico (assiale o sulla cremagliera), sensore di coppia sterzante, sensore angolo sterzo, centralina EPS. La diagnosi EPS prevede: lettura DTC centralina EPS, verifica del segnale del sensore di coppia (fondamentale per l'assistenza corretta), calibrazione del sensore angolo sterzo. Problemi comuni: motore EPS surriscaldato (troppa sterzata ferma), sensore coppia guasto (perdita di assistenza), guasto centralina EPS. La geometria ruote (convergenza, campanatura, caster) influenza direttamente il comportamento dello sterzo e va verificata dopo ogni intervento sul sistema.",
    studyTips:
      "Studia la differenza tra servosterzo idraulico e EPS: per il diagnostico, l'EPS ha molti più dati leggibili con lo scanner. Impara la procedura di inizializzazione del sensore angolo sterzo dopo ogni intervento. Comprendi come convergenza e campanatura influenzano il tiro del veicolo: un tiro verso un lato non è sempre un problema allo sterzo ma può essere di assetto.",
  },
  "dm-20": {
    explain:
      "La diagnosi delle sospensioni riguarda i componenti che collegano il telaio alle ruote e assorbono le irregolarità del fondo stradale. I problemi più comuni sono: rumore su buche, rollio eccessivo in curva, vibrazioni, usura irregolare dei pneumatici, spia sospensioni attive accesa. Le sospensioni danneggiate compromettono la sicurezza del veicolo e devono essere riparate tempestivamente.",
    deepen:
      "I componenti principali delle sospensioni: ammortizzatori (smorzano le oscillazioni), molle (sostengono il peso del veicolo), bracci/triangoli (guidano il movimento della ruota), silent block/boccole (assorbono le vibrazioni), barra stabilizzatrice + gommini + biellette (riduce il rollio). I test diagnostici: prova di rimbalzo manuale (premi il cofano, se rimbalza più di una volta l'ammortizzatore è usurato), ispezione visiva per perdite di olio dagli ammortizzatori, controllo del gioco dei giunto sferici e dei silent block, test dinamico su strada (ascolto rumori su vari fondi). Le sospensioni elettroniche (CDC — Continuous Damping Control) hanno centraline con DTC leggibili e possono variare l'ammortizzazione in tempo reale.",
    studyTips:
      "Impara a ispezionare le sospensioni in modo sistematico: inizia dall'alto (boccole, bracci) e scendi verso il basso (giunto sferico, semiasse). La prova del rimbalzo è un test rapido ma non conclusivo: completa sempre con ispezione visiva sotto il veicolo su ponte. Studia l'influenza delle sospensioni sull'usura dei pneumatici: un'usura irregolare è spesso il primo sintomo di un componente usurato.",
  },
  "dm-21": {
    explain:
      "La diagnosi del sistema frenante è fondamentale per la sicurezza del veicolo. I problemi più comuni sono: frenata lunga, veicolo che tira da un lato durante la frenata, vibrazioni al pedale, rumore di stridio, pedale che va a fondo. Il controllo del sistema frenante deve essere fatto regolarmente e deve includere: spessore delle pastiglie e dei dischi, stato del liquido freni, tenuta del circuito idraulico.",
    deepen:
      "La diagnosi del sistema frenante comprende: misurazione dello spessore delle pastiglie (minimo tipico 2–3 mm) e dei dischi (il minimo è inciso sul disco stesso), controllo del liquido freni (punto di ebollizione: nuovo > 260°C DOT4, da sostituire se < 180°C — si misura con tester apposito), verifica della tenuta del circuito idraulico (pressione con pinze chiuse), test ABS con scanner, controllo visivo delle pinze e cilindri per perdite. Il fading (perdita di efficienza per surriscaldamento) si verifica con l'uso ripetuto dei freni in discesa. L'analisi della curva di decelerazione con il frenodinamometro a rulli è obbligatoria alla revisione ministeriale.",
    studyTips:
      "Memorizza i valori limite di spessore per pastiglie e dischi e dove trovarli (sul disco o nel manuale tecnico). Impara a testare il liquido freni con il tester elettronico: il punto di ebollizione è il parametro critico di sicurezza. Studia la relazione tra usura asimmetrica delle pastiglie e pinza bloccata: è una delle cause più comuni di tiro laterale durante la frenata.",
  },
  "dm-22": {
    explain:
      "La verifica della geometria delle ruote (assetto) controlla gli angoli con cui le ruote sono posizionate rispetto al veicolo: convergenza, campanatura, caster e incidenza. Una geometria scorretta causa usura irregolare dei pneumatici, tiro del veicolo verso un lato e consumo maggiore di carburante. Si verifica e corregge con macchine specifiche (banco assetto) dopo interventi alle sospensioni o urti.",
    deepen:
      "I quattro angoli principali dell'assetto: convergenza (angolo di orientamento orizzontale delle ruote, positiva o negativa), campanatura (inclinazione verticale della ruota vista frontalmente, positiva o negativa), caster (inclinazione dell'asse di sterzata visto lateralmente, influenza la stabilità in rettilineo), angolo di incidenza (relazione tra asse di sterzata e perpendicolare alla strada). Il banco assetto a quattro ruote misura tutti gli angoli e li confronta con i valori del costruttore. Le ruote posteriori su alcune auto non sono regolabili — se fuori specifica indica deformazione del telaio. L'assetto DEVE essere verificato dopo: sostituzione di qualsiasi componente delle sospensioni/sterzo, urti significativi, montaggio di pneumatici nuovi di misura diversa.",
    studyTips:
      "Studia i quattro angoli dell'assetto con il loro effetto sull'usura dei pneumatici: la convergenza influenza principalmente l'usura laterale, la campanatura quella del bordo interno/esterno. Impara a leggere un referto di assetto: i valori attuali vengono confrontati con i valori di riferimento del costruttore, il verde indica OK, il rosso fuori specifica. Collega ogni angolo fuori specifica a un possibile componente usurato o deformato.",
  },
  "dm-23": {
    explain:
      "La diagnosi elettrica dei cavi e connettori è spesso la parte più difficile della diagnostica veicolare. Molti guasti non sono causati da sensori o centraline rotte, ma da cavi interrotti, ossidati o connettori mal collegati. Un cavo interrotto causa circuito aperto (nessun segnale), un cavo in cortocircuito a massa causa segnale a zero, un connettore ossidato causa resistenza aggiuntiva che altera i valori.",
    deepen:
      "I guasti elettrici si classificano in: circuito aperto (filo interrotto, connettore staccato — resistenza infinita), cortocircuito a massa (filo tocca la carrozzeria — corrente eccessiva, segnale basso), cortocircuito a positivo (filo tocca il +12V — segnale alto fisso, possibile danno centralina), alta resistenza (ossidazione, connettori allentati — segnale distorto, intermittente). Gli strumenti per la diagnosi elettrica: multimetro (tensione, resistenza, caduta di tensione), pinza amperometrica (corrente senza interrompere il circuito), oscilloscopio (forme d'onda, comunicazione CAN). La tecnica della 'caduta di tensione' è più affidabile della misura di resistenza per diagnosticare cavi e connettori sotto carico.",
    studyTips:
      "Impara la tecnica della caduta di tensione: è il metodo più efficace per individuare resistenze parassite nei cavi — un cavo sano deve avere < 0,2V di caduta sotto carico. Studia i quattro tipi di guasto elettrico (circuito aperto, cortocircuito a massa, a positivo, alta resistenza) con il sintomo e il valore che si legge con il multimetro per ciascuno. Ricorda: ossidare il connettore con spray lucidacontatti può mascherare il problema ma non risolverlo definitivamente.",
  },
  "dm-24": {
    explain:
      "I veicoli ibridi e completamente elettrici hanno sistemi ad alta tensione (tipicamente 200–800V) che richiedono formazione specifica e dispositivi di sicurezza particolari per la diagnosi e la manutenzione. Il sistema ibrido affianca un motore elettrico al motore termico per ridurre le emissioni. Il veicolo elettrico usa solo il motore elettrico alimentato da una grande batteria agli ioni di litio.",
    deepen:
      "I sistemi ibridi si dividono in: mild hybrid (MHEV, 12–48V, aiuto ridotto al motore), full hybrid (HEV, 200–300V, può muoversi solo elettrico a bassa velocità), plug-in hybrid (PHEV, batteria grande ricaricabile da rete). Il BMS (Battery Management System) monitora ogni cella della batteria HV: tensione, temperatura, stato di carica (SOC) e stato di salute (SOH). La diagnosi dei sistemi HV richiede certificazione specifica (PEI/LOTO — Lockout/Tagout), guanti HV classe 00 minimo, multimetro CAT III 1000V. I DTC del sistema HV sono separati da quelli del motore termico. La degrado della batteria HV si misura con lo State of Health (SOH) — sotto l'80% inizia a ridursi significativamente l'autonomia.",
    studyTips:
      "Studia i requisiti di sicurezza per lavorare sui sistemi ad alta tensione PRIMA di qualsiasi intervento: non è negoziabile. Impara la procedura di de-energizzazione del sistema HV (isolamento del Service Plug) — ogni costruttore ha la sua procedura specifica. Studia il BMS e i parametri di salute della batteria: SOC (carica attuale), SOH (salute a lungo termine), temperatura delle celle.",
  },
  "dm-25": {
    explain:
      "La manutenzione programmata è l'insieme degli interventi periodici previsti dal costruttore per mantenere il veicolo in condizioni ottimali di sicurezza e affidabilità. Ogni costruttore definisce le scadenze in km o mesi nel libretto di manutenzione. I principali interventi sono: cambio olio e filtro, sostituzione filtro aria, filtro carburante, filtro abitacolo, cinghia di distribuzione e liquido freni.",
    deepen:
      "Il piano di manutenzione si divide in: manutenzione ordinaria (ogni 15.000–30.000 km: olio, filtri) e manutenzione straordinaria (ogni 60.000–150.000 km: cinghia distribuzione, candele, kit frizione, liquido freni). I veicoli moderni con olio di lunga durata (VW, BMW, Mercedes) usano intervalli variabili basati sulla qualità dell'olio (Long Life Service): l'intervallo è calcolato dalla centralina in base allo stile di guida. La cinghia di distribuzione è il componente più critico: la sua rottura causa danni catastrofici al motore (interferente o non interferente). L'obbligo di manutenzione è legato alla garanzia del costruttore: interventi non eseguiti o eseguiti con materiali non conformi possono decadere la garanzia.",
    studyTips:
      "Memorizza i principali intervalli di manutenzione ordinaria e straordinaria. Studia la cinghia di distribuzione come componente critico: impara a riconoscere i segni di usura (crettature, denti consumati) e le conseguenze della rottura su motori interferenti. La scelta dell'olio motore è fondamentale: studia le specifiche ACEA, API e le approvazioni costruttore (VW 504.00, BMW LL-04, ecc.).",
  },
  "dm-26": {
    explain:
      "Il service è l'insieme delle operazioni di manutenzione e revisione che vengono svolte periodicamente sull'autoveicolo. Il tagliando ordinario comprende cambio olio e filtri. La revisione ministeriale (ogni due anni) verifica la conformità del veicolo ai requisiti di sicurezza e ambientali. Mantenere il libretto di manutenzione aggiornato è importante per la garanzia e per il valore del veicolo al momento della rivendita.",
    deepen:
      "La revisione periodica in Italia si svolge presso officine autorizzate o motorizzazioni e comprende: verifica dei freni (frenodinamometro), controllo della geometria fari (fascio luminoso), analisi dei gas di scarico (opacità fumo diesel, CO/HC/lambda benzina), verifica dei giochi dello sterzo e delle sospensioni, controllo dello stato delle gomme, verifica dei sistemi di sicurezza (cinture, airbag spia). Il Service Plus o tagliando allargato include anche la verifica dell'usura di pastiglie, dischi, cinghie, batteria, liquido raffreddamento e antigelo. Le officine autorizzate accedono ai Technical Service Bulletins (TSB) del costruttore che documentano problemi noti e le relative soluzioni.",
    studyTips:
      "Studia cosa viene verificato durante la revisione ministeriale e i valori limite per ogni controllo. Impara le procedure di analisi dei gas di scarico per benzina (CO, HC, lambda) e diesel (opacità fumo) con i limiti normativi. Comprendi il significato del libretto di manutenzione e dei bolli del tagliando per la garanzia e il valore del veicolo.",
  },
  "dm-27": {
    explain:
      "I pneumatici sono l'unico punto di contatto tra il veicolo e la strada, quindi il loro stato è fondamentale per la sicurezza. La diagnosi dei pneumatici include la verifica del battistrada (minimo 1,6 mm di legge, consigliato 3 mm), la pressione (fondamentale per sicurezza e consumi), l'usura e lo stato delle spalle. Un pneumatico usato o danneggiato può causare perdita di controllo improvvisa.",
    deepen:
      "L'usura dei pneumatici fornisce informazioni preziose sulla meccanica del veicolo: usura centrale (gonfiaggio eccessivo), usura sui bordi (gonfiaggio insufficiente), usura interna (campanatura negativa eccessiva), usura esterna (campanatura positiva eccessiva), usura a chiazze (ammortizzatori esauriti), usura a dente di sega (assetto scorretto). Il sistema TPMS (Tyre Pressure Monitoring System) è obbligatorio su tutti i nuovi veicoli dal 2014: può essere diretto (sensori nel cerchio) o indiretto (usa l'ABS per rilevare differenze di rotolamento). La rotazione dei pneumatici ogni 10.000–15.000 km uniforma l'usura. L'indice di velocità e portata è inciso sul fianco del pneumatico e deve essere rispettato.",
    studyTips:
      "Studia l'usura dei pneumatici come fonte diagnostica: ogni tipo di usura anomala indica un problema specifico (assetto, pressione, ammortizzatori). Impara a leggere la marcatura del pneumatico (205/55 R16 91V): larghezza, altezza, diametro cerchio, indice di carico, indice di velocità. Ricorda i limiti legali: battistrada < 1,6 mm è fuori norma e può determinare responsabilità in caso di incidente.",
  },
  "dm-28": {
    explain:
      "Il sistema di avviamento comprende la batteria, il motorino di avviamento e l'alternatore. La batteria fornisce l'energia per far girare il motorino che fa partire il motore. L'alternatore ricarica la batteria durante il funzionamento. I problemi più comuni sono: batteria scarica, motorino che gira lento o non gira, spia batteria accesa, avviamento difficoltoso al freddo.",
    deepen:
      "La diagnosi del sistema di avviamento prevede: test della batteria con analizzatore digitale (misura la capacità in CCA — Cold Cranking Ampere — e lo stato di salute), verifica della tensione di avviamento (non deve scendere sotto 9,6V durante la cranking), test dell'alternatore (tensione di carica 13,8–14,5V, corrente massima). Le cause di batteria scarica ricorrente: alternatore guasto o sottodimensionato, perdita di corrente a veicolo fermo (dark current > 50 mA con tutti i sistemi in sleep), batteria vecchia (vita media 4–5 anni). I moderni sistemi Start-Stop richiedono batterie AGM o EFB specifiche: non sostituibili con batterie standard. Dopo la sostituzione della batteria, alcune centraline richiedono la codifica (BMW, Mercedes, VW).",
    studyTips:
      "Impara a usare l'analizzatore di batterie: misura CCA attuale vs nominale e lo stato di salute in percentuale. Studia la procedura per rilevare la perdita di corrente a riposo: collegare un amperometro in serie e rimuovere fusibili uno per uno per isolare il circuito responsabile. Ricorda che le batterie AGM per Start-Stop NON si possono sostituire con batterie standard: è un errore comune che causa guasti alla centralina.",
  },
  "dm-29": {
    explain:
      "La sicurezza in officina è obbligatoria per legge (D.Lgs. 81/2008) e fondamentale per proteggere la salute dei lavoratori. I rischi principali in un'officina di diagnostica sono: elettrocuzione (sistemi ad alta tensione), esposizione a fumi e sostanze chimiche, rischi meccanici (organi in movimento), rumore. Ogni lavoratore deve conoscere i rischi del proprio posto di lavoro e usare correttamente i DPI.",
    deepen:
      "Il D.Lgs. 81/2008 (Testo Unico sulla Sicurezza) obbliga il datore di lavoro a: valutare i rischi e redigere il DVR (Documento di Valutazione dei Rischi), nominare RSPP (Responsabile del Servizio di Prevenzione e Protezione) e MC (Medico Competente), formare e informare i lavoratori, fornire DPI adeguati. Le figure obbligatorie nella sicurezza: RSPP, RLS (Rappresentante dei Lavoratori per la Sicurezza), MC, Addetti all'emergenza (primo soccorso e antincendio). In officina di diagnostica i rischi specifici: sistemi HV veicoli ibridi/elettrici (guanti HV, formazione specifica), gas di scarico (ventilazione adeguata, tubi di evacuazione fumi), solventi e detergenti (schede di sicurezza SDS, ventilazione). La segnaletica di sicurezza (ISO 7010) deve essere presente e visibile.",
    studyTips:
      "Studia le figure della sicurezza e i loro obblighi: RSPP, RLS, MC — in un'interrogazione su D.Lgs. 81 vengono quasi sempre chiesti. Impara i DPI specifici per ogni rischio dell'officina: non basta sapere che esistono, devi sapere quale DPI si usa per quale rischio. Memorizza le procedure di emergenza: evacuazione, primo soccorso, segnalazione infortuni — sono obblighi normativi conoscibili.",
  },
  "dm-30": {
    explain:
      "I guasti intermittenti sono i più difficili da diagnosticare perché il problema non è sempre presente: l'auto funziona normalmente in officina ma si guasta durante l'uso. Spesso la centralina memorizza un codice DTC ma poi lo cancella automaticamente dopo alcuni cicli senza il guasto. Il diagnostico deve raccogliere informazioni dettagliate dal cliente, analizzare i freeze frame data e usare il data logger per registrare i parametri durante il guasto.",
    deepen:
      "Le cause più comuni di guasti intermittenti: connettori ossidati o allentati (si manifestano con vibrazioni o variazioni di temperatura), cavi parzialmente interrotti (conducono solo sotto certe condizioni meccaniche), sensori difettosi (malfunzionano solo a caldo o a freddo), centraline con problemi di firmware (guasti software intermittenti). La tecnica del 'wiggle test' consiste nello scuotere connettori e cavi mentre si monitora il segnale con lo scanner o l'oscilloscopio: se il segnale varia, si è trovata la zona del problema. Il freeze frame data memorizzato con il DTC contiene le condizioni al momento del guasto: km/h, giri motore, temperatura, load — sono informazioni preziose. Il data logger permette di registrare centinaia di parametri per ore.",
    studyTips:
      "Sviluppa una metodologia sistematica per i guasti intermittenti: 1) raccogliere informazioni dettagliate dal cliente (quando, come, con quale frequenza), 2) leggere i DTC e i freeze frame, 3) riprodurre le condizioni del guasto, 4) usare il data logger. La raccolta delle informazioni dal cliente è spesso la parte più importante — molti tecnici la trascurano. Studia il freeze frame data: i parametri registrati al momento del guasto sono la prima pista da seguire.",
  },
  // dia-31 through dia-70 — from partial file
  ...diagnostica31_70,
};

// ---------------------------------------------------------------------------
// Elettrica/Elettronica — el-31 through el-70 (partial file)
// ---------------------------------------------------------------------------
import elettrica31_70 from "./partials/elettrica_31_70";

/**
 * Topic-specific responses for Elettrica/Elettronica.
 * Keys are topic IDs (el-01 … el-70).
 */
export const ELETTRICA_RESPONSES: Record<string, TopicResponses> = {
  "el-01": {
    explain:
      "La corrente elettrica è il flusso di elettroni attraverso un conduttore. Si misura in Ampere (A). La tensione (o differenza di potenziale) è la 'forza' che spinge gli elettroni a muoversi e si misura in Volt (V). Pensa alla tensione come alla pressione dell'acqua in un tubo e alla corrente come alla quantità d'acqua che scorre. Senza tensione non c'è corrente.",
    deepen:
      "La corrente può essere continua (DC — Direct Current: flusso costante in un'unica direzione, come in una batteria) o alternata (AC — Alternating Current: inverte la direzione periodicamente, come nella rete domestica a 50 Hz). La densità di corrente J = I/A (A/m²) misura la corrente per unità di sezione del conduttore. La tensione è sempre una grandezza relativa (si misura tra due punti), mai assoluta. I portatori di carica nei metalli sono gli elettroni liberi; nei liquidi e gas ionizzati sono ioni positivi e negativi.",
    studyTips:
      "Usa sempre l'analogia idraulica: tensione = pressione, corrente = portata, resistenza = restringimento del tubo. Disegna schemi con direzione convenzionale della corrente (da + a −) distinta dal flusso reale degli elettroni (da − a +). Memorizza le unità di misura fondamentali: V (Volt), A (Ampere), Ω (Ohm) — compaiono in ogni esercizio.",
  },
  "el-02": {
    explain:
      "La resistenza elettrica è la 'opposizione' che un materiale offre al passaggio della corrente. Si misura in Ohm (Ω). La Legge di Ohm dice che la tensione è uguale alla corrente moltiplicata per la resistenza: V = I × R. Questo significa che se aumenti la tensione, aumenta anche la corrente (con resistenza fissa). La resistenza dipende dal materiale, dalla lunghezza e dalla sezione del conduttore.",
    deepen:
      "La Legge di Ohm vale solo per i conduttori ohmici (resistenza costante al variare di tensione e corrente). La resistività ρ è una proprietà del materiale: R = ρ × L / A (L = lunghezza, A = sezione). I conduttori hanno bassa resistività (rame: 1,7×10⁻⁸ Ω·m), gli isolanti alta (vetro: ~10¹² Ω·m). La resistenza varia con la temperatura: per i conduttori metallici aumenta con la temperatura (coefficiente termico positivo α); per i semiconduttori diminuisce (NTC, PTC). Il codice colori delle resistenze usa bande colorate per indicare il valore in Ohm e la tolleranza.",
    studyTips:
      "Memorizza V = I × R nelle tre forme: V = IR, I = V/R, R = V/I. Esercitati a calcolare la terza grandezza quando ne sono date due. Impara il codice colori delle resistenze (nero=0, marrone=1, rosso=2, arancione=3, giallo=4, verde=5, blu=6, viola=7, grigio=8, bianco=9) — è spesso richiesto nei test pratici.",
  },
  "el-03": {
    explain:
      "In un circuito in serie i componenti sono collegati uno dopo l'altro, come vagoni di un treno. La stessa corrente passa attraverso tutti. La resistenza totale è la somma di tutte le resistenze. In un circuito in parallelo i componenti sono collegati tutti allo stesso paio di punti, come strade diverse che portano allo stesso posto. La tensione ai capi di ogni componente è uguale. La resistenza totale è minore della resistenza più piccola.",
    deepen:
      "In serie: R_tot = R₁ + R₂ + … + Rₙ; la corrente è la stessa in ogni ramo (I₁ = I₂ = … = I); le tensioni si sommano (V₁ + V₂ + … = V_tot). In parallelo: 1/R_tot = 1/R₁ + 1/R₂ + … + 1/Rₙ; la tensione è la stessa ai capi di ogni resistenza; le correnti si sommano (I₁ + I₂ + … = I_tot). Le Leggi di Kirchhoff sono fondamentali: KCL (legge dei nodi: la somma delle correnti entranti = uscenti) e KVL (legge delle maglie: la somma algebrica delle tensioni in una maglia chiusa = 0).",
    studyTips:
      "Per i circuiti serie, ricorda: stesso I, somma delle V. Per i paralleli: stessa V, somma degli I. Disegna sempre lo schema elettrico prima di calcolare. Per circuiti misti, semplifica passo per passo: individua prima le resistenze in serie o in parallelo 'pure', riducile a una equivalente, poi procedi con il resto.",
  },
  "el-04": {
    explain:
      "La potenza elettrica misura quanto velocemente un componente consuma o produce energia. Si misura in Watt (W). La formula è P = V × I (tensione per corrente). L'energia elettrica è la potenza moltiplicata per il tempo: E = P × t, misurata in Joule (J) o kilowattora (kWh) sulla bolletta. Un elettrodomestico da 1000 W (1 kW) acceso per 1 ora consuma 1 kWh.",
    deepen:
      "Le formule della potenza combinate con la Legge di Ohm danno: P = V²/R e P = I²×R. L'effetto Joule è il calore generato dalla corrente in una resistenza: Q = I²×R×t (Joule). L'energia si misura anche in kWh per uso pratico (1 kWh = 3,6×10⁶ J). La potenza apparente (VA), attiva (W) e reattiva (VAR) sono concetti fondamentali per i circuiti in corrente alternata: il fattore di potenza cos φ = P / S indica l'efficienza energetica del circuito. Un fattore di potenza basso causa perdite e penalizzazioni sulle bollette industriali.",
    studyTips:
      "Memorizza le tre forme della potenza: P = VI, P = V²/R, P = I²R. Scegli la formula in base alle grandezze che conosci. Per i calcoli dell'energia, converti sempre in kWh per la bolletta (dividi i Joule per 3,6×10⁶). Studia l'effetto Joule e il suo ruolo nei fusibili e nelle resistenze di riscaldamento.",
  },
  "el-05": {
    explain:
      "Il campo elettrico è la regione dello spazio intorno a una carica elettrica dove si esercita una forza su altre cariche. Si misura in V/m. Un condensatore è un componente che immagazzina energia sotto forma di campo elettrico tra due piastre conduttrici separate da un isolante (dielettrico). La capacità (C) si misura in Farad (F) e indica quanta carica può immagazzinare per ogni Volt.",
    deepen:
      "La capacità di un condensatore dipende dall'area delle piastre (A), dalla distanza tra esse (d) e dalla costante dielettrica del materiale (ε): C = ε × A / d. L'energia immagazzinata in un condensatore è E = ½CV². I condensatori in serie si combinano come le resistenze in parallelo (1/C_tot = 1/C₁ + 1/C₂ + …); in parallelo si sommano (C_tot = C₁ + C₂ + …). La costante di tempo di un circuito RC è τ = RC: è il tempo impiegato dal condensatore per caricarsi al 63% della tensione finale. I condensatori bloccano la corrente continua ma lasciano passare la corrente alternata.",
    studyTips:
      "Impara la differenza tra condensatori in serie e in parallelo: è l'inverso rispetto alle resistenze. Studia la costante di tempo τ = RC: è fondamentale per capire i tempi di risposta dei circuiti. Associa sempre il condensatore alla sua funzione pratica: filtro nei circuiti audio, disaccoppiamento, accumulo di energia negli alimentatori.",
  },
  "el-06": {
    explain:
      "Il campo magnetico è la regione dello spazio in cui si esercitano forze su magneti e cariche in movimento. Si misura in Tesla (T). Un filo percorso da corrente genera un campo magnetico intorno a sé. L'induzione elettromagnetica è il fenomeno per cui un campo magnetico variabile genera una tensione (forza elettromotrice indotta) in un conduttore — questa è la base del funzionamento di generatori e trasformatori.",
    deepen:
      "La Legge di Faraday afferma che la forza elettromotrice indotta (fem) è proporzionale alla velocità di variazione del flusso magnetico: fem = −dΦ/dt. La Legge di Lenz specifica che la corrente indotta si oppone alla variazione che l'ha causata (segno negativo). L'induttore (bobina) si oppone alle variazioni di corrente immagazzinando energia nel campo magnetico: E = ½LI². La costante di tempo di un circuito RL è τ = L/R. La mutua induzione è il principio base del trasformatore: la variazione di corrente in un avvolgimento genera una fem nell'avvolgimento adiacente.",
    studyTips:
      "Studia la Legge di Faraday e la Legge di Lenz insieme: la prima dice quanta fem si genera, la seconda dice la sua direzione. Per la regola della mano destra, associa la direzione della corrente al verso del campo magnetico generato. Confronta condensatori e induttori come elementi complementari: uno immagazzina energia nel campo elettrico, l'altro in quello magnetico.",
  },
  "el-07": {
    explain:
      "La corrente alternata (AC) è una corrente che cambia periodicamente direzione. Nella rete elettrica italiana ha una frequenza di 50 Hz (50 cicli al secondo) e una tensione nominale di 230 V. Un trasformatore è un dispositivo che modifica la tensione della corrente alternata: può aumentarla (trasformatore elevatore) o ridurla (trasformatore riduttore). Il rapporto tra le tensioni è uguale al rapporto tra il numero di spire degli avvolgimenti.",
    deepen:
      "I valori efficaci (RMS) della corrente alternata sono quelli equivalenti ai valori DC per la stessa potenza dissipata: V_rms = V_peak / √2. Un trasformatore ideale rispetta la conservazione dell'energia: V₁/V₂ = N₁/N₂ = I₂/I₁ (dove N è il numero di spire). I trasformatori reali hanno perdite nel ferro (isteresi e Foucault) e nel rame (effetto Joule). L'autotrasformatore usa un unico avvolgimento con presa intermedia. La frequenza non cambia attraverso un trasformatore. I trasformatori di corrente (TA) e di tensione (TV) sono usati in impianti di misura e protezione.",
    studyTips:
      "Memorizza il rapporto di trasformazione: V₁/V₂ = N₁/N₂. Per la potenza, ricorda che un trasformatore ideale conserva la potenza (P₁ = P₂), quindi se aumenta la tensione, diminuisce la corrente. Studia la differenza tra valore di picco e valore efficace (RMS): nella vita reale si usano quasi sempre i valori RMS.",
  },
  "el-08": {
    explain:
      "Un diodo è un componente semiconduttore che permette alla corrente di scorrere in un solo senso (dal polo positivo anodo verso il polo negativo catodo) e la blocca nell'altro. È come una valvola a senso unico per la corrente. I diodi si usano principalmente per la rettificazione (convertire la corrente alternata in continua) e come protezione contro le inversioni di polarità. Il diodo LED emette luce quando è percorso da corrente.",
    deepen:
      "Il diodo è formato da una giunzione p-n: un lato drogato positivamente (p) e uno negativamente (n). Quando è in polarizzazione diretta (anodo positivo), la barriera di potenziale si abbassa (~0,6–0,7 V per il silicio) e la corrente scorre. In polarizzazione inversa, la corrente è bloccata fino alla tensione di breakdown. Il diodo Zener lavora intenzionalmente nella zona di breakdown per stabilizzare tensioni (usato come regolatore). Il diodo Schottky ha caduta di tensione minore (~0,3 V) e tempi di commutazione rapidissimi. Il ponte di Graetz (quattro diodi) è il più comune raddrizzatore a onda intera.",
    studyTips:
      "Ricorda la regola pratica: un diodo al silicio in conduzione diretta ha una caduta di ~0,7 V. Per i circuiti di rettificazione, disegna la forma d'onda in ingresso e uscita: vedi subito se è a semionda (un diodo) o a onda intera (ponte). Studia le applicazioni pratiche: protezione polarità inversa nei circuiti automotive, LED, Zener come riferimento di tensione.",
  },
  "el-09": {
    explain:
      "Il transistor BJT (Bipolar Junction Transistor) è un componente a tre terminali: base (B), collettore (C) e emettitore (E). Una piccola corrente nella base controlla una corrente molto più grande tra collettore ed emettitore. Questo effetto di amplificazione lo rende utile come amplificatore di segnale o come interruttore elettronico. Esistono due tipi: NPN (il più comune) e PNP.",
    deepen:
      "Il BJT ha tre zone di funzionamento: zona attiva (amplificatore: I_C = β × I_B, con β = guadagno tipicamente 100–500), saturazione (interruttore chiuso: V_CE ≈ 0,2 V), interdizione (interruttore aperto: I_C ≈ 0). Il punto di lavoro (Q) si imposta con la rete di polarizzazione. La retta di carico collega il punto di saturazione al punto di interdizione sul piano I_C – V_CE. La temperatura influenza molto il BJT: il guadagno β e le correnti di fuga aumentano con la temperatura. I circuiti di polarizzazione stabili usano la resistenza di emettitore per compensare le variazioni termiche.",
    studyTips:
      "Studia le tre zone di funzionamento del BJT con esempi pratici: zona attiva per l'amplificatore audio, saturazione/interdizione per l'interruttore digitale. Memorizza le condizioni: NPN in zona attiva → V_BE ≈ 0,7 V, V_CE > 0,2 V, I_C = β × I_B. Disegna sempre il circuito equivalente e la retta di carico prima di fare calcoli.",
  },
  "el-10": {
    explain:
      "Il transistor MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor) è controllato dalla tensione (non dalla corrente) applicata al terminale gate (G). I terminali sono: gate (G), drain (D) e source (S). Quando la tensione gate-source supera una soglia (V_GS_th), il MOSFET si accende e permette la corrente da drain a source. Consuma pochissima corrente al gate, quindi è ideale per circuiti digitali e alimentatori a commutazione.",
    deepen:
      "I MOSFET si dividono in canale N (n-ch, il più comune: si accende con V_GS positivo) e canale P (p-ch: si accende con V_GS negativo). Il MOSFET ha tre zone operative: interdizione (interruttore aperto: V_GS < V_th), lineare (resistore controllato: R_DS_on basso), saturazione (generatore di corrente: I_D = k(V_GS − V_th)²/2). I Power MOSFET (IRFZ44N, IRF540) sono usati negli inverter automotive e nei motori brushless. Il parametro R_DS_on (resistenza in conduzione) determina le perdite in commutazione. I MOSFET logici (Logic Level) si accendono con V_GS = 5 V o 3,3 V per interfacciarsi direttamente con microcontrollori.",
    studyTips:
      "Confronta MOSFET e BJT: il MOSFET è controllato in tensione (ingresso ad alta impedenza), il BJT in corrente. Per i Power MOSFET, studia R_DS_on: determina le perdite per conduzione e il riscaldamento. Impara a scegliere il MOSFET giusto per un'applicazione: V_GS_th, V_DS_max, I_D_max e R_DS_on sono i parametri principali.",
  },
  "el-11": {
    explain:
      "L'amplificatore operazionale (Op-Amp) è un circuito integrato con due ingressi (invertente − e non invertente +) e un'uscita. Amplifica la differenza di tensione tra i due ingressi. Da solo ha un guadagno elevatissimo, ma aggiungendo una rete di resistenze esterne si configurano amplificatori con guadagno preciso e controllato. L'Op-Amp è usato in amplificatori, sommatori, integratori, comparatori e filtri.",
    deepen:
      "Le configurazioni fondamentali: amplificatore invertente (G = −R_f/R_in), amplificatore non invertente (G = 1 + R_f/R_in), buffer unitario (G = 1, altissima impedenza d'ingresso), sommatore invertente, integratore, derivatore, comparatore (senza feedback). Le ipotesi di Op-Amp ideale: guadagno aperto infinito, impedenza d'ingresso infinita, impedenza d'uscita zero, banda infinita. I parametri reali da conoscere: slew rate (velocità massima di variazione dell'uscita), CMRR (reiezione del modo comune), offset tensione. Il LM741 e il TL071 sono tra i più classici; il LM324 include quattro Op-Amp in un unico package.",
    studyTips:
      "Studia le due configurazioni fondamentali (invertente e non invertente) con le loro formule di guadagno. Risolvi i circuiti con Op-Amp applicando le regole di Op-Amp ideale: 1) la tensione agli ingressi è uguale, 2) la corrente agli ingressi è zero. Esercitati a dimensionare le resistenze di feedback per ottenere un guadagno target.",
  },
  "el-12": {
    explain:
      "La logica digitale usa solo due stati: 0 (basso, tipicamente 0 V) e 1 (alto, tipicamente 3,3 V o 5 V). Le porte logiche sono i mattoni di base dei circuiti digitali. Le porte fondamentali sono: AND (uscita 1 solo se entrambi gli ingressi sono 1), OR (uscita 1 se almeno un ingresso è 1), NOT (inverte l'ingresso), NAND, NOR, XOR. Ogni porta ha una tabella della verità che elenca tutti i possibili ingressi e l'uscita corrispondente.",
    deepen:
      "L'algebra di Boole è il fondamento della logica digitale: usa le operazioni AND (·), OR (+) e NOT (̄). I teoremi di De Morgan: NOT(A·B) = NOT(A) + NOT(B) e NOT(A+B) = NOT(A)·NOT(B) — permettono di convertire tra porte NAND e NOR. Le famiglie logiche TTL (5 V, veloce) e CMOS (3,3 V o 1,8 V, basso consumo) hanno caratteristiche di tensione di soglia diverse. Un circuito combinatorio ha uscite che dipendono solo dagli ingressi attuali; un circuito sequenziale ha memoria (flip-flop). La minimizzazione di funzioni booleane si fa con le mappe di Karnaugh (K-map).",
    studyTips:
      "Costruisci la tabella della verità per ogni porta logica e memorizzala. Esercitati con i teoremi di De Morgan trasformando circuiti NAND in equivalenti NOR e viceversa. Per le mappe di Karnaugh, impara a raggruppare le celle con valore 1 in gruppi di potenze di 2 per trovare l'espressione minima.",
  },
  "el-13": {
    explain:
      "I computer e i circuiti digitali usano il sistema binario che ha solo due cifre: 0 e 1 (bit). Il sistema decimale che usiamo ha 10 cifre (0–9). Il sistema esadecimale usa 16 simboli (0–9 e A–F) ed è usato per rappresentare in modo compatto i dati binari. Un byte è formato da 8 bit. Saper convertire tra decimale, binario ed esadecimale è fondamentale in elettronica digitale.",
    deepen:
      "Conversione binario → decimale: moltiplica ogni bit per la potenza di 2 della sua posizione (2⁰, 2¹, 2², …). Decimale → binario: dividi ripetutamente per 2 e leggi i resti dal basso verso l'alto. Binario ↔ esadecimale: raggruppa i bit a 4 a 4 (ogni gruppo di 4 bit corrisponde a una cifra esadecimale). I numeri negativi in binario si rappresentano con il complemento a 2: si invertono tutti i bit e si aggiunge 1. La codifica ASCII usa 7 bit (128 caratteri) per rappresentare lettere, numeri e simboli; Unicode estende questo a milioni di caratteri.",
    studyTips:
      "Impara le prime 16 potenze di 2: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384, 32768. Per convertire rapidamente binario-esadecimale, memorizza la tabella dei 16 valori (0000=0, 0001=1, …, 1111=F). Esercitati a convertire numeri decimali di uso comune (255, 128, 64, 32) — sono frequenti nei problemi.",
  },
  "el-14": {
    explain:
      "Un flip-flop è il componente base della memoria digitale: può memorizzare un singolo bit (0 o 1). A differenza delle porte logiche, il flip-flop ha memoria: l'uscita non dipende solo dagli ingressi attuali ma anche dallo stato precedente. I tipi principali sono SR, D, JK e T. Un registro è un insieme di flip-flop che memorizzano più bit insieme (es. un registro a 8 bit memorizza un byte).",
    deepen:
      "Il flip-flop D (Data) è il più usato: all'arrivo del fronte di salita del clock, l'uscita Q assume il valore dell'ingresso D. Il flip-flop JK risolve lo stato proibito del SR: quando J=K=1, l'uscita si toglie (toggle). I registri si classificano in: registro parallelo (tutti i bit caricati simultaneamente), registro a scorrimento (SIPO, PISO, SISO, PIPO — Serial/Parallel In/Out). Il contatore è un registro che incrementa o decrementa il suo valore a ogni ciclo di clock. I contatori binari naturali, BCD e ad anello sono applicazioni fondamentali.",
    studyTips:
      "Studia il flip-flop D come elemento base: impara il suo comportamento con i fronti del clock (edge-triggered). Per i registri a scorrimento, segui i bit attraverso le celle uno per uno per capire il funzionamento. Per i contatori, costruisci la tabella degli stati per i primi cicli e verifica che il pattern sia corretto prima di procedere con l'analisi.",
  },
  "el-15": {
    explain:
      "Un microcontrollore è un piccolo computer integrato su un unico chip: contiene CPU, memoria (RAM e Flash), e interfacce di input/output. I microprocessori sono CPU potenti ma richiedono componenti esterni per memoria e I/O. I microcontrollori (come Arduino/ATmega, STM32, PIC) sono usati nei sistemi embedded: elettrodomestici, auto, robot, sensori. Si programmano principalmente in C o C++.",
    deepen:
      "L'architettura di un microcontrollore comprende: CPU con ALU e registri, memoria Flash (programma), RAM (dati), timer/counter, UART/SPI/I²C (comunicazione seriale), ADC (convertitore analogico-digitale), PWM (modulazione di larghezza di impulso), GPIO (General Purpose Input/Output). L'architettura Harvard separa bus dati e istruzioni (più veloce); Von Neumann usa un unico bus. I microcontrollori ARM Cortex-M (STM32, nRF52) dominano il mercato industriale; i PIC (Microchip) e AVR (Atmel/Arduino) sono diffusi nell'educazione. Il ciclo di sviluppo embedded comprende: scrittura del codice, compilazione cross, flashing sul target, debug con JTAG/SWD.",
    studyTips:
      "Inizia con Arduino Uno (ATmega328P) per comprendere i concetti base in modo pratico. Studia le periferiche più comuni: GPIO, UART, SPI, I²C — ogni sensore e modulo usa uno di questi protocolli. Per la scelta del microcontrollore, considera: frequenza CPU, memoria Flash e RAM, periferiche disponibili, consumo e package.",
  },
  "el-16": {
    explain:
      "I sensori rilevano grandezze fisiche (temperatura, pressione, velocità, luce) e le convertono in segnali elettrici. Gli attuatori fanno il contrario: convertono segnali elettrici in azioni fisiche (movimento di un motore, apertura di una valvola, accensione di un LED). Insieme, sensori e attuatori formano l'interfaccia tra il mondo fisico e i circuiti elettronici. In un veicolo, i sensori monitorano tutto il funzionamento del motore e degli impianti.",
    deepen:
      "Classificazione dei sensori per uscita: attivi (generano segnale senza alimentazione: termocoppia, dinamo), passivi (richiedono alimentazione: NTC, encoder, Hall). Per uscita: analogici (segnale continuo: 0–5 V, 4–20 mA), digitali (on/off o protocollo: PWM, SPI, I²C), a frequenza. I sensori automobilistici principali: sensore di posizione albero a camme e albero motore (Hall o induttivo), sensore MAP (pressione collettore), MAF (portata aria), NTC (temperatura acqua e aria), Lambda/O₂ (larghezza banda), knock sensor (piezoelettrico). Gli attuatori automobilistici: iniettori (solenoide), bobine di accensione, EGR, papillon elettronico.",
    studyTips:
      "Studia ogni sensore con: grandezza misurata, principio di funzionamento, tipo di uscita, range di valori normali. Per i sensori automobilistici, impara i valori attesi con lo scanner: sapere quando un valore è normale o fuori range è la base della diagnostica. Collega ogni sensore al sistema che controlla: sensore MAP → centralina → iniettori (catena causa-effetto).",
  },
  "el-17": {
    explain:
      "Un segnale analogico è una grandezza che varia in modo continuo nel tempo (come la voce, la temperatura o la tensione di un sensore). Un segnale digitale ha solo due valori possibili: alto (1) o basso (0). I computer e i microcontrollori lavorano in digitale, ma il mondo reale è analogico. Per far comunicare questi due mondi si usano i convertitori analogico-digitale (ADC) e digitale-analogico (DAC).",
    deepen:
      "I parametri fondamentali di un segnale: ampiezza (valore di picco), frequenza (cicli al secondo, Hz), fase (ritardo temporale rispetto a un riferimento), forma d'onda (sinusoidale, quadra, triangolare). Il teorema di Nyquist-Shannon afferma che per campionare correttamente un segnale analogico bisogna campionare ad almeno il doppio della frequenza massima del segnale. Il PWM (Pulse Width Modulation) è una tecnica per trasmettere informazioni analogiche con segnali digitali variando la larghezza degli impulsi. La modulazione AM e FM usano lo stesso principio per la trasmissione radio.",
    studyTips:
      "Visualizza i segnali con l'oscilloscopio (reale o simulato): è il modo migliore per capire ampiezza, frequenza e forma d'onda. Studia il PWM come tecnica fondamentale nel controllo dei motori e nelle alimentazioni switching. Per il teorema di Nyquist, ricorda il concetto pratico: per campionare un segnale audio fino a 20 kHz, occorre campionare ad almeno 40 kHz (il CD usa 44.100 Hz).",
  },
  "el-18": {
    explain:
      "Un convertitore ADC (Analogico-Digitale) trasforma un segnale analogico (tensione continua variabile) in un numero digitale che il microcontrollore può elaborare. Un DAC (Digitale-Analogico) fa l'operazione inversa: converte un numero digitale in una tensione analogica. Questi convertitori sono presenti in quasi tutti i dispositivi elettronici moderni: sensori, audio, strumenti di misura, sistemi di controllo.",
    deepen:
      "I parametri fondamentali di un ADC: risoluzione (numero di bit: un ADC a 10 bit divide il range in 2¹⁰ = 1024 livelli), frequenza di campionamento (sample rate, in Hz o MHz), range d'ingresso (tipicamente 0–3,3 V o 0–5 V), errore di quantizzazione (±½ LSB inevitabile). Le architetture ADC: approssimazioni successive (SAR, il più comune nei microcontrollori), sigma-delta (alta risoluzione, bassa velocità, usato negli strumenti di misura), a rampa (lento), flash (velocissimo, usato negli oscilloscopi digitali). Il filtro anti-aliasing precede sempre l'ADC per rispettare il teorema di Nyquist.",
    studyTips:
      "Studia la relazione tra risoluzione e precisione: un ADC a 10 bit su range 5 V ha step di 5V/1024 ≈ 4,9 mV. Per scegliere un ADC, considera sempre risoluzione e velocità: alta risoluzione e alta velocità insieme costano molto. Collega il concetto di ADC ai sensori automobilistici: la centralina usa ADC interni per leggere i sensori analogici (MAP, NTC, TPS).",
  },
  "el-19": {
    explain:
      "Le reti di comunicazione industriale permettono la comunicazione tra dispositivi (PLC, sensori, attuatori, PC) in ambiente industriale. I protocolli più usati sono: CAN bus (usato anche nelle automobili), Modbus, Profibus, Profinet, Ethernet industriale. Ogni protocollo ha caratteristiche diverse di velocità, distanza, robustezza ai disturbi e costo. La scelta del protocollo giusto dipende dall'applicazione specifica.",
    deepen:
      "Il CAN bus (Controller Area Network) è nato nell'automotive (Bosch, 1983) ma è diffuso anche nell'industria: velocità fino a 1 Mbit/s, topologia a bus differenziale (CAN_H e CAN_L), comunicazione a messaggi con ID prioritizzato, robustezza ai disturbi elettromagnetici. Modbus RTU/TCP è il più diffuso per la semplicità: master-slave, registri a 16 bit. Profibus DP è lo standard tedesco per l'automazione di fabbrica. Profinet è la versione Ethernet real-time di Profibus. OPC-UA è il protocollo standard per l'Industria 4.0 e l'Internet of Things industriale (IIoT). La diagnostica di rete si fa con analizzatori di protocollo (Wireshark per Ethernet, strumenti dedicati per CAN/Modbus).",
    studyTips:
      "Studia il CAN bus in dettaglio: è il protocollo che userai in diagnostica automotive. Comprendi la struttura del frame CAN (ID, DLC, dati, CRC) e il concetto di priorità basata sull'ID. Per le reti industriali, studia i livelli OSI e dove si posiziona ogni protocollo. Collega ogni protocollo a un'applicazione reale che conosci.",
  },
  "el-20": {
    explain:
      "Il PLC (Programmable Logic Controller) è un computer industriale robusto progettato per controllare macchine e processi automatizzati. Legge gli ingressi dai sensori, esegue il programma di controllo e comanda gli attuatori. Il linguaggio di programmazione più diffuso è il Ladder (o diagramma a contatti), che rappresenta la logica di controllo come un circuito elettrico con contatti e bobine. È usato nelle linee di produzione, negli impianti e nei macchinari industriali.",
    deepen:
      "Lo standard IEC 61131-3 definisce cinque linguaggi di programmazione PLC: Ladder (LD), Function Block Diagram (FBD), Structured Text (ST, simile al Pascal), Instruction List (IL), Sequential Function Chart (SFC). I blocchi funzionali fondamentali: timer (TON, TOF, TP), contatori (CTU, CTD, CTUD), comparatori, operazioni matematiche. Il ciclo di scansione del PLC: lettura degli ingressi → esecuzione del programma → aggiornamento delle uscite (ripetuto ogni 1–100 ms). La comunicazione tra PLC avviene tramite Profibus, Profinet, Modbus. I moderni PLC (Siemens S7, Allen-Bradley, Schneider Modicon) integrano anche funzioni di sicurezza (Safety PLC, SIL 2/3).",
    studyTips:
      "Inizia con la logica Ladder partendo dai circuiti più semplici (contatto normalmente aperto, normalmente chiuso, bobina). Costruisci sempre la tabella I/O prima di scrivere il programma: elenca ogni sensore (ingresso) e ogni attuatore (uscita) con il suo indirizzo nel PLC. Simula il programma prima di scaricarlo sul PLC reale per verificare la logica senza rischi.",
  },
  "el-21": {
    explain:
      "I motori elettrici DC (corrente continua) convertono l'energia elettrica in energia meccanica. La velocità di rotazione è proporzionale alla tensione applicata; la coppia è proporzionale alla corrente. I motori DC hanno due parti principali: lo statore (parte fissa con i magneti) e il rotore (parte girevole con le bobine). Il collettore e le spazzole trasferiscono la corrente al rotore. Sono usati in applicazioni che richiedono controllo preciso della velocità.",
    deepen:
      "Il motore DC a magneti permanenti è il più semplice: velocità = (V − I×R) / K_e, dove K_e è la costante della forza controelettromotrice (BEMF). La BEMF aumenta con la velocità e limita la corrente assorbita. Il controllo della velocità si realizza con: variazione di tensione (PWM), controllo in corrente (torque control), chopper (interruttore ad alta frequenza). Il motore DC brushless (BLDC) usa sensori Hall o encoder al posto di spazzole: più efficiente, minor manutenzione, vita più lunga. Il motore DC a serie (trazione) ha coppia elevata agli spunti ma velocità incontrollabile a vuoto. La curva caratteristica coppia-velocità (N-T) è fondamentale per abbinare motore e carico.",
    studyTips:
      "Studia la curva caratteristica N-T (coppia-velocità) del motore DC: mostra come coppia e velocità si influenzano reciprocamente. Per il controllo PWM, calcola il duty cycle necessario per la velocità desiderata. Impara la differenza tra motore DC con spazzole (brushed) e senza (brushless): vantaggi e svantaggi di ciascuno in base all'applicazione.",
  },
  "el-22": {
    explain:
      "Il motore asincrono trifase è il motore elettrico più usato nell'industria. È alimentato da tre fasi sfasate di 120° che creano un campo magnetico rotante nello statore. Il rotore 'insegue' questo campo ma non lo raggiunge mai (da qui 'asincrono'). Non ha spazzole né collettore: è robusto, economico e richiede poca manutenzione. La velocità nominale è leggermente inferiore alla velocità di sincronismo.",
    deepen:
      "La velocità di sincronismo: n_s = 60 × f / p (dove f = frequenza, p = numero di coppie polari). Lo scorrimento s = (n_s − n) / n_s (tipicamente 2–8% a pieno carico). La coppia è proporzionale allo scorrimento nella zona stabile di funzionamento. Il collegamento stella (Y) e triangolo (Δ) determinano la tensione applicata agli avvolgimenti: in stella la tensione di fase è V_linea/√3. L'avviamento diretto causa correnti elevate (5–8 × I_nominale); metodi di avviamento soft: stella-triangolo, autotrasformatore, soft starter, inverter. Il motore asincrono monofase (usato nelle lavatrici, ventilatori) ha un avvolgimento ausiliario con condensatore per creare lo sfasamento.",
    studyTips:
      "Memorizza la formula della velocità di sincronismo: n_s = 60f/p. Calcola lo scorrimento e la velocità nominale per motori a 2, 4 e 6 poli a 50 Hz. Studia i metodi di avviamento e le loro differenze: l'avvio diretto è semplice ma impegnativo per la rete; l'inverter è il più flessibile ma anche il più costoso.",
  },
  "el-23": {
    explain:
      "Un inverter (o variatore di frequenza, VFD) è un dispositivo elettronico che converte la corrente continua (o l'alternata della rete) in corrente alternata a frequenza variabile. Cambiando la frequenza, si cambia la velocità del motore asincrono. Questo permette un controllo preciso della velocità, riduce i consumi energetici e protegge il motore dalle sovracorrenti di avviamento. È diventato fondamentale nell'industria e nei veicoli elettrici.",
    deepen:
      "L'inverter trifase è composto da sei transistor IGBT (Insulated Gate Bipolar Transistor) disposti a ponte. La tecnica di modulazione è il PWM sinusoidale: la frequenza dei polsi è alta (2–20 kHz) mentre la frequenza del segnale fondamentale varia da 0 a 200 Hz. Il controllo V/f (scalare) mantiene costante il rapporto tensione/frequenza per mantenere la coppia massima costante. Il controllo vettoriale (FOC — Field Oriented Control) controlla separatamente la componente di flusso e di coppia per risposte dinamiche veloci. Gli inverter moderni integrano protezioni: sovracorrente, sovratemperatura, sovratensione DC bus, guasto a terra.",
    studyTips:
      "Studia lo schema a blocchi di un inverter: raddrizzatore AC-DC → bus DC → ponte inverter IGBT → motore. Comprendi la tecnica PWM: più alta è la frequenza di switching, più 'pulita' è la forma d'onda al motore ma maggiori sono le perdite negli IGBT. Per il controllo V/f, impara il grafico tensione-frequenza e perché è importante mantenerlo costante a basse velocità.",
  },
  "el-24": {
    explain:
      "L'impianto elettrico dell'autoveicolo alimenta e controlla tutti i sistemi elettrici della vettura: avviamento, illuminazione, sensori, centraline, comfort e sicurezza. La tensione nominale è 12 V (sistema a 14 V in funzionamento). La batteria è la sorgente di energia principale a veicolo fermo; l'alternatore ricarica la batteria e alimenta il sistema durante la marcia. Il quadro strumenti e le spie segnalano lo stato dei vari impianti.",
    deepen:
      "L'architettura elettrica moderna usa la comunicazione CAN bus tra le centraline (ECU — Electronic Control Unit) invece di cablaggio punto-punto. Le reti principali: CAN powertrain (motore, cambio), CAN comfort (clima, sedili, porte), LIN bus (carichi a bassa priorità: retrovisori, finestrini), FlexRay/Ethernet (sistemi di sicurezza e ADAS). Il BCM (Body Control Module) gestisce le funzioni di carrozzeria. La protezione circuiti usa fusibili (tipo lama, maxi-fusibili) e relè. I connettori multipin usano codici colore e targhette per facilitare la diagnosi. Il wiring diagram (schema elettrico) è indispensabile per diagnosticare i guasti.",
    studyTips:
      "Studia come leggere uno schema elettrico (wiring diagram): individua i simboli dei componenti principali, i colori dei fili, la numerazione dei connettori e i punti di massa. Impara la struttura del CAN bus automotive: senza capire come comunicano le centraline, la diagnostica moderna è impossibile. Esercitati con lo schema delle reti più semplici (illuminazione, avviamento) prima di affrontare quelle complesse (ABS, airbag).",
  },
  "el-25": {
    explain:
      "La batteria del veicolo immagazzina energia chimica e la fornisce come energia elettrica. Quella standard ha una tensione nominale di 12 V (6 celle da 2 V in serie). L'alternatore è il generatore che, azionato dal motore, ricarica la batteria e alimenta i carichi elettrici del veicolo durante la marcia. La tensione di ricarica è circa 13,8–14,5 V. Se l'alternatore è guasto, la spia batteria sul cruscotto si accende.",
    deepen:
      "La batteria al piombo-acido standard ha celle con piastre di piombo e acido solforico. La capacità si misura in Ah (Ampere-ora) e la potenza di avviamento in CCA (Cold Cranking Ampere a −18°C). Le batterie AGM (Absorbed Glass Mat) e EFB (Enhanced Flooded Battery) sono specifiche per i sistemi Start-Stop: accettano cariche e scariche ripetute senza degradarsi. L'alternatore con regolatore di tensione integrato mantiene la tensione a 14,1–14,5 V. La corrente di carica varia automaticamente in base allo stato di carica della batteria (più alta quando la batteria è scarica). I sistemi moderni con IBS (Intelligent Battery Sensor) monitorano lo stato della batteria e gestiscono la ricarica ottimizzando i consumi.",
    studyTips:
      "Studia i parametri della batteria: tensione a riposo (12,6 V = carica, 11,8 V = scarica), test CCA (non deve scendere sotto il 70% del valore nominale), tensione durante l'avviamento (non deve scendere sotto 9,6 V). Per l'alternatore, misura la tensione ai morsetti batteria con motore al minimo (~13,8 V) e a 2000 giri (~14,2 V). Ricorda: sostituzione batteria su veicoli moderni richiede spesso la codifica della centralina.",
  },
  "el-26": {
    explain:
      "I veicoli elettrici (BEV — Battery Electric Vehicle) sono alimentati esclusivamente da batterie ad alta tensione (da 200 V a 800 V) e uno o più motori elettrici. I veicoli ibridi (HEV) combinano un motore termico con uno o più motori elettrici. Il motore elettrico ha coppia immediata, alto rendimento e zero emissioni locali. La ricarica avviene tramite wallbox (AC, 7–22 kW) o colonnine fast charge (DC, 50–350 kW).",
    deepen:
      "L'architettura del powertrain elettrico: batteria HV → inverter trifase → motore sincrono a magneti permanenti (PMSM) → riduttore → ruote. Il BMS (Battery Management System) è il cervello della batteria: bilancia le celle (balancing), monitora tensione, temperatura e corrente, protegge da sovraccarica e scarica profonda. La frenata rigenerativa recupera energia cinetica durante la decelerazione, aumentando l'autonomia. I tipi di ibrido: micro-hybrid (solo Start-Stop), mild hybrid (48 V, recupera energia ma non si muove solo elettrico), full hybrid (200+ V, brevi tratte elettriche), plug-in hybrid (batteria grande, 30–60 km solo elettrico). La diagnostica HV richiede formazione specifica e DPI adeguati (guanti classe 00 minimo).",
    studyTips:
      "Studia la catena di trazione elettrica come sistema integrato: batteria → inverter → motore → riduttore. Per la sicurezza HV, impara le procedure di de-energizzazione del sistema (service plug) prima di qualsiasi intervento. Confronta i diversi livelli di ibridizzazione (micro, mild, full, PHEV, BEV) con una tabella: tensione, autonomia elettrica, capacità di recupero.",
  },
  "el-27": {
    explain:
      "La sicurezza elettrica riguarda le norme e le pratiche per prevenire infortuni da corrente elettrica. La corrente che attraversa il corpo umano può causare danni gravi o la morte. Le norme CEI (Comitato Elettrotecnico Italiano) stabiliscono i requisiti per la progettazione e l'installazione degli impianti elettrici. I dispositivi di protezione principali sono: fusibile (si brucia in caso di sovracorrente), interruttore magnetotermico (protegge da sovraccorrenti e cortocircuiti) e differenziale (protegge dalle dispersioni verso terra).",
    deepen:
      "Le tensioni pericolose per l'uomo: oltre 50 V AC o 120 V DC sono considerate pericolose (Low Voltage secondo CEI). La corrente letale è circa 50–100 mA. I gradi di protezione IP (Ingress Protection) indicano la resistenza a polvere e liquidi: IP44 = protetto da spruzzi, IP65 = ermetico, IP67 = immersione temporanea. I tipi di messa a terra: TT (neutro e terra separati, comune nelle civili), TN-S (neutro e terra separati in tutta l'impianto), IT (neutro isolato, usato negli ospedali). Le norme CEI 64-8 regolano gli impianti civili; la CEI EN 61140 definisce i principi di protezione dalle scosse elettriche. Ogni impianto deve avere un progetto firmato da un professionista abilitato (L. 46/90).",
    studyTips:
      "Studia i dispositivi di protezione in ordine logico: fusibile e magnetotermico → protezione da sovracorrente; differenziale → protezione da dispersione. Per il grado IP, ricorda il formato IPxx: prima cifra = polvere (0–6), seconda cifra = acqua (0–9). Per la sicurezza sui veicoli HV, studia le procedure CEI specifiche per i sistemi ad alta tensione.",
  },
  "el-28": {
    explain:
      "Le fonti rinnovabili producono energia senza consumare combustibili fossili e senza emissioni di CO₂. Il fotovoltaico converte la luce solare direttamente in energia elettrica usando celle solari (effetto fotovoltaico). L'eolico converte la forza del vento in energia elettrica tramite turbine. Queste tecnologie sono diventate competitive con le fonti tradizionali e sono fondamentali per la transizione energetica.",
    deepen:
      "L'effetto fotovoltaico fu scoperto da Becquerel nel 1839: i fotoni della luce colpiscono la giunzione p-n del silicio e liberano coppie elettrone-lacuna, generando una tensione. L'efficienza delle celle solari commerciali varia dal 15% (policristallino) al 23% (monocristallino) al 45% (celle a concentrazione). Le turbine eoliche seguono la legge di Betz: il limite teorico di efficienza è 59,3% dell'energia cinetica del vento. La potenza disponibile è P = ½ρAv³ (dipende fortemente dalla velocità del vento). Il fattore di capacità indica quante ore equivalenti all'anno un impianto lavora a piena potenza: ~20% per il solare in Italia, ~25–35% per l'eolico.",
    studyTips:
      "Studia il confronto tra le diverse fonti rinnovabili con una tabella: tecnologia, efficienza, fattore di capacità, costi, pro e contro. Per il fotovoltaico, collegalo direttamente all'impianto completo (celle → moduli → string → inverter → rete). Per l'eolico, studia la curva di potenza della turbina: sotto una velocità minima non produce, raggiunge il massimo alla velocità nominale, poi si frena per sicurezza oltre la velocità limite.",
  },
  "el-29": {
    explain:
      "Un impianto fotovoltaico trasforma l'energia solare in energia elettrica. I componenti principali sono: pannelli solari (celle fotovoltaiche), inverter (converte la corrente continua DC dei pannelli in corrente alternata AC per la rete), quadro elettrico di connessione, contatori e sistemi di accumulo (batterie). La potenza si misura in kWp (kilowatt di picco, alla radiazione standard di 1000 W/m²). Un impianto da 3 kWp produce circa 3.000–4.000 kWh all'anno in Italia.",
    deepen:
      "La catena di conversione: sole → cella PV (DC, ~0,5 V per cella) → moduli in serie (stringa, tipicamente 20–30 pannelli, 300–600 V DC) → inverter string (DC → AC) → rete. L'MPPT (Maximum Power Point Tracking) dell'inverter ottimizza continuamente il punto di lavoro dei pannelli per estrarre la massima potenza. I sistemi con accumulo aggiungono un inverter ibrido e batterie agli ioni di litio. La producibilità dipende da: irraggiamento solare locale, inclinazione e orientamento dei moduli (ottimale: 30° Sud in Italia), ombreggiature, temperatura (le celle perdono efficienza ad alte temperature). Il Conto Energia non esiste più; oggi esistono le Comunità Energetiche Rinnovabili (CER) e gli incentivi Superbonus.",
    studyTips:
      "Studia il dimensionamento di un impianto FV partendo dal consumo annuo dell'utenza: calcola la potenza necessaria e il numero di pannelli. Impara il ruolo dell'inverter e dell'MPPT: è il componente che ottimizza la resa dell'impianto. Per la diagnostica FV, studia i parametri da monitorare: tensione di stringa, corrente, potenza e il confronto con il valore atteso in base all'irraggiamento.",
  },
  "el-30": {
    explain:
      "La diagnostica elettronica dei veicoli usa strumenti specializzati per leggere i codici di errore (DTC — Diagnostic Trouble Code) memorizzati dalle centraline e per monitorare i parametri in tempo reale. Lo scanner OBD-II si collega alla porta diagnostica (presente su tutti i veicoli dal 2001) e permette di comunicare con le centraline del motore, ABS, airbag e altri sistemi. I DTC indicano il sistema e il tipo di guasto rilevato.",
    deepen:
      "Il protocollo OBD-II definisce una porta standardizzata (OBD-II DLC, 16 pin) e modalità di comunicazione universali per le funzioni base. Al di là dell'OBD-II standard, i costruttori usano protocolli proprietari per le funzioni avanzate: Volkswagen/Audi usano UDS (Unified Diagnostic Services) su KWP2000/CAN, BMW usa ISTA, Mercedes usa XENTRY. I parametri live (PID — Parameter IDs) permettono di vedere in tempo reale: giri motore, temperatura acqua, pressione carburante, avanzamento accensione, lambda, carica motore. Gli attuatori di test permettono di comandare direttamente iniettori, bobine, EGR e altri attuatori per verificare il loro funzionamento. La diagnostica oscilloscopica analizza la forma d'onda del segnale dei sensori: è il livello più profondo di diagnosi elettronica.",
    studyTips:
      "Studia la struttura di un codice DTC: prima lettera (P=powertrain, B=body, C=chassis, U=rete), poi cifra (0=standard OBD, 1=costruttore), poi tre cifre numeriche. Impara a usare i parametri live per verificare i sensori: confronta il valore reale con quello atteso nelle condizioni di test. Per la diagnostica avanzata, studia l'oscilloscopio applicato ai segnali automotive: segnale CKP (angolo), iniettore (impulso), lambda (ciclo tipico).",
  },
  ...elettrica31_70,
};

/**
 * Topic-specific responses for Scienze.
 * Keys are topic IDs (sci-01 … sci-70).
 * sci-01 through sci-35 are included here.
 * sci-36 through sci-70 will be appended by the second task,
 * which will also register this export in SUBJECT_RESPONSES.
 */
export const SCIENZE_RESPONSES: Record<string, TopicResponses> = {
  "sci-01": {
    explain:
      "La cellula è la più piccola unità vivente. Esistono due tipi principali: la cellula procariotica (senza nucleo, come i batteri) e la cellula eucariotica (con nucleo, come le cellule vegetali e animali). Ogni cellula ha una membrana che la delimita, un citoplasma in cui avvengono le reazioni chimiche, e diversi organuli con funzioni specifiche.",
    deepen:
      "Gli organuli principali della cellula eucariotica sono: il nucleo (contiene il DNA), i mitocondri (producono energia tramite respirazione cellulare), il reticolo endoplasmatico (liscio per i lipidi, rugoso per le proteine), l'apparato di Golgi (smistamento e secrezione proteica), i lisosomi (digestione cellulare) e, nelle cellule vegetali, i cloroplasti (fotosintesi) e il vacuolo centrale (turgore). La cellula procariotica manca di nucleo e organuli membranosi; il DNA è nel nucleoide.",
    studyTips:
      "Disegna la cellula eucariotica animale e vegetale affiancate, indicando gli organuli presenti solo in una delle due (cloroplasto, vacuolo, parete cellulare nelle vegetali; centrosoma nelle animali). Crea una tabella comparativa procariota/eucariota. Studia prima la struttura e poi la funzione di ogni organulo.",
  },
  "sci-02": {
    explain:
      "La membrana cellulare è uno strato flessibile che circonda ogni cellula e controlla cosa entra e cosa esce. È formata da un doppio strato di fosfolipidi con proteine incorporate (modello a mosaico fluido). Il trasporto può avvenire senza energia (trasporto passivo: diffusione, osmosi) oppure con energia (trasporto attivo) per spostare molecole contro gradiente.",
    deepen:
      "Il trasporto passivo include la diffusione semplice (molecole piccole e apolari, come O₂ e CO₂), la diffusione facilitata (attraverso proteine canale o carrier: glucosio, ioni) e l'osmosi (movimento dell'acqua attraverso una membrana semipermeabile verso la soluzione più concentrata). Il trasporto attivo usa ATP per pompare ioni contro gradiente: la pompa sodio-potassio (Na⁺/K⁺-ATPasi) è l'esempio classico. L'endocitosi e l'esocitosi spostano grandi molecole tramite vescicole.",
    studyTips:
      "Distingui nettamente trasporto passivo (con il gradiente, no energia) da attivo (contro gradiente, usa ATP). Per l'osmosi, ricorda: la cellula in soluzione ipertonica si raggrinzisce (plasmolisi nei vegetali), in ipotonica si gonfia. Fai schemi con frecce che mostrano il verso del trasporto e la presenza o assenza di ATP.",
  },
  "sci-03": {
    explain:
      "Il nucleo è il 'cervello' della cellula: contiene il DNA, il materiale genetico che porta le istruzioni per costruire e far funzionare la cellula. È delimitato dall'involucro nucleare, una doppia membrana con pori. All'interno c'è il nucleoplasma, la cromatina (DNA + proteine) e il nucleolo, dove si assembla l'RNA ribosomiale.",
    deepen:
      "Il DNA nella cellula umana è lungo circa 2 metri, ma è compattato in cromosomi grazie alle proteine istoniche (nucleosomi → solenoide → fibra cromatinica → cromatide). Nell'interfase il DNA si trova come cromatina (eucromatina = attiva, eterocromatina = inattiva). I pori nucleari regolano il passaggio di molecole: l'RNA messaggero prodotto nel nucleo deve uscire per raggiungere i ribosomi nel citoplasma. La cellula umana ha 46 cromosomi (23 coppie) nelle cellule somatiche e 23 nelle cellule sessuali.",
    studyTips:
      "Studia la struttura a livelli di compattamento del DNA: DNA nudo → nucleosoma → fibra da 30 nm → dominio a loop → cromatide → cromosoma. Per i numeri, ricorda: 46 cromosomi (2n) nelle cellule del corpo, 23 (n) nelle cellule sessuali. Collega il nucleo alla sintesi proteica: DNA → RNA (nel nucleo) → proteina (nel citoplasma).",
  },
  "sci-04": {
    explain:
      "La mitosi è il processo con cui una cellula si divide in due cellule figlie identiche alla cellula madre. Avviene per la crescita e il rinnovamento dei tessuti. Si divide in quattro fasi: profase (i cromosomi si condensano), metafase (i cromosomi si allineano al centro), anafase (i cromatidi si separano), telofase (si formano i due nuovi nuclei). Alla fine si divide il citoplasma (citodieresi).",
    deepen:
      "Prima della mitosi, nella fase S dell'interfase, ogni cromosoma viene duplicato formando due cromatidi fratelli uniti al centromero. Il fuso mitotico, fatto di microtubuli, si attacca ai cinetocori dei cromosomi e li trascina ai poli opposti della cellula. I checkpoint (G1/S, G2/M, spindle assembly checkpoint) controllano che ogni fase sia corretta prima di procedere. Errori nella mitosi possono portare ad aneuploidia (numero errato di cromosomi) e sono associati allo sviluppo di tumori.",
    studyTips:
      "Memorizza le quattro fasi della mitosi con l'acronimo PMAT: Profase, Metafase, Anafase, Telofase. Disegna ogni fase con i cromosomi in posizione corretta. Confronta mitosi e meiosi in una tabella: numero di divisioni, cellule prodotte, numero cromosomico, dove avviene.",
  },
  "sci-05": {
    explain:
      "La meiosi è un tipo speciale di divisione cellulare che produce le cellule sessuali (gameti: spermatozoi e cellule uovo). A differenza della mitosi, avviene in due divisioni successive (meiosi I e meiosi II) e produce 4 cellule figlie con la metà dei cromosomi della cellula madre. Questo è fondamentale per mantenere il numero di cromosomi costante quando i gameti si fondono nella fecondazione.",
    deepen:
      "La meiosi I separa i cromosomi omologhi (divisione riduzionale): questa è la differenza chiave rispetto alla mitosi. La meiosi II separa invece i cromatidi fratelli, come avviene nella mitosi. Il crossing-over nella profase I (scambio di segmenti tra cromosomi omologhi) e l'assortimento indipendente dei cromosomi omologhi generano enorme variabilità genetica. La spermatogenesi produce 4 spermatozoi funzionali; l'oogenesi produce 1 ovocita e 3 globuli polari non funzionali.",
    studyTips:
      "Disegna le due divisioni della meiosi mettendo a confronto visivo con la mitosi. Usa colori diversi per i cromosomi di origine paterna e materna. Ricorda il numero di cromosomi a ogni passaggio: 2n → (meiosi I) → n+n → (meiosi II) → n, n, n, n. Studia separatamente le fonti di variabilità genetica: crossing-over, assortimento indipendente, fecondazione casuale.",
  },
  "sci-06": {
    explain:
      "La fotosintesi è il processo con cui le piante (e alcune alghe e batteri) trasformano l'energia solare in energia chimica sotto forma di glucosio. Avviene nei cloroplasti usando la luce solare, l'acqua e l'anidride carbonica. Il risultato è glucosio (zucchero usato come fonte di energia) e ossigeno (rilasciato nell'atmosfera). L'equazione riassuntiva è: 6CO₂ + 6H₂O + luce → C₆H₁₂O₆ + 6O₂.",
    deepen:
      "La fotosintesi si divide in due fasi: le reazioni della luce (fase luminosa, nei tilacoidi) e il ciclo di Calvin (fase buia/ciclo di Benson, nello stroma). Nella fase luminosa, la luce eccita la clorofilla, l'acqua viene scissa (fotolisi: H₂O → 2H⁺ + ½O₂ + 2e⁻), e si produce ATP e NADPH. Nel ciclo di Calvin, l'ATP e il NADPH vengono usati per fissare la CO₂ e produrre G3P (gliceraldeide-3-fosfato), il precursore del glucosio. Le piante C4 e CAM hanno strategie aggiuntive per ridurre la fotorespirazione in condizioni di caldo e siccità.",
    studyTips:
      "Studia la fotosintesi in due blocchi separati: fase luminosa (cosa entra/esce: luce, H₂O → ATP, NADPH, O₂) e ciclo di Calvin (cosa entra/esce: CO₂, ATP, NADPH → G3P). Fai uno schema del cloroplasto indicando dove avviene ogni fase. Ricorda l'equazione globale e allenati a bilanciarla.",
  },
  "sci-07": {
    explain:
      "La respirazione cellulare è il processo con cui le cellule ricavano energia dal glucosio. Avviene nei mitocondri e consiste nella 'bruciatura controllata' del glucosio: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energia (ATP). La respirazione aerobica richiede ossigeno e produce molta energia (circa 36–38 molecole di ATP per ogni molecola di glucosio).",
    deepen:
      "La respirazione cellulare aerobica si divide in tre tappe: glicolisi (citoplasma: glucosio → 2 piruvato, netto 2 ATP + 2 NADH), ciclo di Krebs (matrice mitocondriale: acetil-CoA → CO₂, NADH, FADH₂, 2 ATP per glucosio) e catena di trasporto degli elettroni (membrana mitocondriale interna: NADH e FADH₂ → grande quantità di ATP tramite fosforilazione ossidativa). La respirazione anaerobica (fermentazione lattica e alcolica) avviene in assenza di O₂ e produce solo 2 ATP netti.",
    studyTips:
      "Studia le tre fasi della respirazione indicando per ciascuna: dove avviene, cosa entra, cosa esce e quante molecole di ATP si producono. Confronta respirazione aerobica e anaerobica in una tabella. Collega la fotosintesi alla respirazione come processi complementari: i prodotti di uno sono i reagenti dell'altro.",
  },
  "sci-08": {
    explain:
      "I tessuti vegetali sono gruppi di cellule specializzate con la stessa funzione. I principali tessuti delle piante sono: il tessuto meristematico (cellule che si dividono per la crescita), il tessuto di rivestimento (epidermide che protegge la pianta), il tessuto conduttore (xilema per l'acqua, floema per gli zuccheri), il tessuto di sostegno (collenchima e sclerenchima) e il tessuto fondamentale (parenchima per fotosintesi e riserva).",
    deepen:
      "I meristemi apicali (apici di radice e fusto) permettono la crescita in lunghezza; i meristemi laterali (cambio vascolare e cambio subero-fellodermico) permettono la crescita in spessore (accrescimento secondario, tipico delle piante legnose). Nello xilema, i vasi sono elementi morti con pareti lignificate che conducono la linfa grezza (acqua + sali minerali) verso l'alto per la traspirazione fogliare. Nel floema, le cellule cribrose vive trasportano la linfa elaborata (zuccheri) in entrambe le direzioni.",
    studyTips:
      "Studia i tessuti vegetali collegandoli alla struttura di radice, fusto e foglia. Per i tessuti conduttori, ricorda: xilema = acqua salendo, floema = zuccheri in entrambe le direzioni. Disegna una sezione trasversale del fusto erbaceo e del fusto legnoso indicando i tessuti principali.",
  },
  "sci-09": {
    explain:
      "I tessuti animali sono gruppi di cellule con la stessa struttura e funzione. I quattro tipi principali sono: tessuto epiteliale (riveste le superfici del corpo), tessuto connettivo (supporto e unione tra organi: osso, cartilagine, sangue, tessuto adiposo), tessuto muscolare (contrazione e movimento: striato scheletrico, liscio viscerale, cardiaco) e tessuto nervoso (trasmissione di segnali elettrici: neuroni e cellule gliali).",
    deepen:
      "Il tessuto epiteliale si distingue in epitelio di rivestimento (monostratificato o pluristratificato, semplice o pseudostratificato) ed epitelio ghiandolare (produce secrezioni: esocrino verso l'esterno, endocrino nel sangue). Il tessuto connettivo ha sempre matrice extracellulare abbondante: fibre collagene (resistenza) e fibre elastiche (elasticità). Il tessuto muscolare striato scheletrico è volontario; il liscio è involontario; il cardiaco ha caratteristiche intermedie. Il neurone è formato da corpo cellulare, dendriti (ricezione) e assone (trasmissione).",
    studyTips:
      "Studia i quattro tipi di tessuto con le loro sottocategorie usando immagini istologiche. Crea una tabella con colonne: tipo di tessuto, caratteristiche, funzione, dove si trova. Per il tessuto muscolare, confronta le tre varietà per striatura, volontarietà, forma cellulare e localizzazione.",
  },
  "sci-10": {
    explain:
      "Le proteine sono macromolecole formate da catene di amminoacidi. Sono le molecole più versatili della cellula e svolgono funzioni fondamentali: strutturale (collagene, cheratina), enzimatica (catalisi delle reazioni), di trasporto (emoglobina), di difesa (anticorpi), ormonale (insulina) e di movimento (actina, miosina). Gli amminoacidi sono 20 tipi diversi e la loro sequenza determina la funzione della proteina.",
    deepen:
      "La struttura delle proteine si descrive a quattro livelli: primaria (sequenza di amminoacidi), secondaria (strutture locali regolari: α-elica e foglietto β, stabilizzate da ponti idrogeno), terziaria (ripiegamento tridimensionale dell'intera catena, stabilizzato da interazioni idrofobiche, ponti disolfuro e ponti idrogeno) e quaternaria (associazione di più catene polipeptidiche, es. emoglobina = 4 catene). La funzione dipende dalla forma tridimensionale: se una proteina si denatura (perde la sua forma), perde la funzione.",
    studyTips:
      "Studia i quattro livelli strutturali delle proteine in sequenza, specificando le forze che stabilizzano ciascuno. Impara i 20 amminoacidi per categorie: non polari, polari, acidi, basici. Per le funzioni, fai esempi concreti per ogni categoria (trasporto: emoglobina; difesa: anticorpi; catalisi: amilasi).",
  },
  "sci-11": {
    explain:
      "Gli enzimi sono proteine che accelerano le reazioni chimiche nella cellula senza essere consumati. Funzionano abbassando l'energia di attivazione necessaria per far partire la reazione. Ogni enzima ha un sito attivo dove si lega il substrato (la molecola su cui agisce), formando il complesso enzima-substrato. Gli enzimi sono altamente specifici: ogni enzima catalizza solo un determinato tipo di reazione.",
    deepen:
      "La velocità delle reazioni enzimatiche dipende da temperatura (massima intorno a 37°C per gli enzimi umani, denaturazione oltre), pH (ogni enzima ha un pH ottimale: pepsina a pH 2, tripsina a pH 8) e concentrazione di substrato. Il modello 'chiave-serratura' descrive l'alta specificità; il modello 'adattamento indotto' è più preciso (il sito attivo si adatta al substrato). Gli inibitori enzimatici possono essere competitivi (occupano il sito attivo) o non competitivi (si legano altrove modificando la forma). Il metabolismo è la rete di reazioni catalizzate da enzimi: catabolismo (degradazione → energia) e anabolismo (sintesi → usa energia).",
    studyTips:
      "Studia la cinetica enzimatica con grafici: velocità vs concentrazione substrato (curva iperbolica, Km e Vmax), velocità vs temperatura (ottimo e denaturazione), velocità vs pH. Distingui inibizione competitiva (Km aumenta, Vmax invariata) da non competitiva (Km invariata, Vmax diminuisce). Fai esempi di enzimi importanti con substrato e prodotto.",
  },
  "sci-12": {
    explain:
      "I carboidrati (o zuccheri) sono molecole formate da carbonio, idrogeno e ossigeno. Sono la principale fonte di energia a rapido utilizzo per le cellule. Si dividono in monosaccaridi (glucosio, fruttosio, galattosio), disaccaridi (saccarosio, lattosio, maltosio) e polisaccaridi (amido, glicogeno, cellulosa). I lipidi (grassi) sono molecole non solubili in acqua, ricche di energia; comprendono trigliceridi, fosfolipidi (membrane) e colesterolo.",
    deepen:
      "I monosaccaridi si legano tra loro tramite legami glicosidici formando oligo- e polisaccaridi. L'amido (riserva nelle piante) e il glicogeno (riserva negli animali, nel fegato e nei muscoli) sono entrambi polimeri del glucosio ma con ramificazioni diverse. La cellulosa (parete cellulare vegetale) è anch'essa un polimero del glucosio ma con legame β-1,4 che la rende indigeribile per gli animali. I trigliceridi sono formati da glicerolo + 3 acidi grassi (saturi = solidi, insaturi = liquidi). I fosfolipidi hanno una testa polare e due code apolari: questa anfifilicità è alla base della struttura a doppio strato delle membrane.",
    studyTips:
      "Studia i carboidrati in tre livelli: mono → di → polisaccaridi, con esempi e funzione per ciascuno. Per i lipidi, distingui trigliceridi (riserva energetica), fosfolipidi (membrane) e colesterolo (membrane e ormoni). Ricorda la differenza tra amido (digeribile) e cellulosa (non digeribile) nonostante abbiano gli stessi monomeri.",
  },
  "sci-13": {
    explain:
      "Gli acidi nucleici sono le molecole che portano l'informazione genetica. Il DNA (acido desossiribonucleico) è a doppia elica e conserva le istruzioni per costruire le proteine. L'RNA (acido ribonucleico) è a singolo filamento e trasporta quelle istruzioni dal nucleo ai ribosomi. Entrambi sono formati da nucleotidi: ogni nucleotide ha uno zucchero (desossiribosio nel DNA, ribosio nell'RNA), una base azotata e un gruppo fosfato.",
    deepen:
      "Le basi azotate del DNA sono: adenina (A) e guanina (G) — purine — e citosina (C) e timina (T) — pirimidine. Le regole di Chargaff: A si appaio sempre con T (2 ponti H), C con G (3 ponti H). Nell'RNA la timina è sostituita dall'uracile (U). I tipi di RNA: mRNA (messaggero, porta l'informazione dal DNA al ribosoma), tRNA (transfer, porta gli amminoacidi al ribosoma), rRNA (ribosomiale, componente strutturale del ribosoma). La struttura a doppia elica del DNA fu proposta da Watson e Crick nel 1953 sulla base dei dati di diffrazione ai raggi X di Rosalind Franklin.",
    studyTips:
      "Memorizza le coppie di basi complementari e il numero di legami idrogeno: A=T (2), C≡G (3). Distingui DNA e RNA con una tabella: struttura, zucchero, basi, localizzazione, funzione. Per il flusso dell'informazione genetica (dogma centrale), studia la sequenza: DNA → (trascrizione) → mRNA → (traduzione) → proteina.",
  },
  "sci-14": {
    explain:
      "La sintesi proteica è il processo con cui le cellule costruiscono le proteine seguendo le istruzioni del DNA. Si divide in due fasi: la trascrizione (nel nucleo, il DNA viene copiato in mRNA) e la traduzione (nei ribosomi, l'mRNA viene 'letto' e la sequenza di basi viene convertita in una sequenza di amminoacidi). È il meccanismo fondamentale che collega il codice genetico alle proteine funzionali.",
    deepen:
      "Durante la trascrizione, l'RNA polimerasi si lega al promotore del gene, separa i due filamenti del DNA e sintetizza l'mRNA complementare al filamento stampo (3'→5') in direzione 5'→3'. Negli eucarioti, l'mRNA viene processato: aggiunta del cap in 5', aggiunta della coda poli-A in 3', e splicing (rimozione degli introni, unione degli esoni). Durante la traduzione, i ribosomi leggono i codoni dell'mRNA (triplette di basi) e i tRNA portano gli amminoacidi corrispondenti: il codone di inizio è AUG (metionina), i codoni di stop sono UAA, UAG, UGA. Il codice genetico è universale (quasi) e degenerato (più codoni per lo stesso amminoacido).",
    studyTips:
      "Studia trascrizione e traduzione come processi sequenziali: DNA → mRNA (trascrizione) → proteina (traduzione). Ricorda le caratteristiche del codice genetico: universale, degenerato, non sovrapposto, letto 5'→3'. Usa una tabella del codice genetico per esercitarti a trovare quali amminoacidi corrispondono a sequenze di codoni.",
  },
  "sci-15": {
    explain:
      "Le mutazioni genetiche sono cambiamenti permanenti nella sequenza del DNA. Possono riguardare un singolo nucleotide (mutazioni puntiformi: sostituzione, inserzione, delezione) oppure interi cromosomi (mutazioni cromosomiche: inversioni, traslocazioni, delezioni di grandi tratti). Le mutazioni possono essere spontanee o indotte da agenti esterni chiamati mutageni (raggi UV, raggi X, alcune sostanze chimiche).",
    deepen:
      "Le mutazioni puntiformi includono: sostituzioni (sinonime/silenti se non cambiano amminoacido; non-sinonime/missense se cambiano amminoacido; nonsense se creano un codone di stop prematuro) e mutazioni frameshift (inserzione o delezione di basi che cambiano la cornice di lettura, alterando tutti i codoni successivi). Le mutazioni somatiche colpiscono le cellule del corpo e non sono ereditabili (ma possono causare tumori); le mutazioni germinali colpiscono le cellule sessuali e si trasmettono alla progenie. La cellula ha meccanismi di riparazione del DNA: escissione delle basi, escissione dei nucleotidi, riparazione per mismatch.",
    studyTips:
      "Studia le mutazioni puntiformi distinguendo sostituzione, inserzione e delezione con esempi concreti di come cambiano la sequenza proteica. Ricorda la differenza tra mutazione somatica (non ereditabile) e germinale (ereditabile). Per i mutageni, associa ogni tipo a un meccanismo d'azione (es. UV → dimeri di timina).",
  },
  "sci-16": {
    explain:
      "Gregor Mendel nel XIX secolo scoprì le leggi di base dell'ereditarietà studiando i piselli. La prima legge (segregazione) dice che ogni individuo ha due copie di ogni gene (alleli) e durante la formazione dei gameti si separano: ogni gamete riceve solo una copia. La seconda legge (assortimento indipendente) dice che geni su cromosomi diversi si trasmettono in modo indipendente. I caratteri dominanti si esprimono anche con un solo allele, i recessivi solo con due copie.",
    deepen:
      "Il genotipo è la composizione genetica dell'individuo (es. Aa); il fenotipo è il carattere visibile (es. alto). Un individuo è omozigote (AA o aa) se ha due alleli uguali, eterozigote (Aa) se li ha diversi. Il quadrato di Punnett è uno strumento per calcolare le proporzioni fenotipiche e genotipiche degli incroci. Mendel osservò proporzioni fenotipiche tipiche: 3:1 (F2 di monoibrido), 9:3:3:1 (F2 di diibriido). La dominanza intermedia e la codominanza sono variazioni del principio mendeliano.",
    studyTips:
      "Esercitati a risolvere problemi di genetica usando il quadrato di Punnett: prima scrivi i gameti di ogni genitore, poi completa la griglia. Ricorda le proporzioni attese e impara a verificarle con il test del χ². Per non confonderti, distingui sempre genotipo (lettere) e fenotipo (carattere osservabile).",
  },
  "sci-17": {
    explain:
      "Non tutti i caratteri ereditari seguono le semplici leggi di Mendel. La genetica non mendeliana comprende: la dominanza incompleta (il fenotipo dell'eterozigote è intermedio), la codominanza (entrambi gli alleli si esprimono, come nel gruppo sanguigno AB), l'epistasi (un gene influenza l'espressione di un altro), la pleiotropia (un gene controlla più caratteri) e i geni poligenici (più geni determinano un carattere, come l'altezza).",
    deepen:
      "I geni ligati al sesso (cromosoma X) seguono un pattern di ereditarietà diverso: i maschi (XY) esprimono i caratteri recessivi legati a X anche con un solo allele (emizigosi), mentre le femmine (XX) devono essere omozigoti. L'eredità legata al cromosoma X spiega perché alcune malattie (daltonismo, emofilia) colpiscono più maschi che femmine. I geni collegati (linked) si trovano sullo stesso cromosoma e tendono a essere trasmessi insieme, a meno che non avvenga crossing-over. La compensazione del dosaggio (inattivazione del cromosoma X, corpuscolo di Barr) equalizza l'espressione genica nei mammiferi femmine.",
    studyTips:
      "Studia ogni forma di eredità non mendeliana con un esempio specifico e il suo pattern fenotipico caratteristico. Per i caratteri legati al sesso, disegna i possibili genotipi (X^A X^a, X^A Y, ecc.) e calcola la probabilità di ogni fenotipo nella progenie. Distingui chiaramente dominanza incompleta (fenotipo intermedio) da codominanza (entrambi i fenotipi espressi).",
  },
  "sci-18": {
    explain:
      "Charles Darwin nel 1859 pubblicò 'L'origine delle specie', in cui propose la teoria dell'evoluzione. L'idea fondamentale è che le specie cambiano nel tempo attraverso la selezione naturale: gli individui meglio adattati all'ambiente hanno più probabilità di sopravvivere e riprodursi, trasmettendo i loro caratteri alla prole. Nel corso di molte generazioni, questo processo porta alla comparsa di nuove specie.",
    deepen:
      "Darwin basò la sua teoria su quattro osservazioni: variabilità tra individui della stessa specie, ereditarietà di molti caratteri, produzione di più discendenti di quanti ne sopravvivano (lotta per l'esistenza), e sopravvivenza differenziale in base ai caratteri (sopravvivenza del più adatto). La moderna sintesi (neodarwinismo) integra la genetica mendeliana e molecolare con la teoria di Darwin: le mutazioni sono la fonte di nuova variabilità, la selezione naturale è il meccanismo direzionante. Prove dell'evoluzione: fossili, omologie anatomiche, biogeografia, anatomia comparata, biologia molecolare.",
    studyTips:
      "Studia la logica del ragionamento darwiniano come una catena causale: variabilità → selezione → cambiamento nel tempo. Impara le principali prove dell'evoluzione (fossili, omologie, sequenze del DNA) e associa a ciascuna un esempio concreto. Confronta Darwin con Lamarck: la differenza chiave è che per Lamarck l'uso/disuso crea variabilità; per Darwin la variabilità è preesistente.",
  },
  "sci-19": {
    explain:
      "La selezione naturale è il meccanismo che guida l'evoluzione: l'ambiente 'seleziona' gli individui con le caratteristiche più adatte, che sopravvivono e si riproducono di più. L'adattamento è il risultato di questo processo: i caratteri che aumentano la sopravvivenza e la riproduzione diventano più comuni nella popolazione nel corso delle generazioni. Esempi classici sono la mimetizzazione, la resistenza agli antibiotici nei batteri e il collo lungo della giraffa.",
    deepen:
      "I tipi di selezione naturale sono: stabilizzante (elimina i valori estremi, mantiene il fenotipo medio: peso alla nascita negli umani), direzionale (favorisce un estremo del fenotipo: resistenza agli antibiotici), e dirompente (favorisce entrambi gli estremi, sfavorisce il fenotipo medio: polimorfiasmo). La deriva genetica (genetic drift) è la variazione casuale delle frequenze alleliche nelle piccole popolazioni, indipendente dalla selezione. Il flusso genico (gene flow) introduce o rimuove alleli tra popolazioni. La speciazione avviene quando popolazioni si isolano e divergono abbastanza da non potersi più riprodurre (isolamento riproduttivo).",
    studyTips:
      "Studia i tre tipi di selezione naturale con grafici che mostrano la distribuzione dei fenotipi prima e dopo la selezione. Per la speciazione, distingui speciazione allopatrica (isolamento geografico) da simpatrica (isolamento riproduttivo senza barriere fisiche). Fai esempi concreti e moderni di selezione naturale (resistenza ai pesticidi, melanismo industriale).",
  },
  "sci-20": {
    explain:
      "La classificazione degli esseri viventi li organizza in gruppi basandosi sulle loro caratteristiche e sulle relazioni evolutive. Il sistema attuale usa una gerarchia di categorie sempre più inclusive: specie, genere, famiglia, ordine, classe, phylum (o divisione nelle piante), regno, dominio. Carl Linneo introdusse la nomenclatura binomiale: ogni specie ha un nome formato da due parole latine (genere + specie), come Homo sapiens per l'essere umano.",
    deepen:
      "Il moderno sistema di classificazione raggruppa gli organismi in tre domini: Bacteria (procarioti senza nucleo), Archaea (procarioti con caratteristiche particolari, spesso in ambienti estremi) e Eukarya (eucarioti, con nucleo). Il dominio Eukarya comprende quattro regni principali: Protista (eucarioti unicellulari e alghe), Fungi, Plantae e Animalia. La sistematica filogenetica (cladistica) classifica gli organismi in base alla loro storia evolutiva comune, usando caratteri derivati condivisi (sinapomorfie) per costruire cladogrammi. Il concetto di specie biologica (Mayr) definisce la specie come un gruppo di individui che si incrociano tra loro e sono isolati riproduttivamente dagli altri.",
    studyTips:
      "Memorizza la gerarchia tassonomica con un mnemonico (es. 'Deve Regnare Fiero Ogni Classico Genere Specifico' = Dominio, Regno, Phylum, Ordine, Classe, Genere, Specie). Impara a leggere un cladogramma: i nodi rappresentano antenati comuni, i rami rappresentano linee evolutive. Studia le caratteristiche distintive di ciascuno dei tre domini.",
  },
  "sci-21": {
    explain:
      "I batteri sono organismi procarioti unicellulari, privi di nucleo. Hanno forme diverse (cocchi sferici, bacilli a bastoncello, spirilli elicoidali). Sono presenti ovunque — nel suolo, nell'acqua, nel corpo umano — e svolgono ruoli essenziali (decomposizione, azotofissazione) ma alcuni causano malattie (infezioni batteriche). I virus non sono vere cellule: sono parassiti obbligati composti solo da acido nucleico (DNA o RNA) e un capside proteico.",
    deepen:
      "I batteri si riproducono per scissione binaria (fissione): la divisione è molto rapida (ogni 20 minuti in E. coli in condizioni ottimali). Il trasferimento genico orizzontale tra batteri (trasformazione, trasduzione, coniugazione) è alla base della rapida diffusione della resistenza agli antibiotici. I virus infettano le cellule iniettando il loro acido nucleico: nel ciclo litico la cellula viene distrutta liberando nuovi virioni; nel ciclo lisogeno il genoma virale si integra nel DNA ospite (profago) e viene replicato insieme ad esso. I batteriofagi infettano solo i batteri; i virus animali hanno capside e spesso un involucro lipidico.",
    studyTips:
      "Confronta batteri e virus in una tabella: struttura cellulare, presenza di DNA/RNA, tipo di riproduzione, come vengono trattate le infezioni (antibiotici per batteri, antivirali per virus — i vaccini prevengono). Studia il ciclo litico e lisogeno dei batteriofagi con uno schema. Per i batteri, impara le colorazioni di Gram: Gram+ (parete spessa) vs Gram- (parete sottile con membrana esterna).",
  },
  "sci-22": {
    explain:
      "I funghi sono organismi eucarioti che non svolgono fotosintesi: si nutrono per assorbimento, secernendo enzimi digestivi all'esterno e assorbendo le sostanze nutrienti. Possono essere unicellulari (lieviti) o pluricellulari con struttura a ife (muffe, funghi eduli). La parete cellulare è fatta di chitina. Svolgono un ruolo fondamentale come decompositori. I licheni sono associazioni simbiotiche tra funghi e alghe o cianobatteri.",
    deepen:
      "I funghi si classificano principalmente in: Ascomiceti (producono spore in sacchi chiamati aschi: lieviti, tartufi, Penicillium), Basidiomiceti (producono spore su basidi: funghi con cappello, porcini, amanite) e Zigomiceti (Rhizopus). La riproduzione può essere asessuata (per spore o gemmazione nei lieviti) e sessuata. Il micelio è la rete di ife che costituisce il corpo vegetativo del fungo. I funghi hanno enormi applicazioni biotecnologiche: il lievito (Saccharomyces cerevisiae) è usato nella fermentazione alcolica e nella panificazione; Penicillium notatum produsse la penicillina, il primo antibiotico.",
    studyTips:
      "Studia i funghi confrontandoli con piante e animali per evidenziare le loro caratteristiche uniche (parete di chitina, eterotrofi per assorbimento). Fai una tabella dei principali gruppi con esempi e importanza per l'uomo. Per i lieviti, studia il processo di fermentazione alcolica come esempio di respirazione anaerobica.",
  },
  "sci-23": {
    explain:
      "Le piante sono organismi eucarioti autotrofi che svolgono la fotosintesi. Hanno una struttura corporea organizzata in radice (assorbe acqua e sali), fusto (sostegno e trasporto) e foglie (fotosintesi e scambi gassosi). La riproduzione può essere asessuata (per talee, stoloni, rizomi) oppure sessuata, tramite fiori, impollinazione, frutti e semi. Si dividono in piante non vascolari (briofite: muschi) e vascolari (con xilema e floema: felci, gimnosperme, angiosperme).",
    deepen:
      "Le angiosperme (piante a fiore) sono le più diffuse e si dividono in monocotiledoni (1 cotiledone: graminacee, tulipani) e dicotiledoni (2 cotiledoni: quercia, pomodoro). Il fiore è l'organo riproduttivo: calice (sepali) + corolla (petali) + androceo (stami, parte maschile) + gineceo (carpelli, pistillo, parte femminile). L'impollinazione può avvenire tramite insetti (entomofila), vento (anemofila), acqua o animali. Il ciclo vitale delle angiosperme prevede doppia fecondazione: uno spermatide feconda l'ovulo (zigote → embrione), l'altro feconda la cellula centrale (endosperma nutritivo). La dispersione dei semi garantisce la colonizzazione di nuovi ambienti.",
    studyTips:
      "Studia l'evoluzione delle piante dal semplice al complesso: briofite (no vasi) → pteridofite (vasi, no semi) → gimnosperme (semi nudi) → angiosperme (semi protetti dal frutto). Per il fiore, disegna e etichetta le parti. Impara i meccanismi di trasporto della linfa (xilema: forza capillare + traspirazione; floema: pressione di flusso).",
  },
  "sci-24": {
    explain:
      "Gli animali invertebrati sono animali privi di colonna vertebrale e costituiscono circa il 97% delle specie animali. I principali phyla sono: Poriferi (spugne), Cnidari (meduse, coralli), Platelminti (vermi piatti: tenia), Nematodi (vermi cilindrici), Anellidi (vermi segmentati: lombrico), Molluschi (lumache, polpi, bivalvi), Artropodi (insetti, ragni, crostacei) ed Echinodermi (ricci di mare, stelle marine).",
    deepen:
      "Gli artropodi sono il phylum più ricco di specie: hanno esoscheletro di chitina, corpo segmentato e appendici articolate. Le classi principali sono Insecta (6 zampe, 3 tagmata: testa, torace, addome), Arachnida (8 zampe: ragni, acari, scorpioni), Crustacea (gamberi, granchi). I molluschi hanno un piano corporeo con piede muscolare, massa viscerale e mantello (che può secernere la conchiglia). I cefalopodi (polpi, calamari) sono i molluschi più evoluti con sistema nervoso sviluppato. Gli echinodermi hanno simmetria pentaradiale da adulti ma bilaterale da larve, e un sistema acquifero per la locomozione.",
    studyTips:
      "Studia gli invertebrati ordinandoli per complessità crescente: da poriferi (no vera simmetria, no tessuti) agli artropodi e molluschi (simmetria bilaterale, organi complessi). Per gli artropodi, impara a distinguere le classi dal numero di zampe e appendici. Crea una tabella dei phyla con: tipo di simmetria, celoma, sistemi principali, esempio.",
  },
  "sci-25": {
    explain:
      "Gli animali vertebrati hanno la colonna vertebrale e fanno parte del phylum Chordata. I cinque gruppi principali sono: Pesci (acquatici, branchie), Anfibi (doppia vita: acquatica da larve, terrestre da adulti; es. rana), Rettili (completamente terrestri, squame; es. serpente, lucertola), Uccelli (penne, volo, sangue caldo) e Mammiferi (peli, ghiandole mammarie, sangue caldo; es. cane, balena, uomo).",
    deepen:
      "I vertebrati condividono caratteristiche derivate (sinapomorfie) tra cui: cranio che protegge l'encefalo, colonna vertebrale con vertebre, sistema nervoso centralizzato, cuore con camere. La transizione dall'acqua alla terraferma richiese adattamenti: polmoni per respirare aria, arti per il movimento su terra, uova con amnio (amniosomi: rettili, uccelli, mammiferi). I mammiferi si distinguono in Monotremi (ovipari: ornitorinco), Marsupiali (marsupio: canguro, koala) e Placentati (placenta: la maggior parte dei mammiferi). Il cuore a 4 camere (2 atri + 2 ventricoli) dei rettili (parzialmente), uccelli e mammiferi garantisce la separazione completa del circolo polmonare e sistemico.",
    studyTips:
      "Studia i vertebrati come una progressione evolutiva con adattamenti alla vita terrestre. Confronta le caratteristiche delle cinque classi in una tabella (respirazione, temperatura corporea, riproduzione, tegumento). Per i mammiferi, impara i tre sottogruppi (monotremi, marsupiali, placentati) con esempi e caratteristiche riproduttive.",
  },
  "sci-26": {
    explain:
      "Un ecosistema è l'insieme di tutti gli organismi viventi di un'area (comunità biotica) e il loro ambiente fisico (fattori abiotici: luce, temperatura, acqua, suolo). Le catene alimentari mostrano chi mangia chi: produttori (piante) → consumatori primari (erbivori) → consumatori secondari (carnivori) → decompositori (funghi, batteri). In realtà le catene si intrecciano formando reti alimentari più complesse.",
    deepen:
      "I livelli trofici descrivono la posizione nella catena alimentare: primo livello (produttori autotrofi), secondo (erbivori), terzo (carnivori di primo ordine), ecc. A ogni passaggio di livello trofico si perde circa il 90% dell'energia (regola del 10%): ecco perché le piramidi ecologiche (di energia, di biomassa, di numero) si restringono verso l'alto. I produttori primari fissano l'energia solare tramite fotosintesi (produttività primaria lorda/netta). I decompositori chiudono il ciclo riciclando i nutrienti. Le relazioni tra specie includono: predazione, parassitismo, competizione, mutualismo e commensalismo.",
    studyTips:
      "Disegna una catena alimentare e una rete alimentare di un ecosistema a tua scelta, indicando i livelli trofici. Studia la piramide dell'energia e la regola del 10%: calcola quante piante servono per sostenere un leone. Per le relazioni ecologiche, fai esempi concreti per ogni tipo (predazione: lupo/cervo; mutualismo: ape/fiore; parassitismo: tenia/uomo).",
  },
  "sci-27": {
    explain:
      "I biomi terrestri sono le grandi zone della Terra caratterizzate da un clima e una vegetazione tipici. I principali biomi sono: foresta pluviale tropicale (caldo e umido tutto l'anno, massima biodiversità), savana (stagione secca e piovosa alternate, graminacee e alberi sparsi), deserto (scarsissime piogge, temperature estreme), foresta temperata decidua (4 stagioni, foglie caduche), taiga o foresta boreale (conifere, inverni rigidi), tundra (priva di alberi, permafrost) e prateria.",
    deepen:
      "La distribuzione dei biomi è determinata principalmente da temperatura e precipitazioni (diagramma di Whittaker). Le foreste pluviali tropicali (Amazzonia, Congo, Borneo) coprono meno del 6% della superficie terrestre ma ospitano oltre il 50% delle specie. La taiga è il bioma terrestre più esteso. La tundra artica è caratterizzata dal permafrost (suolo permanentemente gelato) che impedisce la crescita degli alberi. I biomi di montagna (zonazione altitudinale) riproducono verticalmente la stessa sequenza latitudinale: ai tropici → tundra alpina all'aumentare della quota.",
    studyTips:
      "Studia i biomi posizionandoli su una mappa del mondo e associando a ciascuno: clima caratteristico, vegetazione dominante, animali tipici, bioma. Impara il diagramma di Whittaker (precipitazione vs temperatura) per ricordare dove si colloca ogni bioma. Studia almeno due adattamenti degli organismi per ogni bioma estremo (deserto e tundra).",
  },
  "sci-28": {
    explain:
      "I biomi acquatici comprendono gli ecosistemi di acqua dolce (fiumi, laghi, stagni, paludi) e gli ecosistemi marini (oceani, mari, estuari, scogliere coralline, mangrovie). Coprono circa il 71% della superficie terrestre (oceani) e sono fondamentali per i cicli biogeochimici e per la vita sulla Terra. La luce solare penetra solo negli strati superficiali dell'acqua (zona fotica), limitando la fotosintesi.",
    deepen:
      "Negli oceani si distinguono zone in base alla profondità e alla luce: zona fotica (0–200 m, fotosintesi possibile), zona mesopelagica (200–1000 m, poca luce), zona batipelagica (1000–4000 m, buio), zona abissale (>4000 m, pressioni enormi). Il fitoplancton (alghe microscopiche) è il principale produttore primario marino, responsabile di circa il 50% della fotosintesi globale. Gli ecosistemi costieri (barriere coralline, mangrovie, praterie di posidonia) hanno la più alta produttività per unità di area. La stratificazione termica negli oceani (termoclino) limita la circolazione dei nutrienti tra acque superficiali e profonde.",
    studyTips:
      "Studia i biomi acquatici distinguendo acqua dolce (laghi, fiumi) da acqua salata (oceani, estuari) e descrivendo la zonazione verticale di ciascuno. Per gli oceani, impara le zone in base alla luce e alla profondità. Collega la produttività degli ecosistemi acquatici alla disponibilità di luce e nutrienti.",
  },
  "sci-29": {
    explain:
      "I cicli biogeochimici descrivono come gli elementi chimici (carbonio, azoto, acqua, fosforo) circolano tra gli organismi viventi e l'ambiente fisico (atmosfera, idrosfera, litosfera). Ogni elemento segue un percorso ciclico: viene incorporato negli organismi tramite la fotosintesi o l'alimentazione, viene rilasciato nell'ambiente tramite respirazione, decomposizione ed escrezione, e poi può essere di nuovo assorbito dai produttori.",
    deepen:
      "Il ciclo del carbonio: la CO₂ atmosferica viene fissata dalla fotosintesi → passa alle catene alimentari → viene rilasciata dalla respirazione, decomposizione e combustione di combustibili fossili. L'aumento di CO₂ dovuto alle attività umane è la principale causa del cambiamento climatico. Il ciclo dell'azoto è più complesso: N₂ atmosferico → azotofissazione (batteri liberi o simbionti come Rhizobium) → nitrificazione → assorbimento dalle piante → decomposizione → denitrificazione (N₂ di nuovo). Il ciclo del fosforo non ha fase gassosa e dipende dall'erosione delle rocce. Il ciclo dell'acqua include evaporazione, condensazione, precipitazione, infiltrazione e ruscellamento.",
    studyTips:
      "Studia ogni ciclo biogeochimico con uno schema a frecce che indica i serbatoi (dove l'elemento si trova) e i flussi (come si muove). Per il ciclo del carbonio, enfatizza l'impatto antropico (combustibili fossili, deforestazione). Per il ciclo dell'azoto, impara i nomi delle fasi (azotofissazione, nitrificazione, denitrificazione) e i batteri coinvolti.",
  },
  "sci-30": {
    explain:
      "La biodiversità indica la varietà della vita sulla Terra, a tre livelli: diversità genetica (variabilità all'interno delle specie), diversità di specie (numero di specie diverse) e diversità degli ecosistemi. È fondamentale per il funzionamento degli ecosistemi e fornisce risorse essenziali per l'uomo. La biodiversità è minacciata dall'attività umana: distruzione degli habitat, inquinamento, specie invasive, sfruttamento eccessivo e cambiamento climatico.",
    deepen:
      "Si stima che esistano circa 8,7 milioni di specie eucarioti sulla Terra, ma ne sono state descritte solo circa 1,5 milioni. Il tasso attuale di estinzione è stimato tra 100 e 1000 volte superiore al tasso naturale di fondo — alcuni scienziati parlano di 'sesta estinzione di massa'. I punti caldi di biodiversità (hotspot) sono aree con elevata concentrazione di specie endemiche e alta minaccia: includono il Mediterraneo, i Caraibi, il Madagascar, la Foresta atlantica brasiliana. Le strategie di conservazione comprendono: aree protette (parchi nazionali, riserve), conservazione ex situ (zoo, banche del seme), legislazione (CITES, Convenzione sulla Diversità Biologica).",
    studyTips:
      "Studia i tre livelli di biodiversità con esempi concreti per ciascuno. Impara le principali minacce alla biodiversità (HIPPO: Habitat loss, Invasive species, Pollution, Population growth, Overharvesting) in ordine di importanza. Per la conservazione, distingui approcci in situ (proteggere l'habitat) da ex situ (proteggere fuori dall'habitat).",
  },
  "sci-31": {
    explain:
      "Il corpo umano è organizzato in modo gerarchico: cellule → tessuti → organi → apparati e sistemi → organismo. I principali apparati del corpo umano sono: locomotore (ossa e muscoli), circolatorio (cuore, vasi, sangue), respiratorio (polmoni), digerente (stomaco, intestino), escretore (reni), nervoso (cervello, nervi), endocrino (ghiandole), immunitario (difesa) e riproduttivo. Ogni sistema lavora in coordinazione con gli altri per mantenere l'omeostasi (equilibrio interno).",
    deepen:
      "L'omeostasi è il mantenimento di condizioni interne costanti (temperatura a 37°C, pH del sangue a 7,4, glicemia a ~80–120 mg/dL) tramite meccanismi di feedback negativo: un sensore rileva la variazione, un centro di controllo la analizza e un effettore attua la risposta correttiva. Il feedback positivo amplifica invece la risposta (es. coagulazione del sangue, contrazioni del parto). L'integrazione tra sistemi nervoso ed endocrino coordina le risposte dell'organismo. La medicina moderna studia il corpo umano con approccio sistemico: le malattie di un apparato influenzano spesso gli altri.",
    studyTips:
      "Studia il corpo umano apparato per apparato, ma ricorda sempre le connessioni tra sistemi. Per l'omeostasi, impara il meccanismo di feedback negativo con l'esempio della termoregolazione (termostato) e della glicemia (insulina/glucagone). Crea un diagramma che mostri le interazioni tra sistemi nervoso, endocrino e circolatorio.",
  },
  "sci-32": {
    explain:
      "Il sistema scheletrico è formato da 206 ossa nell'adulto e svolge le funzioni di sostegno, protezione degli organi vitali, produzione di cellule del sangue (nel midollo rosso) e riserva di calcio. Le ossa si uniscono tramite articolazioni (fisse, semimobili, mobili sinoviali). Il sistema muscolare è formato da circa 640 muscoli che si contraggono per produrre il movimento, il calore corporeo e il tono muscolare.",
    deepen:
      "L'osso è un tessuto connettivo mineralizzato: la matrice è composta da collagene (resistenza alla trazione) e idrossiapatite di calcio (durezza). Gli osteoblasti formano il tessuto osseo, gli osteoclasti lo riassorbono: questo rimodellamento continuo permette la riparazione e l'adattamento funzionale. Il muscolo scheletrico è formato da fasci di fibre muscolari (cellule multinucleate); la contrazione avviene per scivolamento dei filamenti di actina e miosina (teoria dei filamenti scorrevoli). Il sarcomero è l'unità funzionale del muscolo striato: la contrazione richiede ATP e ioni Ca²⁺ rilasciati dal reticolo sarcoplasmatico.",
    studyTips:
      "Studia le ossa principali dello scheletro associandole alla funzione e al tipo di articolazione. Per la contrazione muscolare, impara la sequenza: impulso nervoso → rilascio acetilcolina → potenziale d'azione → rilascio Ca²⁺ → attivazione actina-miosina → scivolamento dei filamenti. Distingui le tre varietà di muscolo (scheletrico, liscio, cardiaco) per struttura e funzione.",
  },
  "sci-33": {
    explain:
      "Il sistema nervoso è il centro di controllo del corpo. Si divide in sistema nervoso centrale (SNC: cervello e midollo spinale) e sistema nervoso periferico (SNP: nervi cranici e spinali). Il cervello elabora le informazioni sensoriali e coordina le risposte. Il midollo spinale trasmette i segnali tra cervello e corpo e gestisce i riflessi spinali. L'unità base è il neurone, che trasmette segnali elettrici (potenziali d'azione) lungo l'assone.",
    deepen:
      "Il cervello si divide in: telencefalo (corteccia cerebrale, sede delle funzioni superiori: pensiero, linguaggio, memoria, movimento volontario), diencefalo (talamo: stazione di smistamento sensoriale; ipotalamo: regola omeostasi, appetito, temperatura, collegamento con sistema endocrino), cervelletto (coordinazione e equilibrio), tronco encefalico (funzioni vitali: respiro, battito cardiaco, veglia). Il SNP si divide in somatico (movimenti volontari e sensibilità) e autonomo (involontario: simpatico = risposta allo stress 'lotta o fuggi', parasimpatico = riposo e digestione). La trasmissione sinaptica usa neurotrasmettitori (acetilcolina, dopamina, serotonina, GABA) che agiscono su recettori postsinaptici.",
    studyTips:
      "Studia le aree cerebrali con una mappa visiva del cervello: corteccia motoria (frontale), somatosensoriale (parietale), visiva (occipitale), uditiva (temporale). Per il SNP autonomo, confronta simpatico e parasimpatico in una tabella (effetti sul cuore, polmone, pupilla, digestione). Impara la trasmissione del potenziale d'azione: depolarizzazione → ripolarizzazione → periodo refrattario.",
  },
  "sci-34": {
    explain:
      "Il sistema endocrino è formato da ghiandole che producono ormoni, messaggeri chimici trasportati dal sangue agli organi bersaglio. I principali organi endocrini sono: ipofisi (ghiandola master che controlla le altre), ipotalamo, tiroide (metabolismo), pancreas (insulina e glucagone per la glicemia), surreni (adrenalina, cortisolo), gonadi (estrogeni, testosterone). Gli ormoni regolano crescita, metabolismo, riproduzione e risposta allo stress.",
    deepen:
      "Gli ormoni si classificano in idrosolubili (amminici e peptidici: si legano a recettori di membrana, usano secondi messaggeri come l'AMP ciclico) e liposolubili (steroidi e tiroidei: attraversano la membrana e si legano a recettori intracellulari/nucleari, modulando la trascrizione genica). L'asse ipotalamo-ipofisi-ghiandola bersaglio è regolato da feedback negativo: l'alto livello dell'ormone bersaglio inibisce il rilascio degli ormoni ipotalamici e ipofisari. Il pancreas endocrino è nelle isole di Langerhans: le cellule β producono insulina (abbassa la glicemia), le cellule α producono glucagone (alza la glicemia).",
    studyTips:
      "Studia il sistema endocrino ghiandola per ghiandola: per ciascuna impara la posizione, l'ormone prodotto, l'organo bersaglio e l'effetto. Per il controllo della glicemia, disegna uno schema di feedback negativo con insulina e glucagone. Distingui ormoni idrosolubili (recettore di membrana, effetto rapido) da liposolubili (recettore intracellulare, effetto lento ma duraturo).",
  },
  "sci-35": {
    explain:
      "Il sistema cardiovascolare è formato dal cuore, dai vasi sanguigni (arterie, vene, capillari) e dal sangue. Il cuore è un muscolo che pompa il sangue in tutto il corpo. Le arterie portano il sangue dal cuore agli organi, le vene lo riportano al cuore, i capillari permettono gli scambi di sostanze tra sangue e tessuti. Il sangue trasporta ossigeno, nutrienti, ormoni e rifiuti metabolici.",
    deepen:
      "Il cuore umano ha 4 camere: atrio destro e ventricolo destro (piccolo circolo, polmonare: cuore → polmoni → cuore per ossigenare il sangue) e atrio sinistro e ventricolo sinistro (grande circolo, sistemico: cuore → corpo → cuore per distribuire O₂). Le valvole (tricuspide, mitrale, polmonare, aortica) garantiscono il flusso unidirezionale. Il sistema di conduzione del cuore (nodo SA → nodo AV → fascio di His → fibre di Purkinje) genera e propaga il ritmo cardiaco autonomamente (automatismo). La pressione arteriosa sistolica (~120 mmHg) è la pressione durante la sistole (contrazione), quella diastolica (~80 mmHg) durante la diastole (rilassamento). Il sangue è composto da plasma (55%), eritrociti (44%), leucociti e piastrine (1%).",
    studyTips:
      "Disegna il doppio circolo cardiopolmonare indicando il percorso del sangue ossigenato (frecce rosse) e deossigenato (frecce blu). Impara il sistema di conduzione del cuore e associalo all'ECG: onda P (attivazione atri), complesso QRS (ventricoli), onda T (ripolarizzazione ventricoli). Studia i fattori di rischio cardiovascolare (ipertensione, fumo, colesterolo elevato) collegandoli alla fisiopatologia.",
  },
  "sci-36": {
    explain:
      "Il sangue è un tessuto liquido composto da plasma (parte liquida) e cellule: globuli rossi (portano ossigeno grazie all'emoglobina), globuli bianchi (difesa immunitaria) e piastrine (coagulazione). Il sistema linfatico è una rete di vasi che raccoglie il liquido in eccesso dai tessuti (linfa) e lo restituisce al sangue; contiene anche i linfonodi, filtri dove i globuli bianchi distruggono agenti patogeni.",
    deepen:
      "I globuli rossi (eritrociti) sono privi di nucleo e mitocondri per massimizzare lo spazio per l'emoglobina; vivono circa 120 giorni e vengono distrutti nella milza. I leucociti si dividono in granulociti (neutrofili, eosinofili, basofili) e agranulociti (linfociti T e B, monociti). Le piastrine sono frammenti di megacariociti e avviano la coagulazione: aderiscono al danno vascolare, rilasciano fattori che attivano la cascata coagulativa culminante nella fibrina. Il sistema linfatico trasporta anche i chili (grassi assorbiti dall'intestino) e gioca un ruolo centrale nella risposta immunitaria grazie ai linfonodi e agli organi linfoidi (milza, timo, tonsille).",
    studyTips:
      "Crea una tabella con i tre tipi di cellule del sangue: nome, origine, funzione, durata di vita. Per il sistema linfatico, disegna lo schema della circolazione linfatica parallela a quella sanguigna. Collega sangue e sistema immunitario: i leucociti circolano nel sangue ma agiscono nei tessuti e nei linfonodi.",
  },
  "sci-37": {
    explain:
      "Il sistema respiratorio porta l'ossigeno dell'aria alle cellule e rimuove l'anidride carbonica prodotta dal metabolismo. L'aria entra dal naso (o bocca), passa per la faringe, la laringe, la trachea, i bronchi e i bronchioli, fino agli alveoli polmonari, dove avvengono gli scambi gassosi con il sangue. L'inspirazione è attiva (il diaframma si contrae), l'espirazione è passiva a riposo.",
    deepen:
      "Gli alveoli polmonari sono circa 300–500 milioni, con una superficie totale di circa 70 m²: questa enorme area facilita la diffusione dei gas. Lo scambio avviene per diffusione semplice: O₂ passa dall'alveolo al capillare (alta pressione → bassa), CO₂ fa il percorso opposto. L'ossigeno viene trasportato nel sangue legato all'emoglobina (97%) o disciolto nel plasma (3%). La CO₂ è trasportata principalmente come ione bicarbonato (HCO₃⁻, 70%), in parte legata all'emoglobina (carbaminoemoglobina, 23%) e disciolta (7%). Il centro respiratorio nel bulbo encefalico regola la frequenza respiratoria in base alla PaCO₂ e al pH del sangue.",
    studyTips:
      "Disegna l'apparato respiratorio etichettando ogni struttura dalla cavità nasale agli alveoli. Per gli scambi gassosi, usa frecce per indicare il movimento di O₂ e CO₂ tra alveoli e capillari. Distingui ventilazione (movimento dell'aria), respirazione esterna (scambi alveoli-sangue) e respirazione interna (scambi sangue-cellule).",
  },
  "sci-38": {
    explain:
      "Il sistema digerente trasforma il cibo in sostanze semplici che le cellule possono assorbire. Il percorso è: bocca (masticazione e saliva) → faringe → esofago → stomaco (digestione acida) → intestino tenue (digestione enzimatica e assorbimento) → intestino crasso (assorbimento acqua, formazione feci) → retto e ano. Il fegato e il pancreas producono sostanze digestive fondamentali.",
    deepen:
      "La digestione è meccanica (masticazione, peristalsi) e chimica (enzimi). La saliva contiene amilasi salivare (amido → maltosio). Lo stomaco produce HCl (pH 1-2) e pepsina (proteine → polipeptidi). Il pancreas secerne nel duodeno: amilasi pancreatica, lipasi, proteasi (tripsinogeno, chimotripsinogeno). La bile del fegato emulsifica i grassi. L'intestino tenue ha villi e microvilli (orletto a spazzola) che aumentano enormemente la superficie di assorbimento (~200 m²). Il glucosio e gli amminoacidi vengono assorbiti per trasporto attivo, i lipidi formano chilomicroni e entrano nel sistema linfatico. L'intestino crasso (colon) riassorbe acqua e ospita il microbiota (migliaia di miliardi di batteri simbionti).",
    studyTips:
      "Studia la digestione come catena di eventi: organo → substrato digerito → enzima/succo → prodotto. Per ogni tratto del tubo digerente, specifica pH, enzimi presenti e cosa viene assorbito. Disegna la struttura del villo intestinale con capillari sanguigni e vaso chilifero linfatico.",
  },
  "sci-39": {
    explain:
      "Il sistema escretore rimuove le sostanze di rifiuto prodotte dal metabolismo. I reni sono gli organi principali: filtrano il sangue, riassorbono le sostanze utili e producono urina (acqua + urea + sali). L'urina scende attraverso gli ureteri alla vescica, dove viene immagazzinata, e viene espulsa tramite l'uretra. Anche la pelle (sudore), i polmoni (CO₂) e il fegato (bile) partecipano all'escrezione.",
    deepen:
      "L'unità funzionale del rene è il nefrone (~1 milione per rene): comprende il glomerulo (filtrazione, ~180 L/giorno di filtrato), il tubulo contorto prossimale (riassorbimento di glucosio, amminoacidi, Na⁺, acqua), l'ansa di Henle (concentrazione dell'urina, gradiente osmotico nella midollare), il tubulo contorto distale e il dotto collettore (regolazione fine di acqua e Na⁺ sotto controllo dell'ADH e dell'aldosterone). Il 99% del filtrato viene riassorbito: solo 1-2 L diventano urina. Il sistema renina-angiotensina-aldosterone regola la pressione arteriosa tramite il volume di Na⁺ e acqua riassorbiti.",
    studyTips:
      "Disegna un nefrone etichettando ogni segmento e indicando cosa viene filtrato/riassorbito/secreto in ciascuno. Per la funzione renale, ricorda i tre processi fondamentali: filtrazione glomerulare, riassorbimento tubulare, secrezione tubulare. Collega il rene alla regolazione dell'omeostasi: pressione arteriosa, pH del sangue e osmolarità.",
  },
  "sci-40": {
    explain:
      "Il sistema immunitario difende il corpo dagli agenti patogeni (batteri, virus, parassiti) e dalle cellule anomale (tumori). Si divide in immunità innata (risposta rapida, non specifica: barriere fisiche, fagociti, infiammazione) e immunità adattativa (specifica, a memoria: linfociti B che producono anticorpi e linfociti T che attaccano direttamente). Il vaccino funziona stimolando la memoria immunitaria senza causare la malattia.",
    deepen:
      "Le barriere fisiche dell'immunità innata includono la pelle, le mucose, il muco, le ciglia, il pH acido dello stomaco. Le cellule dell'innata sono: fagociti (neutrofili e macrofagi che inglobano i patogeni), cellule natural killer (distruggono cellule infette o tumorali), dendritiche (presentano gli antigeni ai linfociti). L'immunità adattativa si basa sul riconoscimento specifico dell'antigene da parte dei recettori dei linfociti (TCR per i T, BCR/anticorpi per i B). I linfociti T si dividono in T helper (CD4⁺, coordinano la risposta) e T citotossici (CD8⁺, uccidono le cellule infette). I linfociti B producono anticorpi (immunoglobuline: IgG, IgM, IgA, IgE, IgD). La memoria immunologica spiega perché la seconda infezione di uno stesso patogeno produce una risposta più rapida e intensa.",
    studyTips:
      "Studia il sistema immunitario distinguendo innato (rapido, generico) da adattativo (lento, specifico, con memoria). Disegna lo schema della risposta immunitaria primaria vs secondaria: la curva di anticorpi spiega come funzionano i vaccini e il booster. Per i linfociti, ricorda: B = anticorpi; T helper = coordinano; T citotossici = uccidono.",
  },
  "sci-41": {
    explain:
      "L'atomo è la più piccola unità di un elemento chimico che conserva le proprietà di quell'elemento. È formato da un nucleo centrale (protoni con carica positiva e neutroni senza carica) e da elettroni (carica negativa) che si muovono intorno al nucleo. Il numero di protoni (numero atomico Z) identifica l'elemento: l'idrogeno ha Z=1, il carbonio Z=6, l'ossigeno Z=8.",
    deepen:
      "Il modello atomico si è evoluto storicamente: da Dalton (sfere indivisibili) a Thomson (pudding di prugne), Rutherford (nucleo denso + elettroni orbitanti), Bohr (orbite circolari quantizzate), fino al modello quantomeccanico moderno (orbitali come nuvole di probabilità). Gli isotopi sono atomi dello stesso elemento con diverso numero di neutroni (stesso Z, diverso numero di massa A = Z+N): il carbonio-12 e il carbonio-14 sono isotopi. Il numero di massa A è la somma di protoni e neutroni. Gli elettroni si distribuiscono in livelli energetici (K, L, M, N) e sottolivelli (s, p, d, f): la configurazione elettronica determina le proprietà chimiche dell'elemento.",
    studyTips:
      "Impara a determinare numero atomico, numero di massa e numero di neutroni dalla notazione simbolo: es. ₆¹²C. Studia la configurazione elettronica seguendo il principio di Aufbau, il principio di Pauli e la regola di Hund. Per gli isotopi, collega la radioattività al carbonio-14 e alla datazione radiometrica.",
  },
  "sci-42": {
    explain:
      "La tavola periodica organizza tutti gli elementi chimici noti (118 ad oggi) in ordine di numero atomico crescente. Gli elementi sono disposti in righe (periodi, 7) e colonne (gruppi, 18). Gli elementi dello stesso gruppo hanno lo stesso numero di elettroni nel guscio esterno (elettroni di valenza) e quindi proprietà chimiche simili. Metalli, non metalli e metalloidi sono distribuiti nella tavola seguendo una diagonale.",
    deepen:
      "Le proprietà periodiche variano in modo regolare: il raggio atomico diminuisce da sinistra a destra (maggiore attrazione nucleare sugli elettroni) e aumenta dall'alto in basso (più gusci). L'energia di ionizzazione (energia per rimuovere un elettrone) aumenta da sinistra a destra e diminuisce dall'alto in basso. L'elettronegatività (tendenza ad attrarre elettroni di legame) segue lo stesso andamento dell'energia di ionizzazione (massimo in alto a destra, con il fluoro come elemento più elettronegativo). I gruppi principali della tavola: Gruppo 1 (metalli alcalini), Gruppo 2 (alcalino-terrosi), Gruppo 17 (alogeni), Gruppo 18 (gas nobili con guscio esterno completo, quasi inerti). I metalli di transizione (blocco d) hanno proprietà intermedie e formano ioni colorati.",
    studyTips:
      "Memorizza i principali gruppi della tavola periodica con le loro caratteristiche: alcalini (molto reattivi, +1), alogeni (molto reattivi, -1), gas nobili (inerti). Impara le tendenze periodiche (raggio, energia di ionizzazione, elettronegatività) come pattern visivi sulla tavola. Esercitati a scrivere le configurazioni elettroniche degli elementi dei primi tre periodi.",
  },
  "sci-43": {
    explain:
      "I legami chimici tengono insieme gli atomi per formare le molecole. I principali tipi sono: il legame ionico (trasferimento di elettroni tra metallo e non metallo, forma cristalli: NaCl), il legame covalente (condivisione di elettroni tra non metalli: H₂O, CO₂) e il legame metallico (elettroni delocalizzati tra atomi metallici, spiega la conduttività). La regola dell'ottetto spiega perché gli atomi tendono ad avere 8 elettroni nel guscio esterno.",
    deepen:
      "Il legame covalente può essere apolare (elettroni condivisi ugualmente: H₂, O₂), polare (condivisione asimmetrica per differenza di elettronegatività: HCl, H₂O) o dativo/coordinato (entrambi gli elettroni forniti dallo stesso atomo: ione ammonio NH₄⁺). L'ibridazione degli orbitali (sp, sp², sp³) spiega la geometria molecolare: il carbonio sp³ forma 4 legami con geometria tetraedrica (come nel metano). La teoria VSEPR prevede la geometria molecolare minimizzando le repulsioni tra le coppie elettroniche (leganti e non leganti). I legami intermolecolari (van der Waals, legami idrogeno) determinano le proprietà fisiche delle sostanze (punto di ebollizione, solubilità).",
    studyTips:
      "Studia i tre tipi di legame chimico con esempi concreti e proprietà delle sostanze che li presentano. Per il legame covalente, impara a disegnare le strutture di Lewis. Per la geometria molecolare, usa la teoria VSEPR: conta le coppie elettroniche (leganti + solitarie) e prevedi la geometria. Collega il legame idrogeno alle proprietà anomale dell'acqua (alto punto di ebollizione, densità del ghiaccio minore dell'acqua).",
  },
  "sci-44": {
    explain:
      "Una reazione chimica trasforma i reagenti in prodotti attraverso la rottura e la formazione di legami chimici. Si rappresenta con un'equazione chimica: i reagenti sono a sinistra della freccia, i prodotti a destra. Un'equazione è bilanciata quando il numero di atomi di ogni elemento è lo stesso nei due lati (legge di conservazione della massa). Esempio: 2H₂ + O₂ → 2H₂O.",
    deepen:
      "Per bilanciare un'equazione si usano i coefficienti (non i pedici, che identificano le molecole). I principali tipi di reazione sono: sintesi (A + B → AB), decomposizione (AB → A + B), sostituzione semplice (A + BC → AC + B), doppio scambio (AB + CD → AD + CB), combustione (sostanza + O₂ → CO₂ + H₂O). La velocità di reazione dipende da temperatura, concentrazione dei reagenti, superficie di contatto, presenza di catalizzatori. L'energia di attivazione è la barriera energetica da superare perché la reazione avvenga. La termochimica studia il calore scambiato: le reazioni esotermiche liberano calore (ΔH < 0), le endotermiche lo assorbono (ΔH > 0). La legge di Hess permette di calcolare l'entalpia di reazione combinando entalpie di formazione note.",
    studyTips:
      "Esercitati a bilanciare equazioni chimiche sistematicamente: parti dall'elemento che compare in meno composti, lascia idrogeno e ossigeno per ultimi. Per i tipi di reazione, identifica il pattern (quante sostanze entrano, quante escono, cosa cambia). Studia la velocità di reazione con esempi pratici: perché il cibo si conserva meglio in frigo? (riduzione della temperatura → riduzione della velocità).",
  },
  "sci-45": {
    explain:
      "Una soluzione è un miscuglio omogeneo in cui una sostanza (soluto) è dispersa in un'altra (solvente). L'acqua è il solvente universale per le sue proprietà polari. La concentrazione indica quanto soluto è presente in una data quantità di soluzione; si esprime in molarità (mol/L), percentuale in massa, o parti per milione (ppm). Soluzioni concentrate hanno molto soluto, diluite poco.",
    deepen:
      "Le principali unità di concentrazione: molarità M = mol soluto / L soluzione; molalità m = mol soluto / kg solvente; frazione molare X = mol componente / mol totali; percentuale in massa (% p/p) e percentuale in volume (% v/v). La solubilità dipende dalla temperatura (di solito aumenta per i solidi, diminuisce per i gas) e dalla 'regola simile scioglie simile' (polarità). Le proprietà colligative dipendono solo dal numero di particelle di soluto (non dalla loro natura): abbassamento crioscopico (il punto di congelamento scende), innalzamento ebullioscopico (il punto di ebollizione sale), osmosi (passaggio del solvente attraverso una membrana semipermeabile). Il coefficiente di Van 't Hoff (i) corregge le proprietà colligative per gli elettroliti che si dissociano.",
    studyTips:
      "Esercitati a fare calcoli di concentrazione: partendo da grammi di soluto e volume di soluzione, calcola la molarità (usa PM per convertire grammi in moli). Per le proprietà colligative, impara le formule di abbassamento crioscopico (ΔTf = Kf × m × i) e innalzamento ebullioscopico (ΔTb = Kb × m × i). Studia esempi pratici: sale sulla neve (abbassamento crioscopico), pressione osmotica nelle cellule.",
  },
  "sci-46": {
    explain:
      "Il pH misura l'acidità o la basicità di una soluzione su una scala da 0 a 14. pH = 7 è neutro (acqua pura), pH < 7 è acido (più basso = più acido), pH > 7 è basico o alcalino. Gli acidi donano ioni H⁺ (o H₃O⁺) in soluzione (HCl, H₂SO₄, aceto), le basi donano ioni OH⁻ (NaOH) o accettano H⁺ (NH₃). La scala del pH è logaritmica: una differenza di 1 unità corrisponde a un fattore 10 nella concentrazione degli ioni H⁺.",
    deepen:
      "Il pH è definito come: pH = -log[H₃O⁺]. Nell'acqua pura a 25°C: [H₃O⁺] = [OH⁻] = 10⁻⁷ mol/L, quindi pH = 7. La definizione di Brønsted-Lowry: gli acidi sono donatori di protoni (H⁺), le basi sono accettori di protoni. La definizione di Lewis estende ulteriormente: acidi sono accettori di coppie di elettroni, basi sono donatori. Gli acidi forti si dissociano completamente in acqua (HCl, H₂SO₄, HNO₃), gli acidi deboli parzialmente (acido acetico, carbonico). La costante di acidità Ka quantifica la forza degli acidi deboli. Le soluzioni tampone (buffer) resistono alle variazioni di pH mescolando un acido debole con il suo sale (es. acido acetico/acetato di sodio): fondamentali per mantenere il pH del sangue (7,35–7,45).",
    studyTips:
      "Memorizza la scala del pH con esempi concreti per ogni valore: succo gastrico (~2), aceto (~3), succo di pomodoro (~4), caffè (~5), latte (~6), acqua (~7), sangue (~7,4), bicarbonato (~8,3), candeggina (~13). Esercitati a calcolare il pH di soluzioni forti: pH = -log[H⁺]. Per le soluzioni tampone, studia il principio di Le Chatelier: come risponde l'equilibrio acido-base all'aggiunta di acidi o basi.",
  },
  "sci-47": {
    explain:
      "Le reazioni di ossido-riduzione (redox) sono reazioni chimiche in cui alcuni atomi cedono elettroni (ossidazione) e altri li acquistano (riduzione). Chi cede elettroni si ossida (è il riducente), chi li acquista si riduce (è l'ossidante). Un esempio familiare è la ruggine: il ferro cede elettroni all'ossigeno. Queste reazioni sono alla base dei processi di combustione, della corrosione, delle pile e dell'elettrolisi.",
    deepen:
      "Il numero di ossidazione (n.o.) è una carica formale assegnata agli atomi seguendo regole precise (l'ossigeno ha quasi sempre n.o. = -2, l'idrogeno = +1 eccetto negli idruri). In una reazione redox, il n.o. aumenta per l'elemento ossidato e diminuisce per quello ridotto. Il metodo del semireazione bilancia le redox in ambiente acido o basico separando ossidazione e riduzione. Le pile galvaniche (pile Daniell, pile a combustibile) convertono energia chimica in energia elettrica tramite reazioni spontanee. L'elettrolisi fa avvenire reazioni non spontanee usando energia elettrica: si usa per galvanizzare metalli, produrre alluminio, cloro, sodio e per la ricarica delle batterie.",
    studyTips:
      "Esercitati ad assegnare i numeri di ossidazione a tutti gli atomi di una formula chimica seguendo le regole in ordine di priorità. Per bilanciare una redox con il metodo delle semireazioni: scrivi le due semireazioni, bilancia atomi e cariche separatamente, poi sommale moltiplicando per i coefficienti giusti. Collega le pile al concetto di potenziale redox standard.",
  },
  "sci-48": {
    explain:
      "La chimica organica studia i composti del carbonio. Il carbonio è unico perché forma 4 legami covalenti stabili e può legarsi a se stesso in catene lunghissime (catenazione). I composti organici sono la base di tutta la vita e dei materiali sintetici (plastica, farmaci, coloranti). I gruppi funzionali sono parti specifiche delle molecole organiche che determinano le proprietà chimiche del composto.",
    deepen:
      "I principali gruppi funzionali sono: ossidrile -OH (alcoli, es. etanolo), carbonile C=O in posizione di catena (aldeidi: -CHO; chetoni: -CO-), carbossile -COOH (acidi carbossilici, es. acido acetico), ammino -NH₂ (ammine e amminoacidi), estere -COO- (oli vegetali), ammide -CO-NH- (proteine, legame peptidico). La nomenclatura IUPAC assegna nomi sistematici basati sulla catena principale e sul gruppo funzionale. L'isomeria è un fenomeno fondamentale: composti con la stessa formula molecolare ma struttura diversa (isomeri strutturali) o stessa connettività ma diversa disposizione nello spazio (stereoisomeri: enantiomeri e diastereoisomeri). L'isomeria ottica è cruciale in farmacologia: i due enantiomeri di un farmaco possono avere effetti biologici molto diversi.",
    studyTips:
      "Studia i gruppi funzionali abbinando a ciascuno: simbolo, nome, esempio di composto e proprietà caratteristica. Per la nomenclatura IUPAC, esercitati prima con gli alcani semplici, poi aggiungi i gruppi funzionali. L'isomeria strutturale va compresa con modelli molecolari: costruire fisicamente le molecole aiuta a capire come possono essere 'uguali ma diverse'.",
  },
  "sci-49": {
    explain:
      "Gli idrocarburi sono composti organici contenenti solo carbonio e idrogeno. Si dividono in: alcani (solo legami singoli C-C, saturi; es. metano CH₄, propano C₃H₈), alcheni (almeno un doppio legame C=C; es. etilene C₂H₄), alchini (almeno un triplo legame C≡C; es. acetilene C₂H₂) e areni (con anello benzenico aromatico; es. benzene C₆H₆). Sono la principale componente del petrolio e del gas naturale.",
    deepen:
      "Gli alcani hanno formula CₙH₂ₙ₊₂ e sono chimicamente inerti (reagiscono solo con alogenuri in sostituzione radicalica in presenza di luce). Gli alcheni hanno formula CₙH₂ₙ e sono reattivi per addizione elettrofila al doppio legame (addizione di H₂, HX, X₂, H₂O). La regola di Markovnikov prevede dove si addiziona il reagente. Il benzene ha struttura aromatica con elettroni π delocalizzati su tutto l'anello: reagisce per sostituzione aromatica elettrofila, non per addizione. I cicloalcani formano anelli; la tensione d'anello nel ciclopropano e ciclobutano li rende reattivi. La distillazione frazionata del petrolio separa gli idrocarburi per punti di ebollizione: gas (C1-C4), benzina (C5-C12), kerosene, gasolio, oli lubrificanti, paraffine, bitume.",
    studyTips:
      "Studia i quattro tipi di idrocarburi in parallelo: formula generale, tipo di legame, reazione caratteristica, esempio. Per gli alcheni, impara la regola di Markovnikov con un esempio (addizione di HBr al propilene). La struttura del benzene va capita come un caso speciale: i sei elettroni π delocalizzati spiegano perché preferisce la sostituzione all'addizione.",
  },
  "sci-50": {
    explain:
      "I polimeri sono molecole giganti (macromolecole) formate dalla ripetizione di unità più piccole (monomeri) legate in catene lunghissime. Le materie plastiche sono polimeri sintetici di largo uso: polietilene (PE, buste), polipropilene (PP, imballaggi), PVC (tubazioni), polistirene (PS, contenitori), PET (bottiglie). Esistono anche polimeri naturali importantissimi: proteine, DNA, amido, cellulosa, gomma naturale.",
    deepen:
      "I polimeri si formano per polimerizzazione per addizione (monomeri con doppio legame si uniscono senza perdere atomi: polietilene da etilene) o per condensazione (i monomeri si uniscono con eliminazione di una piccola molecola, solitamente H₂O: nylon da diammine e diacidi, poliestere da dioli e diacidi). Le proprietà fisiche dei polimeri dipendono dalla lunghezza e struttura della catena: i termoplastici si rammolliscono con il calore e si possono rimodellare (PE, PP), i termoindurenti polimerizzano irreversibilmente (resine epossidiche, bachelite). I polimeri biodegradabili (PLA, polilattato) e i bioplastici rispondono alle esigenze ambientali. Il riciclo dei polimeri (codici 1-7 sul fondo dei contenitori) è fondamentale per ridurre l'inquinamento da plastica.",
    studyTips:
      "Studia i principali polimeri sintetici con: monomero, formula della catena ripetuta, proprietà, utilizzo e riciclabilità. Distingui polimerizzazione per addizione (il doppio legame si apre e le unità si uniscono) da quella per condensazione (ogni legame si forma con perdita di H₂O). Collega il problema della plastica nell'ambiente ai concetti chimici: persistenza, fotodegradazione, microplastiche.",
  },
  "sci-51": {
    explain:
      "La Terra è formata da strati concentrici con composizione e proprietà diverse. Dall'esterno verso l'interno si trovano: la crosta (terrestre: 30-70 km; oceanica: 5-10 km), il mantello (2.900 km, roccia solida/plastica), il nucleo esterno (liquido, ferro e nichel) e il nucleo interno (solido, ferro e nichel). Queste informazioni vengono dalle onde sismiche, che viaggiano diversamente a seconda del materiale che attraversano.",
    deepen:
      "La crosta e la parte superiore rigida del mantello formano insieme la litosfera (100-150 km di spessore), suddivisa in placche. Al di sotto c'è l'astenosfera, uno strato del mantello superiore parzialmente fuso e plastico su cui scorrono le placche. Il mantello inferiore è più denso e viscoso. Il nucleo esterno liquido genera il campo magnetico terrestre per effetto dinamo (moto convettivo del ferro fuso). Il nucleo interno è solido nonostante le altissime temperature (>5000°C) a causa delle enormissime pressioni (>360 GPa). La discontinuità di Mohorovičić (Moho) separa crosta e mantello; la discontinuità di Gutenberg separa mantello e nucleo; la discontinuità di Lehmann separa nucleo esterno e interno.",
    studyTips:
      "Disegna la sezione trasversale della Terra indicando tutti gli strati con spessore, stato fisico e composizione. Per le discontinuità, impara il nome e cosa le separa. Collega la struttura interna della Terra alle onde sismiche: le onde P attraversano tutto, le onde S non passano attraverso i liquidi — questo ha permesso di scoprire il nucleo esterno liquido.",
  },
  "sci-52": {
    explain:
      "I minerali sono solidi cristallini naturali con composizione chimica definita. Le rocce sono aggregati di uno o più minerali. In base all'origine, le rocce si dividono in tre grandi gruppi: rocce magmatiche o ignee (dal raffreddamento del magma), rocce sedimentarie (da depositi di sedimenti compattati) e rocce metamorfiche (rocce esistenti trasformate da calore e pressione). I minerali più abbondanti nella crosta terrestre sono i silicati.",
    deepen:
      "I minerali si identificano per: durezza (scala di Mohs da 1 talco a 10 diamante), sfaldatura, lucentezza, colore, striatura e densità. I silicati formano il 92% della crosta: in base alla struttura del tetraedro SiO₄ si dividono in nesosilicati (olivina), sorosilicati, ciclosilicati, inosilicati (pirosseni, anfiboli), fillosilicati (miche, argille) e tectosilicati (feldspati, quarzo). Le rocce magmatiche si dividono in intrusive (granitoidi, raffreddamento lento, grani grandi) ed effusive (basalto, raffreddamento rapido, grani fini o vetrose). Le rocce sedimentarie si dividono in clastiche (da erosione: conglomerato, arenaria, argillite), chimiche (da precipitazione: calcite, salgemma) e organogene (da resti biologici: calcare, carbone, petrolio). Le rocce metamorfiche si dividono in foliati (scisto, gneiss) e non foliati (marmo, quarzite).",
    studyTips:
      "Crea una tabella con i tre tipi di rocce: processo di formazione, struttura tipica, esempi, utilizzo umano. Per i minerali, studia la scala di Mohs imparando i 10 minerali campione in ordine di durezza. Collega la formazione delle rocce al ciclo delle rocce come processo continuo.",
  },
  "sci-53": {
    explain:
      "Il ciclo delle rocce descrive come i tre tipi di rocce (magmatiche, sedimentarie, metamorfiche) si trasformano l'uno nell'altro nel corso di milioni di anni. Il magma solidifica formando rocce magmatiche; l'erosione le riduce in sedimenti che formano rocce sedimentarie; calore e pressione trasformano le rocce in metamorfiche; se le metamorfiche si sciolgono, diventano magma e il ciclo ricomincia.",
    deepen:
      "I processi del ciclo delle rocce sono: cristallizzazione magmatica (magma → rocce ignee), diagenesi (sedimenti → rocce sedimentarie: compattazione e cementazione), metamorfismo (calore e pressione trasformano le rocce senza fonderle: temperatura 200-800°C, pressione 100-1000 MPa), fusione (rocce → magma a temperature >700-1200°C a seconda della composizione). L'erosione chimica e fisica (agenti atmosferici, acqua, ghiaccio, vento), il trasporto e la sedimentazione sono i processi che portano dalla roccia esposta ai sedimenti. La tettonica delle placche guida il ciclo: le zone di subduzione portano rocce nelle profondità (metamorfismo, fusione); le dorsali oceaniche creano nuova crosta basaltica.",
    studyTips:
      "Disegna il ciclo delle rocce come schema circolare con frecce che indicano i processi di trasformazione tra i tre tipi. Studia i processi che collegano ogni passaggio: cristallizzazione, erosione, metamorfismo, fusione. Comprendi i tempi geologici: il ciclo delle rocce opera su scale di milioni di anni.",
  },
  "sci-54": {
    explain:
      "Un vulcano è un'apertura nella crosta terrestre attraverso cui fuoriescono magma (lava in superficie), ceneri, gas e vapore. Si formano principalmente alle zone di subduzione (dove una placca scende sotto l'altra), ai punti caldi (hot spots, come le Hawaii) e alle dorsali oceaniche. Le eruzioni possono essere esplosive (magma viscoso, gas intrappolati: vulcano a strato, come il Vesuvio) o effusive (magma fluido, colate laviche quiete: scudi vulcanici).",
    deepen:
      "La camera magmatica è il serbatoio di magma al di sotto del vulcano; il condotto vulcanico collega la camera al cratere. La composizione del magma determina il tipo di eruzione: i magmi basaltici (mafici, bassa viscosità, poco SiO₂) producono eruzioni effusive con colate; i magmi riolitici (felsici, alta viscosità, molto SiO₂) intrappolano i gas e producono eruzioni esplosive catastrofiche (indice VEI elevato). I prodotti vulcanici solidi si chiamano piroclasti: dalla più fine polvere vulcanica alla pomice alle bombe. I lahar sono colate di fango e detriti vulcanici con acqua, molto pericolosi. La zona di Kamchatka, il Giappone, le Ande e il Pacifico formano il 'Anello di fuoco' per la concentrazione di vulcani legati alla subduzione.",
    studyTips:
      "Studia i due tipi principali di vulcano (strato/composito vs scudo) con forma, tipo di eruzione e esempio. Disegna la struttura interna di un vulcano stromboliano: camera magmatica, condotto, cratere, bocca avventizia. Collega la pericolosità dei vulcani alla viscosità del magma: viscosità alta = eruzione esplosiva = più pericolosa.",
  },
  "sci-55": {
    explain:
      "I terremoti sono vibrazioni della crosta terrestre causate dal brusco rilascio di energia accumulata nelle faglie (fratture della crosta dove le rocce si muovono). Il punto in cui avviene la rottura si chiama ipocentro (o fuoco); il punto sulla superficie direttamente sopra si chiama epicentro. Le onde sismiche si propagano dall'ipocentro in tutte le direzioni. La magnitudo misura l'energia rilasciata (scala Richter o momento-magnitudo), l'intensità misura gli effetti osservati (scala Mercalli).",
    deepen:
      "Le onde sismiche si dividono in: onde di volume (che viaggiano all'interno della Terra) di tipo P (primarie, di compressione, le più veloci, attraversano solidi e liquidi) e di tipo S (secondarie, di taglio, più lente, attraversano solo i solidi); e onde di superficie (L e R, più lente e distruttive). Il sismografo registra le onde come sismogramma. Usando la differenza dei tempi di arrivo di onde P e S in almeno tre stazioni sismologiche si può determinare la posizione dell'epicentro (metodo delle tre sfere). I terremoti si concentrano lungo i margini delle placche tettoniche (faglie di subduzione producono i terremoti più potenti; faglie trasformi come la faglia di San Andreas producono terremoti superficiali). Lo tsunami si genera quando un terremoto sottomarino sposta verticalmente il fondale oceanico.",
    studyTips:
      "Distingui chiaramente ipocentro (dove inizia la rottura) da epicentro (proiezione in superficie). Studia la differenza tra onde P e S in una tabella: tipo di vibrazione, velocità, cosa attraversano. Impara le due scale di misura: Richter/momento-magnitudo (energia, logaritmica) vs Mercalli (effetti, qualitativa). Collega i terremoti alla tettonica: le zone a maggiore sismicità corrispondono ai margini delle placche.",
  },
  "sci-56": {
    explain:
      "La tettonica delle placche è la teoria che spiega come la crosta terrestre è divisa in grandi porzioni rigide (placche) che si muovono lentamente (2-15 cm/anno) su tutta la superficie del pianeta. Le interazioni tra placche avvengono ai loro margini: possono allontanarsi (margini divergenti, dove si forma nuova crosta), avvicinarsi (margini convergenti, dove una scende sotto l'altra) o scorrere l'una di fianco all'altra (margini trasformi).",
    deepen:
      "Le prove della tettonica: la forma complementare dei continenti (puzzle di Wegener), le simili sequenze fossilifere e rocciose sui continenti separati, le anomalie magnetiche simmetriche lungo le dorsali (inversioni del campo magnetico registrate nel basalto), l'età crescente dei fondali allontanandosi dalle dorsali. L'espansione dei fondali oceanici (Hess, 1960) è il meccanismo chiave: il magma sale alle dorsali, raffreddandosi forma nuova crosta basaltica che si allontana lateralmente. Ai margini convergenti, la placca oceanica (più densa) scende sotto quella continentale (subduzione): genera terremoti profondi, vulcanismo e, a lungo termine, le catene montuose. Il ciclo di Wilson descrive la storia completa di un oceano: apertura → espansione → subduzione → chiusura (collisione continentale).",
    studyTips:
      "Studia le prove della tettonica delle placche come un'investigazione scientifica: ogni prova va capita, non memorizzata. Disegna i tre tipi di margine di placca con le strutture geologiche che producono (dorsali, fosse oceaniche, catene montuose, vulcani). Il ciclo di Wilson aiuta a capire come si sono formati e si formeranno gli oceani e i continenti.",
  },
  "sci-57": {
    explain:
      "L'atmosfera terrestre è lo strato di gas che circonda la Terra, trattenuto dalla gravità. È composta principalmente da azoto (N₂, 78%), ossigeno (O₂, 21%), argon (0,9%) e anidride carbonica (CO₂, 0,04%), oltre a vapor d'acqua e gas in tracce. Si divide in strati: troposfera (0-12 km, tempo meteorologico), stratosfera (12-50 km, strato di ozono), mesosfera (50-80 km), termosfera e esosfera.",
    deepen:
      "La troposfera è lo strato dove avvengono quasi tutti i fenomeni meteorologici: contiene il 75% della massa atmosferica e la temperatura diminuisce con l'altitudine (gradiente termico di 6,5°C/km). La stratosfera ospita lo strato di ozono (O₃, 15-35 km), che assorbe la radiazione UV-B e UV-C dannosa per la vita. I CFC (clorofluorocarburi) hanno causato il 'buco' nell'ozono sopra l'Antartide. La mesosfera è il luogo dove bruciano i meteoriti. La termosfera (80-700 km) assorbe le radiazioni più energetiche e raggiunge temperature elevatissime (>500°C) pur essendo quasi vuota. La ionosfera (parte della termosfera) riflette le onde radio. L'aurora boreale si genera nella termosfera per interazione tra il vento solare e il campo magnetico terrestre.",
    studyTips:
      "Disegna i cinque strati dell'atmosfera con altitudini, caratteristiche di temperatura e fenomeni tipici. Per lo strato di ozono, studia la chimica della formazione (UV + O₂ → 2O → O + O₂ → O₃) e della distruzione da CFC. Collega ogni strato alle sue applicazioni pratiche: troposfera = meteo, stratosfera = strato di ozono, ionosfera = comunicazioni radio.",
  },
  "sci-58": {
    explain:
      "Il tempo meteorologico è lo stato dell'atmosfera in un dato momento e luogo (temperatura, umidità, pressione, vento, precipitazioni). Il clima è la media delle condizioni meteorologiche in un'area nel corso di decenni. Il clima è determinato da fattori come la latitudine, l'altitudine, la vicinanza al mare, la presenza di catene montuose e le correnti marine. Le precipitazioni si formano quando il vapore acqueo si condensa in goccioline che formano le nuvole.",
    deepen:
      "Il ciclo dell'acqua (ciclo idrologico) comprende: evaporazione (dalle superfici d'acqua), traspirazione (dalle piante), condensazione (formazione di nuvole), precipitazione (pioggia, neve, grandine), scorrimento superficiale e infiltrazione. Le masse d'aria (calda/fredda, umida/secca) si scontrano ai fronti atmosferici. La pressione atmosferica determina il tempo: alta pressione = bel tempo (aria discendente, stabilità), bassa pressione = tempo instabile (aria ascendente, nuvole, piogge). Il vento soffia dalle alte alle basse pressioni. La classificazione climatica di Köppen distingue i climi principali in base a temperatura e precipitazioni: A (tropicale), B (arido), C (temperato), D (continentale), E (polare).",
    studyTips:
      "Distingui nettamente tempo (breve termine, varia quotidianamente) da clima (lungo termine, caratteristico di un'area). Studia il ciclo idrologico con uno schema che mostri tutti i passaggi dell'acqua. Per i tipi di clima, associa a ciascuno: latitudine tipica, vegetazione caratteristica, animali adattati.",
  },
  "sci-59": {
    explain:
      "L'idrosfera comprende tutta l'acqua presente sulla Terra: oceani, mari, fiumi, laghi, ghiacciai, acque sotterranee. Gli oceani coprono il 71% della superficie terrestre e contengono il 97% dell'acqua totale. Solo il 3% è acqua dolce, di cui la maggior parte è bloccata nei ghiacciai polari. I fiumi, i laghi e le acque sotterranee rappresentano la principale risorsa di acqua dolce accessibile all'uomo.",
    deepen:
      "Le proprietà dell'acqua di mare sono determinate dalla sua salinità (media 35 g/kg, con cloruro di sodio come componente principale), dalla temperatura (varia da -2°C ai poli a +30°C ai tropici) e dalla densità (aumenta con salinità e diminuzione di temperatura). Le correnti oceaniche si dividono in superficiali (guidate dal vento, come la Corrente del Golfo che riscalda l'Europa) e profonde (guidate da differenze di densità per temperatura e salinità: circolazione termoalina o nastro trasportatore oceanico). I ghiacciai continentali (calotte polari di Groenlandia e Antartide) contengono enormi quantità di acqua; il loro scioglimento a causa del riscaldamento globale minaccia l'innalzamento del livello del mare. Le acque sotterranee (acquiferi) sono una riserva fondamentale ma non rinnovabile in tempi brevi.",
    studyTips:
      "Studia la distribuzione dell'acqua sulla Terra con percentuali: oceani (97%), ghiacciai (2%), acque sotterranee e dolci (1%). Per le correnti oceaniche, distingui superficiali (vento) da profonde (densità) e collega la Corrente del Golfo al clima europeo. Studia gli impatti del cambiamento climatico sull'idrosfera: scioglimento ghiacciai, acidificazione degli oceani, siccità.",
  },
  "sci-60": {
    explain:
      "L'inquinamento ambientale è la presenza di sostanze nocive (inquinanti) nell'ambiente in concentrazioni tali da causare danni agli ecosistemi e alla salute umana. I principali tipi sono: inquinamento atmosferico (polveri sottili PM10 e PM2.5, ossidi di azoto, ozono troposferico), idrico (acque reflue, pesticidi, metalli pesanti), del suolo (rifiuti industriali, discariche), acustico e luminoso. Le fonti principali sono industrie, trasporti e agricoltura intensiva.",
    deepen:
      "Le polveri sottili PM2.5 (diametro < 2,5 μm) sono particolarmente pericolose perché penetrano negli alveoli polmonari e nel sangue, causando malattie cardiovascolari e respiratorie. Le piogge acide si formano quando gli ossidi di zolfo (SO₂) e di azoto (NOₓ) reagiscono con l'acqua atmosferica formando acido solforico e nitrico: danneggiano foreste, laghi e monumenti storici. L'eutrofizzazione è l'eccesso di nutrienti (nitrati, fosfati da fertilizzanti) nelle acque, che causa proliferazione algale, riduzione dell'ossigeno disciolto e morte della fauna acquatica (zone morte). I metalli pesanti (piombo, mercurio, cadmio, arsenico) si accumulano lungo la catena alimentare (biomagnificazione). L'inquinamento da microplastiche ha ormai raggiunto tutti gli ecosistemi, comprese le catene alimentari.",
    studyTips:
      "Studia ogni tipo di inquinamento identificando: fonte principale → inquinante specifico → meccanismo di danno → impatto sull'ecosistema → soluzione. Per l'eutrofizzazione, comprendi il meccanismo a catena: fertilizzanti → alghe → decomposizione algale → consumo O₂ → anossia → morte fauna. Collega l'inquinamento alle leggi ambientali internazionali e ai valori limite stabiliti dall'OMS.",
  },
  "sci-61": {
    explain:
      "Il cambiamento climatico è la variazione a lungo termine delle temperature e dei pattern meteorologici sulla Terra. L'effetto serra è il fenomeno per cui alcuni gas atmosferici (vapore acqueo, CO₂, metano, ozono) trattengono il calore solare riflesso dalla superficie terrestre, come i vetri di una serra. Senza effetto serra naturale la temperatura media sarebbe -18°C invece di +15°C. Il problema attuale è l'intensificazione dell'effetto serra a causa delle emissioni umane di gas serra.",
    deepen:
      "L'anidride carbonica (CO₂) atmosferica è aumentata da ~280 ppm preindustriali a oltre 420 ppm attuali (aumento del 50%), principalmente per combustione di combustibili fossili e deforestazione. Il metano (CH₄) è un gas serra 25 volte più potente della CO₂ su 100 anni; è emesso dall'allevamento bovino, dalle risaie, dalle discariche, dai pozzi petroliferi. Il protossido di azoto (N₂O) è 298 volte più potente della CO₂. Le conseguenze del riscaldamento globale (+1,1°C dal preindustriale) includono: scioglimento dei ghiacciai, innalzamento del livello del mare (~3,3 mm/anno), aumento di eventi estremi (siccità, alluvioni, cicloni), acidificazione degli oceani, spostamento degli habitat. Gli accordi climatici internazionali (Kyoto 1997, Parigi 2015) mirano a limitare il riscaldamento a 1,5-2°C rispetto al livello preindustriale.",
    studyTips:
      "Studia il meccanismo dell'effetto serra con uno schema: radiazione solare in entrata → assorbita dalla superficie → riemessa come infrarosso → parzialmente intrappolata dai gas serra. Per i gas serra, impara i tre principali (CO₂, CH₄, N₂O) con fonti e potenziale di riscaldamento globale (GWP). Distingui effetto serra naturale (necessario per la vita) da effetto serra potenziato (problema antropico).",
  },
  "sci-62": {
    explain:
      "Le energie rinnovabili sono fonti di energia che si rigenerano naturalmente e non si esauriscono: solare, eolica, idroelettrica, geotermica, delle maree e biomasse. Sono fondamentali per ridurre le emissioni di CO₂ e affrontare il cambiamento climatico, sostituendo i combustibili fossili (carbone, petrolio, gas naturale) che sono non rinnovabili e inquinanti. I costi del solare ed eolico sono crollati negli ultimi decenni, rendendo queste fonti competitive.",
    deepen:
      "Il solare fotovoltaico converte direttamente la luce in elettricità tramite l'effetto fotovoltaico nelle celle al silicio (semiconduttore): efficienza attuale ~22% per celle commerciali. Il solare termico usa la luce per scaldare un fluido. L'eolico sfrutta il vento per far girare turbine: le turbine offshore sono più efficienti per i venti più costanti e forti in mare. L'idroelettrico sfrutta il salto d'acqua (energia potenziale → cinetica → elettrica): è la fonte rinnovabile più diffusa al mondo. La geotermia sfrutta il calore interno della Terra (sistemi idrotermali come in Islanda). Le biomasse bruciano materiale biologico (legno, rifiuti organici): sono tecnicamente rinnovabili ma emettono CO₂. Il limite principale delle rinnovabili è la variabilità (sole e vento non sono sempre disponibili): i sistemi di accumulo (batterie, idrogeno verde, pompaggio idroelettrico) sono cruciali per la transizione energetica.",
    studyTips:
      "Studia ogni fonte rinnovabile con una scheda: principio fisico, vantaggi, svantaggi, esempi nel mondo. Confronta le fonti rinnovabili con quelle fossili per: emissioni di CO₂, costi, affidabilità, impatto sul territorio. Per la transizione energetica, studia il concetto di 'mix energetico' e il ruolo dello stoccaggio dell'energia.",
  },
  "sci-63": {
    explain:
      "Il Sistema Solare è composto dal Sole e da tutti i corpi celesti che gli orbitano intorno. I pianeti principali sono 8 (in ordine di distanza dal Sole): Mercurio, Venere, Terra, Marte (pianeti rocciosi interni), poi la fascia degli asteroidi, e Giove, Saturno, Urano, Nettuno (giganti gassosi/ghiacciati esterni). Il Sole è una stella di tipo G che contiene il 99,8% della massa del Sistema Solare e genera energia per fusione nucleare.",
    deepen:
      "Il Sole ha un diametro di ~1,4 milioni di km e la sua distanza dalla Terra (1 UA = 149,6 milioni di km) definisce l'unità astronomica. I pianeti rocciosi (terrestri) hanno crosta solida, alta densità e poche lune; i giganti gassosi hanno atmosfere enormi principalmente di H₂ e He, molti satelliti e anelli. Plutone è classificato come pianeta nano dal 2006. Oltre Nettuno si trova la Fascia di Kuiper (sede di comete a corto periodo e pianeti nani come Plutone ed Eris) e ancora più in là la Nube di Oort (riserva di comete a lungo periodo). I satelliti naturali principali: Luna (Terra), Titano (Saturno, con atmosfera densa), Europa (Giove, con oceano sotterraneo, candidato a ospitare vita). La zona abitabile (Goldilock zone) è la fascia intorno a una stella dove l'acqua liquida può esistere in superficie: la Terra si trova al suo centro.",
    studyTips:
      "Memorizza i pianeti in ordine con un mnemonico (es. 'Molto Vecchi Terrestri Marziani Gli Storici Ultimi Nani'). Per ogni pianeta, impara: distanza dal Sole in UA, tipo (roccioso/gassoso), caratteristica principale, eventuale luna famosa. Studia la zona abitabile come concetto chiave nella ricerca di vita extraterrestre.",
  },
  "sci-64": {
    explain:
      "La Luna è il satellite naturale della Terra, distante mediamente 384.400 km. È il quinto satellite più grande del Sistema Solare. Le maree sono le variazioni periodiche del livello del mare causate principalmente dall'attrazione gravitazionale della Luna (e in misura minore del Sole) sulla massa d'acqua degli oceani. La Luna genera due 'gobbe' di marea sulla Terra: una sul lato rivolto verso la Luna e una sul lato opposto.",
    deepen:
      "La Luna si formò circa 4,5 miliardi di anni fa per l'impatto di un corpo delle dimensioni di Marte (Theia) contro la Terra primitiva: i detriti ejectati si aggregarono formando la Luna (ipotesi del mega-impatto). La rotazione sincrona della Luna fa sì che mostri sempre la stessa faccia verso la Terra. Le fasi lunari (novilunio, luna crescente, primo quarto, luna gibbosa, plenilunio...) sono determinate dalla posizione relativa Terra-Luna-Sole. Le maree sizigiali (di sizigia) sono le più intense e avvengono a novilunio e plenilunio (Sole-Terra-Luna allineati, somma delle forze). Le maree di quadratura sono le più deboli e avvengono ai quarti (Sole e Luna in angolo retto). Le maree frenano lentamente la rotazione terrestre (il giorno si allunga di 1,4 ms per secolo) e allontanano la Luna dalla Terra (~3,8 cm/anno).",
    studyTips:
      "Studia le fasi lunari disegnando le posizioni relative di Terra, Luna e Sole per ogni fase principale. Per le maree, disegna le due gobbe d'acqua e le posizioni di allineamento (sizigiali) e angolari (quadratura). Collega le maree alla pesca, alla navigazione storica e alle energie rinnovabili (energia delle maree).",
  },
  "sci-65": {
    explain:
      "Le stelle sono enormi sfere di gas incandescente che generano energia tramite la fusione nucleare nel loro nucleo. Il nostro Sole è una stella di medie dimensioni. Le stelle nascono da nebulose (nubi di gas e polvere) che si contraggono per gravità. La loro vita e morte dipendono dalla loro massa: stelle come il Sole vivono circa 10 miliardi di anni e muoiono come nane bianche; stelle molto massive vivono meno e muoiono in supernove, lasciando stelle di neutroni o buchi neri.",
    deepen:
      "Il diagramma H-R (Hertzsprung-Russell) rappresenta le stelle in base a luminosità e temperatura superficiale, mostrando che la maggior parte si trova sulla 'sequenza principale' (dove avviene la fusione H→He). Le fasi di vita di una stella di massa solare: nebulosa protosolare → protostella → stella della sequenza principale (~10 Ga) → gigante rossa (espansione, H esaurito, He bruciato) → nebulosa planetaria (espulsione degli strati esterni) → nana bianca (nucleo residuo di C e O, si raffredda lentamente). Per una stella massiva (>8 M☉): sequenza principale → supergigante → supernova di tipo II → stella di neutroni (o pulsar) o buco nero. Le stelle di neutroni hanno densità incredibili (~10¹⁷ kg/m³): un cucchiaino pesa miliardi di tonnellate. I buchi neri hanno una gravità tale che nemmeno la luce può sfuggire (raggio di Schwarzschild).",
    studyTips:
      "Studia il ciclo vitale delle stelle confrontando stelle di massa solare con stelle massive: usa uno schema a biforcazione. Il diagramma H-R è fondamentale: impara i quattro gruppi principali di stelle (sequenza principale, giganti, supergiganti, nane bianche). Collega le stelle alla chimica: elementi più pesanti del ferro si formano solo nelle supernove — siamo letteralmente 'polvere di stelle'.",
  },
  "sci-66": {
    explain:
      "Una galassia è un sistema di miliardi di stelle, gas, polvere e materia oscura tenuti insieme dalla gravità. La nostra galassia si chiama Via Lattea ed è una galassia a spirale barrata con circa 200-400 miliardi di stelle e un diametro di ~100.000 anni luce. Il Sole si trova a circa 26.000 anni luce dal centro galattico. Le galassie si raggruppano in ammassi e superammassi, formando la struttura a grande scala dell'universo.",
    deepen:
      "Le galassie si classificano nella sequenza di Hubble in: ellittiche (E0-E7, da sferiche a lenticolari, poche stelle giovani), lenticolari (S0), spirali (Sa-Sc, con bracci a spirale; SBa-SBc se a spirale barrata) e irregolari (Irr). La Via Lattea ha un buco nero supermassiccio al centro (Sagittario A*, ~4 milioni di masse solari). La galassia di Andromeda (M31) è la più grande del Gruppo Locale ed è destinata a collide con la Via Lattea tra ~4,5 miliardi di anni. La materia oscura (~27% dell'universo) è una forma di materia non luminosa che manifesta la sua presenza solo tramite gli effetti gravitazionali; senza di essa le galassie ruoterebbero troppo velocemente ai loro bordi (curva di rotazione piatta). L'energia oscura (~68%) è responsabile dell'espansione accelerata dell'universo.",
    studyTips:
      "Studia la classificazione delle galassie con immagini: impara a distinguere ellittiche, spirali e irregolari. Per la Via Lattea, memorizza le misure fondamentali (diametro, numero di stelle, distanza dal centro). Studia la materia oscura come problema aperto della fisica: le prove della sua esistenza (rotazione galattica, lensing gravitazionale) ma natura ancora sconosciuta.",
  },
  "sci-67": {
    explain:
      "Il Big Bang è il modello cosmologico che descrive l'origine dell'universo. Secondo questa teoria, circa 13,8 miliardi di anni fa l'universo iniziò come uno stato di densità e temperatura estremamente elevate, e da allora si è espanso e raffreddato. Il Big Bang non fu un'esplosione nello spazio, ma un'espansione dello spazio stesso. Le principali prove sono la recessione delle galassie (legge di Hubble) e la radiazione cosmica di fondo (CMB).",
    deepen:
      "La cronologia del Big Bang: 10⁻⁴³ s (epoca di Planck, gravità quantistica), 10⁻³⁶ s (inflazione cosmica: espansione esponenziale), 10⁻⁶ s (quark → protoni e neutroni), 1-3 minuti (nucleosintesi primordialeH, He, Li), 380.000 anni (ricombinazione: elettroni + protoni → idrogeno, universo diventa trasparente → emissione della CMB), ~200 milioni di anni (formazione delle prime stelle), ~1 miliardo di anni (formazione delle prime galassie). La legge di Hubble afferma che le galassie si allontanano con velocità proporzionale alla loro distanza: v = H₀ × d, con H₀ ≈ 70 km/s/Mpc. La CMB è la radiazione a microonde che pervade uniformemente tutto l'universo, residuo del Big Bang, con temperatura attuale ~2,7 K. L'inflazione cosmica risolve problemi come l'orizzonte e la piattezza dell'universo.",
    studyTips:
      "Studia la cronologia del Big Bang come una sequenza di eventi con tempi e temperature. Per le prove del Big Bang, impara le tre principali: espansione (Hubble), CMB (Penzias e Wilson 1964), abbondanza di elementi leggeri. Distingui chiaramente 'espansione dello spazio' da 'esplosione nello spazio': non c'è un centro dell'universo.",
  },
  "sci-68": {
    explain:
      "L'esplorazione spaziale è l'uso di tecnologie avanzate per esplorare lo spazio esterno. Iniziò nel 1957 con il lancio dello Sputnik sovietico, primo satellite artificiale. Nel 1961 Yuri Gagarin fu il primo essere umano nello spazio. Nel 1969, la missione Apollo 11 portò i primi uomini sulla Luna (Neil Armstrong e Buzz Aldrin). Oggi diverse agenzie spaziali (NASA, ESA, Roscosmos, CNSA) e aziende private (SpaceX, Blue Origin) esplorano lo spazio con sonde, rover e telescopi spaziali.",
    deepen:
      "Le missioni spaziali si dividono in: robotic (sonde, lander, rover – per obiettivi lontani o ambienti ostili) e con equipaggio (per la ricerca scientifica in condizioni di microgravità e per il futuro insediamento umano). Le sonde Voyager 1 e 2 (lanciate nel 1977) hanno lasciato il Sistema Solare e sono le oggetti umani più lontani dalla Terra. Il telescopio spaziale Hubble (1990) e il James Webb Space Telescope (2021) hanno rivoluzionato l'astronomia. I rover Curiosity e Perseverance esplorano Marte cercando tracce di vita passata. La Stazione Spaziale Internazionale (ISS) è il laboratorio scientifico in orbita geostazionaria che ospita continuamente astronauti dal 2000. Le sfide dell'esplorazione umana profonda: radiazioni cosmiche, microgravità, risorse (aria, acqua, cibo), distanze enormi (Marte è a 5-20 minuti di ritardo nelle comunicazioni radio).",
    studyTips:
      "Studia la storia dell'esplorazione spaziale come una cronologia di traguardi chiave: Sputnik (1957), Gagarin (1961), Apollo 11 (1969), Voyager (1977), Hubble (1990), ISS (2000), JWST (2021). Per le missioni su Marte, impara gli obiettivi scientifici principali e i risultati dei rover. Rifletti sulle sfide tecnologiche e fisiche dell'esplorazione umana di Marte: è un buon modo per applicare fisica, biologia e chimica.",
  },
  "sci-69": {
    explain:
      "La biotecnologia è l'uso di organismi viventi o loro componenti per produrre beni e servizi utili all'uomo. L'ingegneria genetica è la tecnologia che permette di modificare il DNA di un organismo inserendo, eliminando o modificando geni. Le tecniche principali includono il clonaggio molecolare, la PCR (amplificazione del DNA), i vettori plasmidici per trasferire geni e, più recentemente, CRISPR-Cas9 per la modifica precisa del genoma.",
    deepen:
      "La tecnica PCR (Polymerase Chain Reaction, Mullis 1983) amplifica milioni di volte una specifica sequenza di DNA usando primer, DNA polimerasi termostabile (Taq) e cicli di riscaldamento/raffreddamento. CRISPR-Cas9 è un sistema di editing genomico (Doudna e Charpentier, Nobel 2020) derivato dal sistema immunitario batterico: la molecola guida RNA porta la proteina Cas9 a tagliare il DNA in un punto preciso. Le applicazioni delle biotecnologie includono: produzione di insulina umana ricombinante (1982), vaccini a mRNA (COVID-19, 2020), terapia genica (correzione di malattie genetiche), OGM (piante resistenti a insetti o siccità), diagnostica molecolare (sequenziamento del genoma, test del DNA). Le questioni etiche sono fondamentali: chi controlla le modifiche genetiche? Quali sono i rischi ecologici degli OGM? È etico modificare il genoma umano?",
    studyTips:
      "Studia la PCR come un processo in tre fasi (denaturazione → annealing dei primer → elongazione) e collega ogni fase alla temperatura e all'enzima coinvolto. Per CRISPR-Cas9, comprendi il meccanismo di guida e taglio prima di studiarne le applicazioni. Studia le applicazioni biotecnologiche distinguendo quelle già in uso (insulina, vaccini) da quelle in sviluppo (terapia genica).",
  },
  "sci-70": {
    explain:
      "L'origine della vita sulla Terra è uno dei problemi scientifici più affascinanti e complessi. Si pensa che la vita si sia originata circa 3,8-4 miliardi di anni fa nell'oceano primitivo. Le teorie più accreditate propongono che le prime molecole organiche si siano formate nell'atmosfera o nelle acque calde della Terra primordiale, si siano organizzate in strutture autoreplicanti e abbiano poi sviluppato membrane lipidiche. Il confine tra 'chimica' e 'vita' è sottile e ancora dibattuto.",
    deepen:
      "L'esperimento di Miller e Urey (1953) dimostrò che molecole organiche (amminoacidi) possono formarsi spontaneamente da semplici molecole inorganiche (CH₄, NH₃, H₂O, H₂) in presenza di scariche elettriche che simulano i fulmini. Le teorie più recenti suggeriscono che la vita potrebbe essere nata: nei camini idrotermali sottomarini (fonti di energia chimica e calore, ambienti con gradienti di pH e concentrazione), nelle pozze di acque calde sulla terraferma (cicli di bagnatura/essiccamento che concentrano le molecole organiche), o addirittura portata dallo spazio (panspermia, meteoriti carbonacei con amminoacidi come la meteorite di Murchison). Il problema dell'RNA world propone che l'RNA fosse la prima molecola capace di sia di portare informazione genetica sia di catalizzare reazioni chimiche (ribozimi). La transizione da sistemi chimici a cellule vive richiede la formazione di membrane lipidiche (proto-cellule) che separino il sistema chimico dall'ambiente.",
    studyTips:
      "Studia l'origine della vita come una serie di problemi da risolvere: da molecole semplici a molecole organiche (Miller-Urey), da molecole a sistemi autoreplicanti (RNA world), da sistemi replicanti a proto-cellule con membrana. Per ogni ipotesi, impara le prove sperimentali che la supportano. Rifletti sul concetto di 'definizione di vita': cosa distingue un sistema chimico autoreplicante da un organismo vivente?",
  },
};
// sci-36 through sci-70 have been added above.

// ---------------------------------------------------------------------------
// Informatica — inf-01 through inf-70 (loaded from two partial files)
// ---------------------------------------------------------------------------
import informatica1_35 from "./partials/informatica_1_35";
import informatica36_70 from "./partials/informatica_36_70";

/**
 * Topic-specific responses for Informatica.
 * Keys are topic IDs (inf-01 … inf-70).
 */
export const INFORMATICA_RESPONSES: Record<string, TopicResponses> = {
  ...informatica1_35,
  ...informatica36_70,
};

// ---------------------------------------------------------------------------
// Filosofia — fil-01 through fil-70 (two partial files)
// ---------------------------------------------------------------------------

/**
 * Topic-specific responses for Filosofia.
 * Keys are topic IDs (fil-01 … fil-70).
 */
export const FILOSOFIA_RESPONSES: Record<string, TopicResponses> = {
  ...filosofia1_35,
  ...filosofia36_70,
};

// ---------------------------------------------------------------------------
// Fisica — fis-01 through fis-70 (two partial files)
// ---------------------------------------------------------------------------

/**
 * Topic-specific responses for Fisica.
 * Keys are topic IDs (fis-01 … fis-70).
 */
export const FISICA_RESPONSES: Record<string, TopicResponses> = {
  ...fisica1_35,
  ...fisica36_70,
};

// ---------------------------------------------------------------------------
// Educazione Civica — edc-01 through edc-70 (two partial files)
// ---------------------------------------------------------------------------

/**
 * Topic-specific responses for Educazione Civica.
 * Keys are topic IDs (edc-01 … edc-70).
 */
export const EDCIVICA_RESPONSES: Record<string, TopicResponses> = {
  ...edcivica1_35,
  ...edcivica36_70,
};

// ---------------------------------------------------------------------------
// Arte — art-01 through art-70 (two partial files)
// ---------------------------------------------------------------------------

/**
 * Topic-specific responses for Arte.
 * Keys are topic IDs (art-01 … art-70).
 */
export const ARTE_RESPONSES: Record<string, TopicResponses> = {
  ...arte1_35,
  ...arte36_70,
};

// ---------------------------------------------------------------------------
// Diritto — dir-01 through dir-70 (two partial files)
// ---------------------------------------------------------------------------
import diritto1_35 from "./partials/diritto_1_35";
import diritto36_70 from "./partials/diritto_36_70";

/**
 * Topic-specific responses for Diritto.
 * Keys are topic IDs (dir-01 … dir-70).
 */
export const DIRITTO_RESPONSES: Record<string, TopicResponses> = {
  ...diritto1_35,
  ...diritto36_70,
};

/**
 * Map from subject name → topic ID → responses.
 * Add other subjects here as they get personalised responses.
 */
export const SUBJECT_RESPONSES: Record<
  string,
  Record<string, TopicResponses>
> = {
  Italiano: ITALIANO_RESPONSES,
  Matematica: MATEMATICA_RESPONSES,
  Storia: STORIA_RESPONSES,
  Inglese: INGLESE_RESPONSES,
  "Educazione Fisica": EDUCAZIONE_FISICA_RESPONSES,
  Religione: RELIGIONE_RESPONSES,
  Meccanica: MECCANICA_RESPONSES,
  Diagnostica: DIAGNOSTICA_RESPONSES,
  "Elettrica/Elettronica": ELETTRICA_RESPONSES,
  Scienze: SCIENZE_RESPONSES,
  Informatica: INFORMATICA_RESPONSES,
  Filosofia: FILOSOFIA_RESPONSES,
  Diritto: DIRITTO_RESPONSES,
  Fisica: FISICA_RESPONSES,
  "Educazione Civica": EDCIVICA_RESPONSES,
  Arte: ARTE_RESPONSES,
};

/**
 * Returns the responses for a given subject + topic ID.
 * Falls back to GENERIC_RESPONSES when no specific entry exists.
 */
export function getTopicAssistantResponses(
  subjectName: string,
  topicId: string,
): TopicResponses {
  return SUBJECT_RESPONSES[subjectName]?.[topicId] ?? GENERIC_RESPONSES;
}
