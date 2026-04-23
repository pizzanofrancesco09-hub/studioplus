const diagnostica31_70 = {
  "dm-31": {
    explain:
      "La diagnosi del sistema di iniezione benzina consiste nel verificare il corretto funzionamento degli iniettori, dei sensori e della centralina che gestisce la miscela aria/carburante. Tramite lo scanner OBD si leggono i parametri live come la portata degli iniettori, il segnale lambda e i tempi di iniezione. Un guasto in questo sistema causa aumento dei consumi, perdita di potenza o emissioni elevate.",
    deepen:
      "I sistemi di iniezione moderni (PFI, GDI) utilizzano pressioni molto diverse: il PFI lavora a 3-4 bar, il GDI a 150-200 bar. La diagnosi avanzata include il test di bilanciamento iniettori con scanner di fabbrica e la verifica della pressione con manometro dedicato. I codici DTC P0200–P0299 sono associati ai circuiti degli iniettori.",
    studyTips:
      "Studia il diagramma del circuito di iniezione e impara a riconoscere i pin del connettore iniettore. Esercitati a leggere i parametri live con lo scanner: portata iniettore, integrale di adattamento e segnale lambda. Crea una tabella comparativa tra iniezione PFI e GDI con pressioni, componenti e modalità di diagnosi.",
  },
  "dm-32": {
    explain:
      "La diagnosi del sistema Diesel riguarda il common rail, gli iniettori piezoelettrici o solenoidali, la pompa ad alta pressione e i sensori di pressione carburante. Lo scanner permette di leggere la pressione rail, i tempi di iniezione pilota/principale e i valori di adattamento iniettori. Anomalie tipiche sono difficoltà di avviamento, fumo nero o bianco e perdita di potenza.",
    deepen:
      "Il sistema common rail lavora a pressioni tra 1600 e 2500 bar nei motori moderni. La diagnosi degli iniettori prevede la lettura dei valori IMA (Injector Misfiring Adjustment) o C2I memorizzati nella centralina. Il test di ritorno carburante con provette graduate permette di quantificare il ritorno degli iniettori e rilevare quelli usurati.",
    studyTips:
      "Impara a interpretare i grafici di pressione rail in fase di avviamento e accelerazione. Esercitati con le provette di ritorno carburante e annota i valori limite ammessi dal costruttore. Studia la differenza tra iniettori solenoidali (Bosch, Delphi) e piezoelettrici (Continental, Siemens) nelle procedure di diagnosi.",
  },
  "dm-33": {
    explain:
      "La diagnosi del sistema di raffreddamento verifica il termostato, la pompa dell'acqua, il radiatore e i sensori di temperatura. Un sistema inefficiente causa surriscaldamento del motore con conseguente rischio di danni gravi alla testata o alle guarnizioni. Si controlla la temperatura con scanner, si ispeziona visivamente il liquido e si testa la pressione del circuito.",
    deepen:
      "Il test di pressione del circuito di raffreddamento si esegue con una pompa manuale: si gonfia il circuito a 1,0–1,3 bar e si verifica la tenuta per almeno 2 minuti. Un termostato difettoso si diagnostica osservando la curva di riscaldamento con lo scanner: deve aprirsi a 85–95°C secondo il costruttore. La prova con il kit per la verifica dei gas combusti nel liquido di raffreddamento rileva una guarnizione testata bruciata.",
    studyTips:
      "Studia la curva di riscaldamento normale del motore e impara a riconoscere anomalie nel grafico temperatura/tempo. Esercitati con la pompetta di pressione per il collaudo della tenuta del circuito. Memorizza i codici DTC P0115–P0119 relativi al sensore temperatura liquido di raffreddamento.",
  },
  "dm-34": {
    explain:
      "La diagnosi del sistema di scarico e del catalizzatore verifica l'efficienza del convertitore catalitico e l'integrità delle tubazioni. Con lo scanner si confrontano i segnali lambda a monte e a valle del catalizzatore: se la sonda a valle oscilla come quella a monte, il catalizzatore è esaurito. L'analizzatore gas misura CO, HC e NOx per valutare le emissioni reali.",
    deepen:
      "Il catalizzatore a tre vie riduce CO, HC e NOx contemporaneamente solo con lambda vicino a 1 (±1%). I codici P0420/P0430 segnalano efficienza catalizzatore bassa e si confermano confrontando i segnali delle sonde lambda con l'oscilloscopio. Il test del catalizzatore freddo (light-off) verifica il tempo necessario per raggiungere la temperatura di lavoro (circa 400°C).",
    studyTips:
      "Esercitati a confrontare i segnali lambda anteriore e posteriore con l'oscilloscopio o lo scanner in modalità grafico. Studia i valori limite di emissione per la revisione periodica e i relativi standard Euro. Crea uno schema con le posizioni delle sonde lambda, dei sensori di temperatura e della sonda OpC (se presente).",
  },
  "dm-35": {
    explain:
      "La diagnosi dell'ABS e dell'ESP consiste nel verificare i sensori di velocità ruota, la centralina idraulica e i relativi attuatori. Con lo scanner si leggono i codici guasto e i valori live dei sensori di velocità (rpm per ruota) per identificare discrepanze. Un sensore sporco o danneggiato causa l'accensione della spia ABS e può disabilitare anche il controllo della stabilità.",
    deepen:
      "I sensori di velocità attivi (Hall effect) generano un segnale digitale e necessitano di alimentazione, a differenza dei passivi (magnetici) che generano una tensione alternata. La diagnosi avanzata con oscilloscopio permette di valutare la qualità del segnale: assenza di picchi, ampiezza corretta e frequenza proporzionale alla velocità. Il test di funzionamento dell'ESP richiede una prova su strada con manometro di pressione idraulica collegato.",
    studyTips:
      "Impara la differenza tra sensori ABS attivi e passivi e come riconoscerli dal segnale sull'oscilloscopio. Esercitati a leggere i valori di velocità ruota con lo scanner e individua quale ruota ha il sensore difettoso. Studia il circuito idraulico ESP e le fasi di intervento (build, hold, decay) per comprendere il funzionamento dei modulatori di pressione.",
  },
  "dm-36": {
    explain:
      "La diagnosi degli airbag (SRS) riguarda la centralina, i detonatori (squib), i sensori di impatto e il volante con clock spring. È un sistema ad alta sicurezza: prima di intervenire si deve sempre disconnettere la batteria e attendere almeno 30 secondi per scaricare i condensatori. Con lo scanner si leggono i codici DTC che indicano il componente difettoso.",
    deepen:
      "La resistenza dei detonatori deve essere verificata solo con multimetro specifico SRS (max 2 mA) per evitare attivazioni accidentali. I codici B0000–B0999 sono tipici dei sistemi SRS e identificano circuiti aperti, cortocircuiti o detonatori fuori tolleranza. Il clock spring (spirale contatto) è il componente più frequentemente difettoso e causa codice di resistenza anomala del detonatore volante.",
    studyTips:
      "Studia le procedure di sicurezza obbligatorie prima di qualsiasi intervento sul sistema SRS. Esercitati a leggere e interpretare i codici DTC SRS con diversi scanner (EOBD generico vs. scanner costruttore). Impara a misurare la resistenza del detonatore con il multimetro specifico e i valori limite per i detonatori più comuni (1,7–3,3 Ω).",
  },
  "dm-37": {
    explain:
      "La diagnosi del climatizzatore verifica il compressore, il condensatore, l'evaporatore, la valvola di espansione e i sensori di pressione e temperatura. Con il manifold gauge si misura la pressione sul lato bassa e alta del circuito per confrontarla con i valori nominali del refrigerante utilizzato (R134a o R1234yf). Un sistema scarico di gas causa scarso raffrescamento e può danneggiare il compressore per lubrificazione insufficiente.",
    deepen:
      "Il refrigerante R1234yf è obbligatorio per le auto prodotte dopo il 2017 e richiede attrezzatura specifica non intercambiabile con quella per R134a. La stazione di ricarica automatica recupera, ricicla e ricarica con la quantità esatta indicata dal costruttore. Il test di tenuta si effettua con il rilevatore di gas refrigerante attorno a tutti i giunti e guarnizioni del circuito.",
    studyTips:
      "Studia la curva pressione/temperatura per R134a e R1234yf e impara a interpretare le letture del manifold. Esercitati con la stazione di ricarica automatica seguendo le procedure del costruttore. Memorizza le differenze operative e di sicurezza tra i due refrigeranti, inclusi i DPI necessari per l'R1234yf (leggermente infiammabile).",
  },
  "dm-38": {
    explain:
      "La diagnosi del sistema di illuminazione verifica il corretto funzionamento di fari, fanali, indicatori di direzione e luci interne. Con il multimetro si controlla la tensione ai connettori delle lampadine e la continuità dei fusibili e dei relay. I sistemi moderni con controllo centralizzato (BCM) richiedono lo scanner per leggere i codici guasto e controllare gli attuatori.",
    deepen:
      "I sistemi Full LED e Matrix LED utilizzano driver elettronici dedicati che possono generare codici DTC specifici in caso di lampadina bruciata o driver difettoso. La diagnosi dei fari adattativi include la verifica del motore di regolazione verticale e del sensore di assetto (accelerometro). Il test della centralina luci (BCM) prevede l'attivazione degli attuatori dalla funzione di test attuatori dello scanner.",
    studyTips:
      "Crea uno schema del circuito di illuminazione con fusibili, relay, BCM e carichi. Esercitati a diagnosticare un guasto simulato partendo dalla spia e seguendo l'albero decisionale (potenza al connettore → massa → lampada). Studia le differenze di diagnosi tra sistemi tradizionali a fusibili e sistemi con modulo luci programmabile.",
  },
  "dm-39": {
    explain:
      "La diagnosi delle batterie ad alta tensione (HV) riguarda i veicoli ibridi ed elettrici con tensioni che superano i 400V DC. La misurazione dell'isolamento con megaohmetro verifica che non vi siano dispersioni verso la carrozzeria (valore minimo 500 kΩ/V). Ogni intervento su questi sistemi richiede guanti isolanti categoria III, tappetini isolanti e la procedura di disattivazione del circuito HV.",
    deepen:
      "La diagnosi avanzata della batteria HV include la verifica del bilanciamento delle celle tramite lo scanner costruttore: ogni cella deve avere una tensione simile alle altre (tolleranza ±50 mV). Il Battery Management System (BMS) registra la storia termica e i cicli di carica della batteria. Il test di capacità reale (SOH – State of Health) confronta la capacità misurata con quella nominale e indica il grado di degrado.",
    studyTips:
      "Studia e memorizza le procedure di sicurezza HV obbligatorie (DPI, segnaletica, procedure di lock-out). Esercitati con il megaohmetro su circuiti a bassa tensione prima di approcciare i sistemi HV reali. Crea una checklist di sicurezza pre-intervento da seguire ogni volta che si lavora su un veicolo ibrido o elettrico.",
  },
  "dm-40": {
    explain:
      "La diagnosi dei veicoli ibridi integra la diagnosi del motore termico con quella del sistema elettrico ad alta tensione e della trasmissione ibrida. Lo scanner costruttore permette di monitorare i flussi di energia, la carica della batteria HV (SOC) e il funzionamento della gestione ibrida. Anomalie tipiche includono il passaggio forzato in modalità termico e la spia HV accesa.",
    deepen:
      "I veicoli ibridi utilizzano diversi livelli di ibridizzazione (mild, full, plug-in) con architetture diverse (serie, parallelo, misto). La diagnosi del sistema di trazione elettrica include la verifica degli inverter, dei motori/generatori e del cablaggio HV arancione. Il test della valvola EGR e del sistema Atkinson (ciclo a valvola di aspirazione ritardata) è specifico per i motori termici ottimizzati per l'uso ibrido.",
    studyTips:
      "Studia l'architettura specifica del veicolo ibrido su cui lavori (Toyota THS, Honda IMA, PSA e-HDi, ecc.). Esercitati a leggere i parametri live del sistema ibrido: SOC batteria, potenza motore elettrico/generatore, modalità di guida. Crea uno schema del flusso di energia in modalità EV, ibrida e di rigenerazione.",
  },
  "dm-41": {
    explain:
      "La diagnosi dei veicoli elettrici riguarda la batteria HV, l'inverter, il motore elettrico, il sistema di ricarica e il BMS. Tramite lo scanner costruttore si monitorano la tensione delle celle, la temperatura della batteria e l'efficienza dell'inverter. I guasti più comuni sono la riduzione dell'autonomia (degrado batteria) e i problemi di ricarica (EVSE, OBC, cablaggio).",
    deepen:
      "Il test di isolamento del circuito HV deve essere eseguito ogni volta che si sospetta una dispersione: il veicolo stesso segnala la perdita di isolamento con una spia dedicata. La diagnosi del sistema di ricarica include la verifica della comunicazione tra il veicolo e la stazione di ricarica tramite il protocollo PLC (ISO 15118 per la ricarica in corrente continua). L'analisi dell'IMD (Isolation Monitoring Device) indica la resistenza di isolamento in tempo reale.",
    studyTips:
      "Studia la topologia del circuito HV di un veicolo elettrico specifico (es. Nissan Leaf, Tesla Model 3, Renault Zoe). Esercitati a usare lo scanner costruttore per visualizzare lo stato del BMS e le tensioni delle singole celle. Impara le norme di sicurezza specifiche per i veicoli elettrici (CEI EN 50110, PAS 1899) e le procedure di emergenza.",
  },
  "dm-42": {
    explain:
      "Il test di compressione del motore misura la pressione massima raggiunta in ogni cilindro durante la fase di compressione, indicando lo stato di usura di fasce, valvole e guarnizioni. Si effettua a motore caldo, con candele rimosse e acceleratore a fondo corsa, usando un compressiometro inserito nel foro candela. Valori inferiori al 10% rispetto al cilindro migliore indicano un problema specifico.",
    deepen:
      "Il test di compressione umido (con aggiunta di olio nel cilindro) distingue l'usura delle fasce (miglioramento con olio) dai problemi alle valvole (nessun miglioramento). Per i motori Diesel si usa un compressiometro specifico con range fino a 40 bar. Il test di tenuta cilindri (leak-down test) con aria compressa è più preciso e identifica esattamente dove avviene la perdita (carburatore, scarico, Carter).",
    studyTips:
      "Esercitati a eseguire il test di compressione completo su un motore reale, rispettando tutte le procedure. Studia i valori di compressione nominali per diversi tipi di motore (benzina 10–14 bar, Diesel 28–40 bar). Impara a interpretare i risultati combinati del test umido/asciutto per formulare una diagnosi precisa.",
  },
  "dm-43": {
    explain:
      "Il test della tenuta dei gas di testa verifica l'integrità della guarnizione testata e la planarità della testata del motore. Si effettua con un kit specifico che introduce gas tracciante (azoto o aria) nel circuito di raffreddamento e verifica se penetra nei cilindri, o viceversa. Un altro metodo è il test con la sonda per gas combusti nel liquido di raffreddamento (colore giallo-verde indica positività).",
    deepen:
      "Una guarnizione testata bruciata può causare perdita di liquido di raffreddamento nell'olio (emulsione biancastra sull'astina livello olio), gas nel circuito di raffreddamento o perdita di compressione tra cilindri adiacenti. La verifica della planarità della testata con il piano di riscontro e lo spessimetro deve rientrare nella tolleranza costruttore (generalmente ≤0,05 mm). La rettifica della testata è necessaria se la deformazione supera questo valore.",
    studyTips:
      "Studia le cause principali di rottura della guarnizione testata (surriscaldamento, cavitazione, montaggio errato) per prevenirle. Esercitati a misurare la planarità della testata con il piano di riscontro e lo spessimetro. Impara le coppie di serraggio delle viti testata e la sequenza di montaggio per diversi motori.",
  },
  "dm-44": {
    explain:
      "La misurazione della pressione dell'olio verifica che il circuito di lubrificazione funzioni correttamente e che la pompa olio garantisca la pressione adeguata. Si effettua collegando un manometro al posto del pressostato olio e misurando a motore caldo a diversi regimi. Valori tipici: 0,5–1 bar al minimo, 3–5 bar a 2000–3000 giri.",
    deepen:
      "Una pressione olio bassa può dipendere dall'usura della pompa, dall'olio troppo caldo/diluito, dai cojinetti usurati o da un filtro intasato. La luce spia olio si accende tipicamente sotto 0,3–0,5 bar. Il test con manometro è fondamentale perché il pressostato originale si attiva solo a pressioni molto basse e non rileva problemi intermedi.",
    studyTips:
      "Studia il circuito di lubrificazione motore e individua i punti di misurazione della pressione. Memorizza i valori di pressione olio normali a diversi regimi e temperature per poterli confrontare con le misurazioni. Esercitati a sostituire il pressostato olio e a collegare il manometro diagnostico in modo sicuro.",
  },
  "dm-45": {
    explain:
      "La misurazione della pressione del carburante verifica che la pompa benzina, il regolatore di pressione e le tubazioni forniscano la pressione corretta agli iniettori. Si collega un manometro specifico tra la pompa e il rail e si misura a motore acceso e a regime. Valori tipici per il PFI: 2,5–3,5 bar; per il GDI lato bassa pressione: 5–7 bar.",
    deepen:
      "Il test statico (pompa accesa, motore spento) verifica la pressione massima della pompa. Il test dinamico (motore acceso) verifica la pressione con gli iniettori aperti. Il test di tenuta (motore spento, pressione residua) verifica che la valvola antiritorno della pompa e gli iniettori non perdano. Una caduta rapida di pressione indica perdita agli iniettori o alla valvola.",
    studyTips:
      "Impara a collegare il manometro al rail carburante rispettando le norme di sicurezza (carburante a pressione). Studia i tre test di pressione carburante (statico, dinamico, tenuta) e i relativi valori limite. Esercitati a diagnosticare un caso di pressione bassa determinando se il problema è nella pompa, nel filtro o nel regolatore di pressione.",
  },
  "dm-46": {
    explain:
      "L'analisi dei gas di scarico con opacimetro e analizzatore misura le emissioni inquinanti del motore per verificare la conformità alle normative e diagnosticare problemi di combustione. L'analizzatore misura CO, HC, CO2 e O2 nei motori benzina; l'opacimetro misura l'opacità del fumo nei motori Diesel. Questi strumenti sono obbligatori per la revisione periodica dei veicoli.",
    deepen:
      "Un valore CO elevato indica miscela ricca (lambda < 1), mentre HC alto indica mancata combustione (cortocircuito accensione, valvola aspirazione non a tenuta). Nei Diesel, un valore di opacità superiore al limite (es. 1,5 m⁻¹) indica iniettori sporchi, DPF danneggiato o turbocompressore che consuma olio. La prova si esegue a motore caldo (temperatura > 80°C) e con sonda inserita nel tubo di scarico a fondo corsa.",
    studyTips:
      "Studia i limiti di emissione per le revisioni periodiche previsti dalla normativa italiana (circolare MIT) per benzina e Diesel. Esercitati a interpretare i risultati dell'analizzatore: quali valori indicano miscela ricca, magra, accensione mancata o catalizzatore inefficiente. Crea una tabella diagnostica che colleghi i valori anomali dei gas alle possibili cause.",
  },
  "dm-47": {
    explain:
      "Il bilanciamento dei corpi farfallati (throttle body) nei motori multipoint verifica che ogni corpo eroghi la stessa portata d'aria al cilindro corrispondente. Nei motori con corpi individuali (es. moto, alcune sportive) si usa un vacuometro multiplo che misura la depressione nel collettore di ogni cilindro a regime stazionario. Il bilanciamento si esegue ruotando le viti di registro di ogni corpo papillon.",
    deepen:
      "Il bilanciamento è richiesto dopo la sostituzione o pulizia dei corpi papillon e dopo interventi sulla testata. Una differenza di depressione superiore a 1–2 cmHg tra i cilindri causa vibrazioni al minimo e consumo irregolare. La procedura corretta prevede: riscaldamento motore, fissaggio regime a 1000–1200 giri, lettura vacuometro per ogni cilindro, regolazione con vite di registro.",
    studyTips:
      "Studia il principio di funzionamento del vacuometro multiplo e come collegarlo correttamente ai corpi papillon. Esercitati sulla procedura di bilanciamento su un motore con corpi individuali, controllando la progressione delle regolazioni. Memorizza i valori tipici di depressione al minimo (15–20 inHg, circa 50–70 kPa) e i limiti di variazione accettabile.",
  },
  "dm-48": {
    explain:
      "La procedura di adattamento delle centraline (coding/adaptation) è necessaria dopo la sostituzione di componenti come centraline motore, cambio automatico, sterzo elettrico o sensori rilevanti. Tramite lo scanner costruttore si esegue il coding della nuova unità per abbinarla al veicolo specifico e si effettuano le procedure di apprendimento (idle learning, throttle stop, ecc.). Senza adattamento, il componente potrebbe non funzionare correttamente.",
    deepen:
      "Il coding SCN (Software Calibration Number) è richiesto per le centraline BMW, mentre Volkswagen/Audi usano il coding a byte e la codifica long coding. Le procedure di adattamento includono: adattamento posizione farfalla, apprendimento attuatori cambio, calibrazione angolo sterzo e reset integrale freni elettrici. Alcune funzioni richiedono l'uso del tester ufficiale del costruttore (ODIS, ISTA, IDS, GDS).",
    studyTips:
      "Studia le procedure di adattamento specifiche per i marchi più comuni (VAG, BMW, FCA, PSA) e i relativi tool necessari. Esercitati con lo scanner a eseguire una procedura di adattamento completa (es. adattamento posizione farfalla VAG). Crea una checklist degli adattamenti necessari per ogni tipo di sostituzione componente.",
  },
  "dm-49": {
    explain:
      "Il reset delle spie di servizio (service reset) cancella il promemoria di manutenzione che appare sul cruscotto dopo il raggiungimento dell'intervallo di tagliando. Si effettua con lo scanner oppure, su molti veicoli, con una procedura manuale (combinazione di tasti sul cruscotto). È fondamentale eseguirlo dopo ogni tagliando per evitare confusione al cliente.",
    deepen:
      "I sistemi di service reminder moderni sono adattativi: calcolano l'intervallo in base al tipo di utilizzo (Service Interval Reset Flexible, es. BMW CBS, VAG LongLife). Il reset con scanner permette di selezionare quali voci di servizio resettare (olio, filtro, freni, liquido raffreddamento, ecc.). Alcuni veicoli richiedono anche l'inserimento della data di prossimo tagliando nel sistema.",
    studyTips:
      "Studia le procedure di reset manuale (senza scanner) per i veicoli più comuni (Fiat, Ford, Opel, VW, BMW). Esercitati con lo scanner a eseguire un service reset selettivo, resettando solo le voci pertinenti all'intervento eseguito. Crea un'agenda con le procedure di reset per i modelli più frequenti in officina.",
  },
  "dm-50": {
    explain:
      "La sostituzione della frizione riguarda il disco frizione, il disco spingidisco (pressure plate) e il cuscinetto reggispinta. L'operazione richiede la rimozione del cambio e, per garantire il centraggio del disco, l'uso dell'apposito mandrino di centraggio. Una frizione usurata si manifesta con slittamento, odore di bruciato e difficoltà nell'innesto delle marce.",
    deepen:
      "Prima della sostituzione è necessario verificare le condizioni del volano motore: graffi, ovalizzazione o zone d'urto richiedono la rettifica o la sostituzione. Per i veicoli con volano bimassa (DMF), è consigliata la sostituzione contemporanea del volano se ha più di 100.000 km. Il gioco del pedale frizione va regolato dopo il montaggio secondo le specifiche del costruttore.",
    studyTips:
      "Studia la sequenza di rimozione cambio per almeno due veicoli diversi (es. trazione anteriore e posteriore). Esercitati a usare il mandrino di centraggio disco frizione e verifica l'allineamento prima del serraggio. Impara a riconoscere il ciclo di vita della frizione (scivolamento, ceramizzazione, rottura a molla) e le relative cause.",
  },
  "dm-51": {
    explain:
      "La revisione del cambio manuale prevede la disassemblaggio, l'ispezione dei sincronizzatori, degli ingranaggi, dei cuscinetti e dei selettori, la sostituzione dei componenti usurati e il rimontaggio con le coppie di serraggio corrette. I sintomi di un cambio usurato includono difficoltà di innesto, salto di marcia e rumorosità in specifiche marce. L'operazione richiede attrezzatura specifica e un banco di lavoro adeguato.",
    deepen:
      "I sincronizzatori sono il componente più soggetto a usura: si verifica il loro spessore con il micrometro e la tolleranza assiale con spessimetro. La gestione degli anelli di tenuta (oil seal) dei semiassi e dell'albero primario è critica per evitare perdite d'olio dopo la revisione. Il liquido cambio (MTF – Manual Transmission Fluid) deve essere sostituito con la viscosità corretta (spesso 75W-80 o 75W-90).",
    studyTips:
      "Studia la costruzione interna di un cambio manuale a 5 marce e identifica tutti i componenti su un schema esploso. Esercitati a smontare e rimontare un sincronizzatore, verificandone l'usura con gli strumenti di misura. Crea una lista di controllo per la revisione del cambio con i valori limite di usura per ogni componente.",
  },
  "dm-52": {
    explain:
      "La sostituzione del liquido del cambio automatico è una manutenzione fondamentale spesso trascurata che previene guasti costosi alla trasmissione. Il liquido ATF (Automatic Transmission Fluid) degrada nel tempo perdendo le sue proprietà lubrificanti e antifrizione, causando slittamento e irregolarità nel cambio marcia. La procedura corretta prevede lo scarico del serbatoio, la sostituzione del filtro interno e il riempimento con il tipo esatto di ATF specificato.",
    deepen:
      "Utilizzare il tipo sbagliato di ATF può danneggiare le frizioni interne del cambio: ogni costruttore specifica il tipo (es. Dexron III, Mercon V, ZF Lifeguard 6/8, VW G 052 990). La macchina di sostituzione ATF in circuito chiuso sostituisce fino al 90% del liquido totale, rispetto al solo 40–50% del cambio tradizionale. Dopo la sostituzione è necessaria la procedura di adattamento del cambio con lo scanner.",
    studyTips:
      "Studia le specifiche ATF per i cambi automatici più comuni (ZF, Aisin, GM Hydra-Matic) e le conseguenze dell'uso del tipo sbagliato. Esercitati a identificare il tipo di ATF corretto dalla documentazione tecnica e dall'etichetta del veicolo. Impara la procedura di adattamento cambio automatico con lo scanner dopo la sostituzione.",
  },
  "dm-53": {
    explain:
      "La sostituzione dei freni anteriori prevede il cambio delle pastiglie e, quando necessario, dei dischi freno dell'assale anteriore. Si inizia con il montaggio del freno su un supporto, si allenta il dado mozzo se necessario, si rimuove la pinza e le pastiglie, si misura lo spessore del disco e lo si sostituisce se fuori tolleranza. Le pastiglie nuove richiedono il rientro dello stantuffo della pinza con l'apposita chiave.",
    deepen:
      "Lo spessore minimo del disco freno è marcato sul disco stesso e indicato nelle specifiche del costruttore; i dischi usurati al di sotto di questo valore devono essere sostituiti per garantire la sicurezza. Il rodaggio delle pastiglie nuove prevede 6–10 frenate progressive da 80 a 10 km/h senza fermarsi, per trasferire il materiale attritante sul disco. Dopo la sostituzione si deve sempre riazionare il freno a pedale prima di muovere il veicolo.",
    studyTips:
      "Studia i tipi di materiale delle pastiglie (NAO, semi-metalliche, ceramiche) e le loro caratteristiche di attrito e rumorosità. Esercitati a misurare lo spessore del disco con il micrometro e confrontarlo con il valore minimo consentito. Impara la procedura di rientro dello stantuffo per pinze con freno a mano integrato (necessita rotazione durante il rientro).",
  },
  "dm-54": {
    explain:
      "La sostituzione dei freni posteriori è simile all'anteriore ma spesso include il freno a mano integrato nella pinza o nei tamburi. Per i veicoli con freno a mano elettrico (EPB), è obbligatoria la procedura di retrazione dello stantuffo tramite scanner prima di smontare la pinza. I tamburi posteriori richiedono la regolazione del gioco ganasce dopo il montaggio.",
    deepen:
      "Il freno a mano elettrico (EPB) blocca meccanicamente le pinze posteriori e richiede la modalità service (apertura pinze) attivabile solo con lo scanner costruttore o EOBD compatibile. La sostituzione delle ganasce del tamburo include la pulizia del piatto portagonasce, la lubrificazione dei punti di scorrimento con grasso al rame e la verifica del cilindretto freno (eventuali perdite di liquido). Il correttore di frenata posteriore va verificato dopo la sostituzione.",
    studyTips:
      "Studia le differenze di procedura tra freni posteriori a disco con EPB, a disco con cavo meccanico e a tamburo. Esercitati a fare la procedura EPB con lo scanner (retrazione e attivazione dopo il montaggio). Impara la regolazione del freno a tamburo con la ruota in piano per garantire il corretto gioco ganascia-tamburo.",
  },
  "dm-55": {
    explain:
      "La rettifica dei dischi freno è un'operazione di tornitura che riporta la superficie del disco alla planarità originale, eliminando le rigature profonde e l'ovalizzazione. Si effettua con un tornio specifico per freni, montato direttamente sul mozzo del veicolo oppure su banco. La rettifica è possibile solo se lo spessore del disco è sufficiente a garantire il minimo consentito dopo l'asportazione di materiale.",
    deepen:
      "Il limite di runout (deformazione laterale) del disco freno non deve superare 0,07–0,10 mm misurato con il comparatore a 10 mm dal bordo esterno. L'oscillazione del disco causa vibrazione al pedale del freno (slittamento) e richiede la rettifica o la sostituzione. I dischi autoventilati con ventilazione interna devono essere rettificati in coppia per mantenere il bilanciamento termico.",
    studyTips:
      "Studia il funzionamento del tornio on-car per la rettifica dischi e le procedure di montaggio sull'assale. Esercitati a misurare il runout del disco con il comparatore e valuta se è necessaria la rettifica o la sostituzione. Impara a calcolare lo spessore minimo post-rettifica confrontando lo spessore attuale con il minimo consentito e il materiale da asportare.",
  },
  "dm-56": {
    explain:
      "La revisione delle pinze freno prevede il completo smontaggio, la pulizia, l'ispezione dello stantuffo e del corpo pinza, la sostituzione delle guarnizioni e il rimontaggio. Uno stantuffo bloccato causa usura asimmetrica delle pastiglie, surriscaldamento e riduzione dell'efficienza frenante. Il kit di revisione include le guarnizioni di tenuta, la soffietta antiporcizia e il grasso specifico.",
    deepen:
      "La pulizia interna della pinza richiede l'uso di liquido freni (DOT) o di un detergente specifico senza petrolio. Lo stantuffo deve scorrere uniformemente e senza gioco laterale nel corpo pinza; un'ossidazione superficiale può essere rimossa con carta abrasiva fine. Il test di tenuta dopo il rimontaggio prevede la pressurizzazione con la pompa freni e la verifica di assenza perdite per almeno 5 minuti.",
    studyTips:
      "Studia la costruzione delle pinze a stantuffo singolo e multiplo e le relative procedure di revisione. Esercitati a smontare, pulire e rimontare una pinza freno usando il kit di revisione originale. Impara a riconoscere una pinza non revisionabile (corpo corroso, stantuffo rigato) da una revisionabile.",
  },
  "dm-57": {
    explain:
      "La sostituzione dei cuscinetti ruota è necessaria quando si avverte un rumore di ronzio crescente con la velocità o un gioco laterale alla ruota. I cuscinetti moderni sono spesso integrati nel mozzo (unit bearing) e si sostituiscono come gruppo unico. La procedura richiede la pressatura del cuscinetto o del gruppo mozzo con apposito kit di estrattori e pressini.",
    deepen:
      "Il cuscinetto con sensore ABS integrato (cuscinetto attivo) contiene gli anelli magnetici per il sensore di velocità ruota e non può essere invertito durante il montaggio. Dopo la sostituzione è necessario verificare l'assenza di gioco ruota con la ruota sollevata (gioco assiale e radiale max 0,05 mm). La coppia di serraggio del dado mozzo è critica: valori tipici sono 200–350 Nm con dado nuovo a perdere.",
    studyTips:
      "Studia i diversi tipi di cuscinetti ruota (con e senza mozzo integrato, con e senza sensore ABS) e le relative procedure di montaggio. Esercitati a usare il kit di estrattori e pressini per la sostituzione di un cuscinetto senza mozzo integrato. Impara a verificare il corretto montaggio del cuscinetto con sensore ABS (orientamento anello magnetico) con un magnete di test.",
  },
  "dm-58": {
    explain:
      "La sostituzione della cinghia di distribuzione è una manutenzione a chilometraggio/tempo fisso (es. ogni 90.000–120.000 km) fondamentale per evitare la rottura, che causerebbe la collisione tra valvole e pistoni in un motore interferente. Il kit include la cinghia, il tendicinghia e le pulegge di rinvio; è consigliabile sostituire anche la pompa dell'acqua se azionata dalla stessa cinghia. La procedura richiede la corretta impostazione della fasatura motore.",
    deepen:
      "La fasatura motore si imposta bloccando l'albero a camme e l'albero a gomiti nelle posizioni di riferimento con i perni di fasatura specifici del costruttore. Una fasatura errata causa perdita di potenza, mancata avviamento o, nei motori interferenti, danno alle valvole. Dopo il montaggio è necessario ruotare il motore manualmente di almeno due giri e ricontrollare che i riferimenti di fasatura coincidano prima di avviare.",
    studyTips:
      "Studia la procedura di sostituzione cinghia distribuzione per almeno un motore specifico, seguendo la documentazione tecnica. Esercitati a trovare e utilizzare i perni di fasatura costruttore su un motore smontato o in simulazione. Memorizza i principi per distinguere motori interferenti da non interferenti e le conseguenze di una rottura cinghia in entrambi i casi.",
  },
  "dm-59": {
    explain:
      "La sostituzione della catena di distribuzione si esegue quando la catena risulta allungata oltre i limiti consentiti, causando rumore al freddo (crepitio) o errori di fasatura (codici DTC P0016/P0017). Il kit include la catena, le guide, i tenditendicatena idraulici e le ruote dentate. La procedura è più laboriosa della cinghia e richiede spesso la rimozione del carter anteriore.",
    deepen:
      "La catena si allunga progressivamente per l'usura delle maglie; lo scanner registra il valore di anticipo/ritardo dell'albero a camme come indicatore indiretto dell'allungamento. Il tendicatena idraulico deve essere bloccato durante il montaggio e sbloccato solo a olio circolante. In alcuni motori (BMW, Ford Ecoboost) la catena si sostituisce da parte posteriore del motore, richiedendo operazioni molto più complesse.",
    studyTips:
      "Studia la costruzione del sistema di distribuzione a catena e identifica i componenti da sostituire (catena, guide, tendicatena, ruote dentate). Esercitati a leggere i codici DTC P0016/P0017 e a correlare i valori di avanzamento/ritardo camme con l'usura della catena. Impara le differenze di procedura tra catena singola e doppia, e tra accesso frontale e posteriore.",
  },
  "dm-60": {
    explain:
      "La sostituzione delle candele di accensione è una manutenzione ordinaria che garantisce una combustione efficiente e avviamenti regolari. Le candele si sostituiscono all'intervallo indicato dal costruttore (es. ogni 30.000 km per candele standard, ogni 100.000 km per quelle iridio/platino). Prima di smontarle, si pulisce l'area intorno alla sede per evitare la caduta di sporco nel cilindro.",
    deepen:
      "Il valore del gap (distanza interelettrodica) deve essere verificato con il calibro a sfere e impostato secondo le specifiche del costruttore (tipicamente 0,7–1,1 mm). Una candela con elettrodo bruciato o depositi neri indica problemi di combustione (miscela ricca, olio nel cilindro). La coppia di serraggio deve rispettare il valore costruttore (tipicamente 20–30 Nm) per evitare di rompere il filetto della testata in alluminio.",
    studyTips:
      'Studia i tipi di candele (monometallica, bimetallica, iridio, platino) e le differenze di prestazione e durata. Esercitati a misurare e regolare il gap con il calibro a sfere prima del montaggio. Impara a "leggere" una candela smontata: il colore e i depositi indicano le condizioni di combustione del motore.',
  },
  "dm-61": {
    explain:
      "La sostituzione degli iniettori Diesel common rail è necessaria quando gli iniettori non garantiscono più la portata e i tempi di iniezione corretti, causando fumosità, mancanza di potenza o rumorosità. La procedura include la rimozione del rail, la disconnessione dei tubi alta pressione e la sfilatura dell'iniettore con estrattore dedicato. Ogni iniettore nuovo va codificato nella centralina con i codici IMA o C2I incisi sul corpo.",
    deepen:
      "Il torque di serraggio dell'iniettore è critico: un iniettore troppo stretto può gripparsi nella sede, uno troppo lento può perdere gas combusti. La sostituzione include sempre la pulizia della sede con fresa specifica e la verifica della profondità di affondamento. I tubi alta pressione devono essere sostituiti ogni volta che vengono smontati (sono a perdere per deformazione del raccordo).",
    studyTips:
      "Studia il processo di codifica iniettori (IMA, C2I, HEX code) e come inserire il codice nella centralina con lo scanner. Esercitati a usare l'estrattore a vite per iniettori incrostati e la fresa per la pulizia delle sedi. Impara a riconoscere iniettori con perdite (fuliggine attorno all'iniettore, odore di Diesel) e a quantificare il ritorno con le provette.",
  },
  "dm-62": {
    explain:
      "La pulizia degli iniettori benzina si effettua quando il veicolo mostra mancanze di potenza, consumi elevati o irregolarità al minimo causate da orifizi degli iniettori parzialmente ostruiti. Si può effettuare on-car collegando l'apposita stazione di pulizia al rail, oppure off-car con banco ultrasonico. La pulizia on-car usa un solvente specifico che circola in pressione attraverso gli iniettori con il motore acceso.",
    deepen:
      "Il banco di pulizia e verifica iniettori misura la portata, la nebulizzazione e la simmetria del getto per ogni iniettore prima e dopo la pulizia. Un iniettore che perde con l'ago chiuso causa arricchimento miscela, odore di benzina nell'olio e difficoltà di avviamento. La pulizia con ultrasuoni è efficace su depositi carboniosi duri che resistono al solvente liquido.",
    studyTips:
      "Studia il funzionamento del banco iniettori (portata, bilanciamento, perdita statica) e i valori limite di accettabilità. Esercitati con la stazione di pulizia on-car su un motore benzina reale, seguendo le istruzioni del produttore del solvente. Impara a valutare se un iniettore è revisionabile (pulizia) o da sostituire (portata fuori limite, perdita non risolvibile).",
  },
  "dm-63": {
    explain:
      "La sostituzione del filtro antiparticolato (DPF – Diesel Particulate Filter) è necessaria quando il filtro è intasato permanentemente e non risponde più alle rigenerazioni, causando accensione della spia DPF e riduzione di potenza. La procedura include la rimozione del DPF, il montaggio del filtro nuovo e la codifica/adattamento nella centralina motore. L'intervallo di sostituzione dipende dall'uso del veicolo (tipicamente 150.000–200.000 km).",
    deepen:
      "Il DPF trattiene le particelle di fuliggine e le brucia durante le rigenerazioni attive (iniezione post a temperature superiori a 600°C). Un DPF saturo di cenere (ash) non si rigenerava con la sola rigenerazione: la cenere deriva dall'olio e non brucia. La verifica della saturazione si esegue pesando il filtro (confronto con peso nuovo + peso cenere stimata) o con la lettura della contropressione differenziale.",
    studyTips:
      "Studia il ciclo di vita del DPF: carico di fuliggine, rigenerazione passiva, rigenerazione attiva e saturazione da cenere. Esercitati a leggere i parametri DPF con lo scanner (contropressione, temperatura in/out, carico stimato, numero rigenerazioni). Impara le procedure di adattamento DPF nuovo nella centralina per i principali marchi.",
  },
  "dm-64": {
    explain:
      "La rigenerazione del DPF è il processo di bruciatura del particolato accumulato nel filtro antiparticolato, che avviene automaticamente o viene forzata tramite scanner. La rigenerazione forzata (statica o in moto) è necessaria quando il veicolo non riesce a completare la rigenerazione automatica a causa di percorsi prevalentemente urbani. Richiede che il motore raggiunga la temperatura operativa e che il livello di fuliggine non superi il limite di sicurezza.",
    deepen:
      "La rigenerazione forzata in officina avviene mantenendo il regime a circa 2000–2500 giri per 20–30 minuti, con temperature al DPF che superano i 600°C. Prima di avviare la rigenerazione, è necessario verificare i prerequisiti: nessun guasto attivo, livello olio corretto, temperatura motore a regime, parcheggio all'esterno (temperatura molto elevata). Dopo la rigenerazione si verifica il livello di fuliggine che deve essere vicino a zero.",
    studyTips:
      "Studia la differenza tra rigenerazione passiva (automatica in marcia), attiva (forzata dalla centralina) e forzata (tramite scanner in officina). Esercitati a eseguire la procedura di rigenerazione forzata con lo scanner su un veicolo Diesel, rispettando tutti i prerequisiti. Impara a interpretare i parametri DPF prima e dopo la rigenerazione per verificarne l'efficacia.",
  },
  "dm-65": {
    explain:
      "La sostituzione dell'EGR (Exhaust Gas Recirculation) è necessaria quando la valvola è incrostata di carbonio al punto da non aprirsi/chiudersi correttamente, causando codici DTC P0400–P0409 e consumo elevato. La pulizia con spray decarbonizzante è spesso possibile e meno costosa della sostituzione. La nuova valvola EGR richiede la calibrazione con lo scanner dopo il montaggio.",
    deepen:
      "Il sistema EGR riduce la formazione di NOx reimmettendo parte dei gas di scarico nel collettore di aspirazione, abbassando la temperatura di combustione. L'EGR di tipo liquido (cooled EGR) ha un raffreddatore acqua/gas che può incrostarsi di depositi e perdere efficienza. La diagnosi include la verifica del movimento della valvola (attuazione dal live data) e la misura della differenza di pressione con il motore acceso e EGR aperto/chiuso.",
    studyTips:
      "Studia il funzionamento del sistema EGR e le differenze tra EGR pneumatico, elettrico e a raffreddamento liquido. Esercitati a pulire una valvola EGR incrostata con spray specifico e a verificarne il funzionamento dopo la pulizia. Impara a eseguire la calibrazione EGR con lo scanner e a interpretare i parametri di apertura/chiusura.",
  },
  "dm-66": {
    explain:
      "La sostituzione dell'alternatore è necessaria quando il sistema di ricarica non mantiene la corretta tensione di batteria (13,8–14,4 V a motore caldo) causando scaricamento della batteria e spie spia. La procedura include la rimozione della cinghia accessori, la disconnessione dei cavi elettrici e il rimontaggio con la coppia di serraggio corretta. Alcuni alternatori intelligenti (smart charging) richiedono la codifica nella centralina.",
    deepen:
      "La verifica dell'alternatore include: misura della tensione di uscita (14–14,4 V al regime), misura della corrente di carica con il pinza amperometrica (50–80% della corrente nominale), test del diodo di isolamento (assenza di ondulazione CA in uscita CC). Gli alternatori con regolazione della tensione gestita dalla centralina BSI/BCM richiedono un adattamento dopo la sostituzione per comunicare la nuova calibrazione.",
    studyTips:
      "Studia il circuito di ricarica (alternatore, regolatore, batteria, centralina BSI) e i punti di misura per ogni componente. Esercitati a eseguire il test completo dell'alternatore con multimetro e pinza amperometrica su un veicolo reale. Impara la procedura di sostituzione cinghia accessori poly-V e il corretto montaggio del tendicinghia automatico.",
  },
  "dm-67": {
    explain:
      "La sostituzione del motorino di avviamento è necessaria quando il motore non si avvia e il motorino non gira (click singolo) oppure gira ma non trascina il motore. La verifica preliminare include la misura della tensione alla batteria, la prova del circuito di avviamento con multimetro e il test del solenoide. La procedura fisica richiede la rimozione del motorino con accesso spesso limitato dalla posizione nella campana frizione.",
    deepen:
      "Il circuito di avviamento include batteria, solenoide, contatti principali, motorino e massa. La caduta di tensione al solenoide non deve superare 0,3 V; una caduta maggiore indica connessioni ossidati o cavi insufficienti. Il motorino si può testare su banco con alimentazione diretta a 12V prima del rimontaggio. Il motorino con innesto Bendix deve essere verificato nel meccanismo di lancio (ruota libera).",
    studyTips:
      "Studia il circuito elettrico di avviamento dal punto di vista del flusso di corrente e individua ogni possibile punto di guasto. Esercitati a fare i test di caduta di tensione sui cavi del motorino con il multimetro in CC durante l'avviamento. Impara a riconoscere se il problema è al motorino stesso, al solenoide, ai cavi o alla batteria prima di procedere alla sostituzione.",
  },
  "dm-68": {
    explain:
      "La sostituzione delle sospensioni può riguardare ammortizzatori, molle, silent-block, bracci, barra stabilizzatrice e relativi leveraggi. Gli ammortizzatori usurati causano rimbalzo eccessivo e instabilità in curva; i silent-block deteriorati causano imprecisione dello sterzo e rumore. La procedura varia molto in base al tipo di sospensione (MacPherson, multilink, rigida) e al veicolo.",
    deepen:
      "Il test degli ammortizzatori si può effettuare con il tester a banco vibrante (BOGE, Bosch) che misura la percentuale di aderenza al suolo. La sostituzione degli ammortizzatori McPherson richiede la compressa a molla per smontare il gruppo e rimontare il nuovo ammortizzatore con la corretta precompressione. Dopo la sostituzione dei bracci di sospensione è obbligatoria la regolazione della geometria (convergenza, campanatura).",
    studyTips:
      "Studia i tipi di sospensioni e i componenti di ogni tipo, identificandoli su schemi esplosi di veicoli reali. Esercitati a usare la compressa a molla in sicurezza per la sostituzione di ammortizzatori MacPherson. Impara le misure di sicurezza necessarie durante il lavoro sulle sospensioni (veicolo su cavalletti, uso dei dispositivi di sicurezza).",
  },
  "dm-69": {
    explain:
      "La geometria computerizzata (assetto ruote) misura e corregge gli angoli di convergenza, campanatura, inclinazione del perno e avanzamento delle ruote tramite un banco di assetto computerizzato. Un assetto errato causa usura irregolare degli pneumatici, imprecisione dello sterzo e maggiori consumi. La regolazione è necessaria dopo la sostituzione di componenti del sistema sterzante o delle sospensioni.",
    deepen:
      "Il banco di assetto 3D utilizza telecamere o target ottici su ogni ruota per misurare simultaneamente tutti e 4 gli angoli di assetto. La convergenza totale anteriore tipica è -2/+2 mm (toe-in); la campanatura è -0,5°/+0,5° per la maggior parte delle vetture. Alcune geometrie speciali (ad es. bassa campanatura negativa per auto sportive) possono essere regolate solo su componenti con reggispinta regolabile.",
    studyTips:
      "Studia gli angoli di assetto (convergenza, campanatura, caster, KPI) e il loro effetto sul comportamento del veicolo e sull'usura degli pneumatici. Esercitati a usare un banco di assetto computerizzato, seguendo la procedura di calibrazione bersagli e lettura valori. Impara a identificare quale angolo è regolabile su un veicolo specifico e come intervenire (bussole eccentriche, spessori, reggispinta regolabile).",
  },
  "dm-70": {
    explain:
      "Il collaudo finale dopo la manutenzione è la fase conclusiva di ogni intervento che verifica il corretto funzionamento del veicolo e la qualità del lavoro eseguito. Include una prova su strada, la verifica di assenza perdite, la lettura dei parametri live con lo scanner e il reset di eventuali spie. È fondamentale per garantire la sicurezza del cliente e la reputazione dell'officina.",
    deepen:
      "Il collaudo strutturato prevede: verifica visiva del vano motore (connettori, tubi, coperchi), prova a freddo (avviamento, funzioni elettriche), riscaldamento (temperatura, pressione olio), prova su strada (frenata, sterzata, vibrazione, cambio marcia) e prova al banco (se necessario). La scheda di collaudo con risultati documentati è uno strumento professionale che tutela sia il cliente che l'officina. I parametri anomali devono essere comunicati al cliente con preventivo prima della consegna.",
    studyTips:
      "Studia la struttura di una scheda di collaudo professionale e impara a compilarla dopo ogni intervento. Esercitati a eseguire una prova su strada strutturata, verificando tutti i sistemi rilevanti per l'intervento appena eseguito. Crea una checklist di collaudo personalizzata per i tipi di intervento più frequenti in officina (tagliando, freni, distribuzione, sospensioni).",
  },
};

export default diagnostica31_70;
