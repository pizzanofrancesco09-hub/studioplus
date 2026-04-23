const elettrica31_70 = {
  "el-31": {
    explain:
      "Il transistor è un componente elettronico che può amplificare segnali o funzionare come interruttore. Il tipo NPN conduce quando la base riceve corrente positiva, il PNP quando riceve corrente negativa. Nei veicoli sono usati nelle ECU e nei circuiti di controllo.",
    deepen:
      "I transistor bipolari (BJT) sono stati sostituiti in molte applicazioni dai MOSFET, più efficienti per la commutazione. I transistor di potenza gestiscono le bobine di accensione e i motori. La corrente di base controlla una corrente di collettore molto più grande: questo è il principio dell'amplificazione.",
    studyTips:
      'Disegna i simboli di NPN e PNP e scrivi accanto le frecce di corrente. Ricorda la regola: NPN = "Non Porta Niente senza corrente di base". Esercitati a riconoscere i transistor sugli schemi elettrici dei manuali di officina.',
  },
  "el-32": {
    explain:
      "Il diodo è un componente che lascia passare la corrente in un solo verso, da anodo a catodo. I diodi raddrizzatori convertono la corrente alternata in continua (come nell'alternatore). I LED sono diodi che emettono luce quando attraversati da corrente.",
    deepen:
      "Il ponte di Wheatstone nell'alternatore usa 6 diodi per raddrizzare le tre fasi. I LED automotive sono più efficienti delle lampade alogene e durano tutta la vita del veicolo. La tensione di soglia di un diodo al silicio è circa 0,7V, quella di un LED varia dal colore.",
    studyTips:
      "Memorizza il simbolo del diodo: la freccia indica il verso del flusso di corrente convenzionale. Studia il circuito raddrizzatore a ponte dell'alternatore come esempio pratico. Associa ogni tipo di diodo alla sua applicazione: raddrizzatore → alternatore, LED → fanali, Zener → protezione tensione.",
  },
  "el-33": {
    explain:
      "Un circuito integrato (CI) contiene migliaia o milioni di componenti elettronici miniaturizzati su un unico chip di silicio. Può svolgere funzioni di amplificazione, logica, temporizzazione o elaborazione dati. Le ECU automobilistiche contengono numerosi circuiti integrati.",
    deepen:
      "I microprocessori sono circuiti integrati che eseguono istruzioni software. Gli ASIC sono CI progettati per uno scopo specifico, come il controllo dell'ABS. La produzione avviene in camere bianche con tecnologie fotolitografiche che incidono i transistor a scala nanometrica.",
    studyTips:
      "Studia le famiglie logiche TTL e CMOS per capire i livelli di tensione usati nelle ECU. Distingui tra CI analogici (amplificatori operazionali) e digitali (porte logiche). Usa i datasheet come riferimento: ogni CI ha una denominazione che ne identifica il tipo e i parametri.",
  },
  "el-34": {
    explain:
      "Un microcontrollore è un circuito integrato che contiene processore, memoria e periferiche di I/O su un unico chip. Arduino è usato in prototipi e didattica; le ECU usano microcontrollori industriali Renesas, Infineon o STMicroelectronics. Eseguono il software che gestisce motore, cambi, frenata e sicurezza.",
    deepen:
      "Le ECU moderne usano microcontrollori multicore a 32-bit con frequenze fino a 300 MHz. La memoria FLASH conserva il programma; la RAM contiene i dati temporanei. I canali ADC convertono i segnali analogici dei sensori in valori digitali elaborabili dal processore.",
    studyTips:
      "Con Arduino, realizza un progetto semplice: leggi un sensore di temperatura NTC e visualizza il valore sul monitor seriale. Studia lo schema a blocchi di una ECU: identifica CPU, memoria, ingressi analogici/digitali e uscite. Associa ogni periferica del microcontrollore a un sensore o attuatore reale del veicolo.",
  },
  "el-35": {
    explain:
      "I sensori NTC (Negative Temperature Coefficient) diminuiscono la propria resistenza all'aumentare della temperatura. I sensori PTC (Positive Temperature Coefficient) invece aumentano la resistenza con la temperatura. Sono usati per misurare temperatura del liquido di raffreddamento, aria aspirata e olio.",
    deepen:
      "La ECU misura la tensione ai capi del sensore NTC inserito in un partitore di tensione. Con la curva caratteristica del sensore, converte la tensione in gradi Celsius. I valori tipici vanno da 100kΩ a freddo fino a poche centinaia di ohm a motore caldo; un corto circuito dà una lettura di temperatura irrealisticamente alta.",
    studyTips:
      "Impara a misurare la resistenza di un NTC con il multimetro in diverse condizioni di temperatura. Traccia su carta il grafico resistenza/temperatura del sensore e ricorda i valori tipici. Ricorda che un NTC difettoso in cortocircuito fa arrivare il motore in temperatura di sicurezza o attiva la spia.",
  },
  "el-36": {
    explain:
      "I potenziometri sono sensori di posizione che variano la resistenza in base all'angolo o allo spostamento. Gli encoder invece generano impulsi digitali contando la rotazione. In auto sono usati per sensori pedale acceleratore, posizione farfalla e sterzo.",
    deepen:
      "I sensori pedale acceleratore moderni usano due potenziometri in parallelo come ridondanza di sicurezza: se le letture differiscono di oltre il 10% si genera un codice guasto. Gli encoder incrementali contano gli impulsi per rilevare posizione e velocità; quelli assoluti forniscono la posizione esatta anche dopo un'interruzione di corrente.",
    studyTips:
      "Misura con il multimetro la tensione di uscita di un sensore TPS mentre muovi manualmente la farfalla: il segnale deve salire linearmente da ~0,5V a ~4,5V. Verifica che i due segnali del sensore pedale acceleratore siano sempre l'uno il doppio dell'altro. Studia i codici DTC P0120-P0125 legati ai sensori di posizione farfalla.",
  },
  "el-37": {
    explain:
      "I sensori di pressione misurano la pressione di un fluido o gas e la convertono in un segnale elettrico. In auto misurano la pressione del collettore (MAP), dell'olio, del carburante, dei freni e dei pneumatici (TPMS). Il segnale è tipicamente in tensione analogica 0-5V o in frequenza.",
    deepen:
      "I sensori piezoresistivi usano un elemento sensibile che cambia resistenza sotto pressione. Il sensore MAP misura la depressione nel collettore per calcolare il carico motore. Il TPMS può essere diretto (sensore in ogni ruota con batteria propria) o indiretto (usa i sensori ABS per rilevare differenze di velocità di rotazione).",
    studyTips:
      "Studia il range di pressione di ciascun sensore: MAP da 20 a 105 kPa, pressione olio 1-5 bar. Misura il segnale del MAP in condizioni di ralenti (alta depressione) e a pieno carico (bassa depressione). Ricorda che un sensore di pressione olio difettoso può simulare mancanza di pressione e spegnere il motore.",
  },
  "el-38": {
    explain:
      "Il sensore lambda (o sensore di ossigeno) misura la quantità di ossigeno nei gas di scarico per determinare se la miscela è ricca o povera. La ECU usa questa informazione per correggere continuamente il dosaggio del carburante. È fondamentale per ridurre le emissioni e mantenere il catalizzatore efficiente.",
    deepen:
      "I sensori lambda a banda larga (wideband) forniscono un segnale lineare che indica l'esatto valore lambda, non solo ricco/povero. I sensori riscaldati (sensori HEGO) raggiungono la temperatura operativa (~350°C) in pochi secondi dal freddo. Il loop di correzione miscela può essere a breve termine (STFT) e lungo termine (LTFT): valori fuori range generano codici DTC.",
    studyTips:
      "Con lo scanner OBD, monitora i valori live del sensore lambda: 0,1V = miscela povera, 0,9V = miscela ricca, oscillazione rapida = normale. Impara a distinguere un sensore lento (invecchiato) da uno veloce: il sensore sano deve commutare almeno 8 volte al minuto a regimino. Studia i codici P0130-P0167 che riguardano i sensori lambda.",
  },
  "el-39": {
    explain:
      "Il sensore MAF (Mass Air Flow) misura direttamente la massa d'aria che entra nel motore. Usa un filo riscaldato che si raffredda proporzionalmente alla quantità d'aria che lo attraversa. La ECU usa questo dato per calcolare la quantità di carburante da iniettare.",
    deepen:
      "Il principio di funzionamento si chiama \"hot wire anemometry\": il filo è mantenuto a temperatura costante e la corrente necessaria è proporzionale alla massa d'aria. I sensori MAF moderni integrano anche il sensore di temperatura dell'aria aspirata (IAT). Un sensore MAF sporco sottostima la massa d'aria, causando miscela povera e perdita di potenza.",
    studyTips:
      "Pulisci il filo del MAF solo con spray apposito senza toccare il filo. Con lo scanner, controlla il valore del MAF a minimo (~2-3 g/s) e durante un'accelerazione (~50-100 g/s a pieno carico). Confronta il valore calcolato (MAP + RPM) con quello misurato dal MAF: una discrepanza genera il codice P0101.",
  },
  "el-40": {
    explain:
      "Il sensore MAP (Manifold Absolute Pressure) misura la pressione assoluta nel collettore di aspirazione. La ECU usa questo valore insieme alla velocità del motore per calcolare il carico e la quantità d'aria aspirata. È un'alternativa al sensore MAF nei motori non dotati di quest'ultimo.",
    deepen:
      'Il sistema MAP+RPM per calcolare il carico motore si chiama "speed-density". Alcuni motori turbo usano sia MAP che MAF per una gestione più precisa. Il sensore MAP varia la sua tensione tra ~1V (collettore in depressione, minimo) e ~4,5V (collettore a pressione atmosferica o sovralimentato).',
    studyTips:
      "Ricorda i valori di riferimento: a minimo la pressione collettore è circa 30-35 kPa, a pieno carico può arrivare a 100 kPa (aspirato) o anche oltre con turbo. Misura la tensione di uscita del MAP in condizioni diverse: minimo, decel, pieno carico. Confronta sempre il valore del MAP con la pressione barometrica in condizioni di motore spento.",
  },
  "el-41": {
    explain:
      "Il sensore CKP (CranKshaft Position) rileva la posizione e la velocità dell'albero motore. Usa una ruota fonica dentata e un sensore a effetto Hall o induttivo. La ECU usa questo segnale per la gestione dell'accensione e dell'iniezione.",
    deepen:
      "La ruota fonica tipica ha 60 denti meno 2 (60-2) per creare un riferimento di posizione. Il dente mancante indica il punto di riferimento per calcolare il PMS. Senza il segnale CKP il motore non parte; con il segnale distorto si hanno accensioni irregolari e strappi.",
    studyTips:
      "Con l'oscilloscopio visualizza la forma d'onda del CKP: devi vedere gli impulsi regolari e il \"vuoto\" dei due denti mancanti. Misura il traferro del sensore induttivo: tipicamente 0,5-1,5 mm. Studia come la forma d'onda CKP cambia con la variazione di velocità del motore: più giri = impulsi più ravvicinati.",
  },
  "el-42": {
    explain:
      "Il sensore CMP (CaMshaft Position) rileva la posizione dell'albero a camme per sincronizzare l'iniezione sequenziale e il fasatore variabile. Funziona in modo simile al CKP ma su un albero che ruota a metà velocità del motore. La ECU usa la combinazione CKP+CMP per identificare il cilindro al PMS.",
    deepen:
      "Nei motori con fasatura variabile (VVT, VTEC, Valvetronic) il segnale CMP viene confrontato con il CKP per calcolare l'anticipo o il ritardo effettivo della fasatura. Il sensore CMP di solito rileva 1, 3 o 4 denti per ogni giro dell'albero a camme. Un segnale CMP errato causa difficoltà d'avviamento o mancanze.",
    studyTips:
      "Studia la relazione angolare tra CKP e CMP: il CMP compie un giro ogni due giri del CKP. Verifica il fasatore VVT misurando lo sfasamento tra CKP e CMP a minimo e ad alto regime. Impara i codici P0340-P0349 relativi al circuito del sensore CMP.",
  },
  "el-43": {
    explain:
      "I sensori ABS misurano la velocità di rotazione di ciascuna ruota per rilevare un'imminente bloccaggio durante la frenata. Usano un anello fonetico e un sensore a effetto Hall montati sull'assale. La centralina ABS confronta le velocità delle quattro ruote e modula la pressione frenante.",
    deepen:
      "I sensori ABS attivi (a effetto Hall) sono alimentati a 12V e forniscono un segnale digitale (onda quadra) anche a bassissima velocità. I sensori passivi (induttivi) generano una tensione alternata proporzionale alla velocità, ma non funzionano da fermi. Gli anelli fonetico dei sensori attivi sono magnetici e integrati nel cuscinetto.",
    studyTips:
      "Con il multimetro, verifica l'alimentazione (12V) e il segnale del sensore ABS attivo mentre ruoti lentamente la ruota a mano. Controlla l'integrità dell'anello fonetico con un pezzo di metallo: deve attirare su tutta la circonferenza senza zone morte. Studia come l'ABS usa la differenza di velocità tra ruote per rilevare il bloccaggio.",
  },
  "el-44": {
    explain:
      "Il sensore di angolo sterzo (SAS) misura la posizione angolare del volante e la trasmette al sistema ESP/VDC. È montato sull'asse del piantone dello sterzo e usa tecnologia a effetto Hall o ottica. La centralina ESP usa questo dato insieme all'imbardata per correggere la traiettoria.",
    deepen:
      "Il sensore SAS misura angoli fino a ±720° (due giri completi in entrambe le direzioni). Dopo ogni sostituzione di sterzo o regolazione dell'assetto va eseguita la calibrazione del SAS con lo scanner. Il dato del SAS viene usato anche dal sistema di assistenza al parcheggio e dallo sterzo elettrico (EPS).",
    studyTips:
      "Ricorda che il sensore SAS va sempre calibrato dopo qualsiasi intervento sull'assetto o sullo sterzo. Con lo scanner, leggi il valore del SAS in gradi: a volante dritto deve essere 0° ± qualche grado. Studia come il sistema ESP confronta l'angolo sterzo con la risposta reale del veicolo (imbardata) per identificare il sovrasterzo e il sottosterzo.",
  },
  "el-45": {
    explain:
      "Il sensore di imbardata (yaw rate sensor) misura la velocità angolare di rotazione del veicolo attorno all'asse verticale. È un componente fondamentale del sistema ESP/VDC. Insieme al sensore di accelerazione laterale, permette alla centralina di rilevare perdite di controllo.",
    deepen:
      "Il sensore di imbardata usa un giroscopio MEMS (Micro Electro-Mechanical System): una piccola massa oscillante rilevata capacitivamente. Misura la velocità angolare in gradi al secondo (°/s). La centralina ESP confronta il valore misurato con quello calcolato in base all'angolo sterzo e alla velocità: se divergono, interviene frenando selettivamente le ruote.",
    studyTips:
      "Ricorda che ESP, imbardata e accelerazione laterale sono sempre in un unico modulo combinato. Per testare il sensore senza scanner: a veicolo fermo il valore imbardata deve essere 0°/s. Studia come il sistema ESP usa il segnale di imbardata: interviene frenando la ruota esterna in caso di sovrasterzo e quella interna in caso di sottosterzo.",
  },
  "el-46": {
    explain:
      "Gli attuatori convertono un segnale elettrico in un'azione meccanica. I motori elettrici producono un moto rotativo; i solenoidi producono un moto lineare. In auto sono usati per valvole EGR, throttle body elettronico, specchietti, alzacristalli e molto altro.",
    deepen:
      "I motori DC in auto usano PWM (Pulse Width Modulation) per variare la velocità: maggiore è il duty cycle, maggiore è la potenza erogata. I solenoidi possono essere normalmente aperti (NO) o normalmente chiusi (NC). La ECU controlla la corrente degli attuatori tramite driver MOSFET o transistor di potenza integrati.",
    studyTips:
      "Impara a misurare la resistenza di una bobina solenoide: un valore fuori specifica indica un guasto. Con l'oscilloscopio, visualizza il segnale PWM di un motore elettrico: conta il duty cycle e correlalo alla velocità. Studia i circuiti di protezione dai picchi di tensione (diodi di ricircolo) che proteggono i transistor di controllo dei solenoidi.",
  },
  "el-47": {
    explain:
      "Le valvole elettromagnetiche (solenoid valves) controllano il flusso di fluidi o gas con un segnale elettrico. In auto sono usate nell'impianto frenante ABS/ESP, nel sistema di controllo del cambio automatico, nell'EGR e nel vapore carburante (EVAP). Aprono o chiudono in pochi millisecondi.",
    deepen:
      "Le valvole proporzionali regolano il flusso in modo proporzionale alla corrente di controllo, non solo aperto/chiuso. Il sistema ABS usa valvole di apertura e chiusura abbinate a pompe per modulare rapidamente la pressione frenante. Le valvole del cambio automatico devono tenere pressioni di 10-20 bar con tenuta millimetrica.",
    studyTips:
      "Testa una valvola solenoide applicando direttamente 12V alla bobina: deve aprirsi/chiudersi con un click udibile. Misura la resistenza della bobina: tipicamente 2-30Ω in base alla potenza. Studia il circuito idraulico del cambio automatico per capire come le valvole solenoide selezionano le marce.",
  },
  "el-48": {
    explain:
      'Il CAN bus (Controller Area Network) è un protocollo di comunicazione che permette alle centraline del veicolo di scambiarsi dati su un unico cavo a due fili. Sostituisce le decine di cavi singoli tra dispositivi. Ogni centralina può "leggere" e "scrivere" messaggi sul bus.',
    deepen:
      "Il CAN usa segnali differenziali (CAN-H e CAN-L) per resistere ai disturbi elettromagnetici. La velocità varia da 125 kbit/s (CAN Low Speed per comfort) a 500 kbit/s (CAN High Speed per motore e sicurezza). Ogni messaggio ha un ID che ne definisce la priorità; in caso di collisione vince il messaggio con ID più basso (valore numerico minore).",
    studyTips:
      "Con l'oscilloscopio misura i livelli CAN: CAN-H circa 3,5V, CAN-L circa 1,5V in stato dominante; entrambi a 2,5V in stato recessivo. Studia la topologia a bus: due resistenze terminali da 120Ω alle estremità, misurabili con il multimetro (totale ~60Ω tra CAN-H e CAN-L). Impara a usare lo scanner OBD per verificare quali centraline comunicano sul bus e quali sono assenti.",
  },
  "el-49": {
    explain:
      "Il protocollo LIN (Local Interconnect Network) è un bus di comunicazione seriale più semplice ed economico del CAN. Usa un solo filo e velocità più bassa (fino a 20 kbit/s). È usato per dispositivi meno critici come specchietti, sensori pioggia/luce, sedili e chiavi.",
    deepen:
      "LIN usa un'architettura master/slave: la centralina master interroga i dispositivi slave in sequenza. Un nodo master tipico è la BCM che raccoglie dati dai sensori nelle portiere. La tensione del segnale LIN è 0-12V, non differenziale, quindi è più sensibile ai disturbi ma sufficiente per applicazioni a bassa velocità.",
    studyTips:
      "Ricorda la gerarchia: CAN per comunicazioni critiche e veloci, LIN per periferiche lente e semplici. Con lo scanner avanzato puoi vedere i nodi LIN connessi alla BCM. Studia un esempio pratico: il sensore pioggia/luce comunica via LIN con la BCM che poi invia il dato sulla rete CAN al resto delle centraline.",
  },
  "el-50": {
    explain:
      "FlexRay è un protocollo di comunicazione ad alta velocità (fino a 10 Mbit/s) sviluppato per applicazioni di sicurezza x-by-wire. È usato per sistemi steer-by-wire, brake-by-wire e sospensioni attive dove la latenza minima è critica. È più complesso e costoso del CAN.",
    deepen:
      "FlexRay opera con timing deterministico: ogni nodo sa esattamente quando può trasmettere. Usa due canali ridondanti per la fault tolerance: se un canale fallisce, l'altro mantiene la comunicazione. La frequenza di campionamento di 10 Mbit/s permette aggiornamenti dei comandi di sterzatura ogni pochi millisecondi.",
    studyTips:
      'Studia le differenze fondamentali tra CAN e FlexRay: CAN è event-driven, FlexRay è time-triggered. Identifica i veicoli che usano FlexRay: BMW Serie 7, Audi Q7, Mercedes Classe S (sistemi x-by-wire). Comprendi il concetto di slot di trasmissione fisso: ogni nodo FlexRay ha un proprio "turno" garantito.',
  },
  "el-51": {
    explain:
      "Il protocollo MOST (Media Oriented Systems Transport) è una rete dati ottica ad alta velocità per l'infotainment automobilistico. Trasmette audio, video e dati su fibra ottica con velocità fino a 150 Mbit/s. È usato per sistemi multimediali, display, navigazione e telecamere.",
    deepen:
      "MOST usa una topologia ad anello ottico: il segnale viaggia da dispositivo a dispositivo in sequenza. Un'interruzione dell'anello causa la perdita di tutte le comunicazioni multimediali. La fibra ottica è immune ai disturbi elettromagnetici del vano motore e trasmette grandi quantità di dati senza perdite.",
    studyTips:
      "Individua i connettori in fibra ottica MOST nel veicolo: hanno tappi protettivi rossi/arancioni. Studia la topologia ad anello: ogni componente ha un ingresso ottico e un'uscita ottica. Ricorda che un singolo connettore MOST danneggiato può interrompere tutto il sistema multimediale del veicolo.",
  },
  "el-52": {
    explain:
      "La centralina motore (ECU, Engine Control Unit) è il cervello del motore: raccoglie i dati dei sensori ed elabora i segnali per controllare iniezione, accensione, turbo e molti altri attuatori. Contiene un microprocessore che esegue centinaia di calcoli al secondo. Senza ECU il motore non funziona.",
    deepen:
      'Le ECU moderne usano "mappe motore" tridimensionali che definiscono i parametri di iniezione e accensione per ogni combinazione di giri e carico. Le ECU possono essere riprogrammate (remap/chip tuning) per modificare le prestazioni. La ECU esegue diagnosi continue dei propri sensori e attuatori, archiviando i codici guasto nella memoria non volatile.',
    studyTips:
      "Studia il flusso di controllo della ECU: legge i sensori → elabora nelle mappe → comanda gli attuatori → verifica il risultato → corregge. Impara a usare lo scanner per leggere i dati live (PID) dalla ECU durante la guida. Studia almeno tre mappe fondamentali: anticipo accensione, durata iniezione e pressione turbo.",
  },
  "el-53": {
    explain:
      "La centralina ABS/ESP controlla il sistema antibloccaggio freni e il controllo elettronico della stabilità. Riceve i segnali dai sensori di velocità ruota, imbardata, angolo sterzo e accelerazione laterale. Agisce modulando la pressione frenante su ogni ruota in modo indipendente.",
    deepen:
      "La centralina ABS/ESP contiene l'idraulica (pompa e valvole solenoide) e l'elettronica in un unico modulo (HCU+ECU). L'algoritmo ABS rileva il bloccaggio comparando la decelerazione di una ruota con le altre. L'ESP attiva la frenata selettiva prima che il conducente percepisca la perdita di controllo.",
    studyTips:
      "Non scambiare la centralina ABS/ESP senza prima accertarsi che possa essere configurata per il veicolo (codifica VIN necessaria). Con lo scanner simula i segnali dei sensori e verifica la risposta della centralina. Studia il circuito idraulico del modulatore ABS: capire come la pompa reimmette il liquido aiuta a diagnosticare rumori e vibrazioni anomale durante l'attivazione.",
  },
  "el-54": {
    explain:
      "La centralina airbag (SRS, Supplemental Restraint System) gestisce l'attivazione degli airbag e dei pretensionatori delle cinture in caso di collisione. Usa accelerometri interni per rilevare la decelerazione. Archivia i dati dell'ultimo impatto nella memoria crash.",
    deepen:
      "La centralina SRS alimenta gli squib degli airbag con una corrente precisa: troppo poca e l'airbag non si gonfia, troppa e può attivarsi accidentalmente. Ha una batteria tampone interna per funzionare anche in caso di interruzione dell'alimentazione principale nell'impatto. Dopo l'attivazione degli airbag la centralina deve essere sostituita.",
    studyTips:
      "Non collegare o scollegare i connettori degli airbag con l'alimentazione inserita: c'è rischio di attivazione accidentale. Studia le procedure di sicurezza prima di intervenire: scollegare la batteria e attendere almeno 2 minuti per scaricare i condensatori interni. Con lo scanner leggi il freeze frame dell'impatto: velocità, deceleration e airbag attivati.",
  },
  "el-55": {
    explain:
      "La centralina body (BCM, Body Control Module) gestisce tutte le funzioni elettriche di comfort e carrozzeria: luci, chiusura centralizzata, alzacristalli, specchietti, sistema keyless e molto altro. È il nodo principale della rete LIN e collega i dispositivi periferici al CAN bus.",
    deepen:
      "La BCM contiene la logica di accesso al veicolo: verifica il transponder della chiave prima di abilitare il motore (immobilizer). Gestisce il temporizzatore dei tergicristalli e l'accensione automatica dei fari. In caso di guasto alla BCM molte funzioni di comfort si bloccano contemporaneamente.",
    studyTips:
      "Studia il diagramma di rete del veicolo per vedere tutti i nodi LIN che si collegano alla BCM. Con lo scanner avanzato, leggi i PID della BCM: stato delle porte, posizione dei finestrini, intensità retroilluminazione. Ricorda che la BCM spesso richiede una codifica specifica al veicolo dopo la sostituzione.",
  },
  "el-56": {
    explain:
      "Il gateway di rete è una centralina che collega reti CAN con velocità o protocolli diversi, traducendo i messaggi da un bus all'altro. Permette alla diagnostica OBD di accedere a tutte le centraline attraverso un unico punto di connessione. Filtra i messaggi e protegge le reti critiche.",
    deepen:
      "Nei veicoli moderni possono coesistere più reti: CAN powertrain (500 kbit/s), CAN comfort (125 kbit/s), MOST, LIN e FlexRay. Il gateway traduce e instrada i messaggi tra queste reti. Funziona anche da firewall: impedisce a messaggi non autorizzati di raggiungere le centraline di sicurezza.",
    studyTips:
      "Studia il diagramma di rete del veicolo per identificare il gateway: di solito è nella plancia o nel vano motore. Capisci perché il gateway è essenziale per la diagnostica moderna: senza di esso lo scanner vedrebbe solo una rete alla volta. Studia come si aggiorna il firmware del gateway durante un ODX flash.",
  },
  "el-57": {
    explain:
      "L'impianto di climatizzazione automatica (IHKA) controlla temperatura, ventilazione e distribuzione dell'aria in modo automatico in base alle impostazioni del conducente. Usa sensori di temperatura interna, esterna e sull'evaporatore. La centralina clima dialoga con quella del motore per gestire il compressore.",
    deepen:
      "Il compressore del climatizzatore a portata variabile regola la produzione di freddo senza dover accendersi e spegnersi continuamente: riduce i consumi. Il sistema di ricircolo automatico chiude le prese d'aria quando rileva ossidi di azoto nel traffico. I veicoli elettrici usano pompe di calore invece del ciclo tradizionale per riscaldare abitacolo.",
    studyTips:
      "Studia il ciclo del refrigerante: compressore → condensatore → espansore → evaporatore → ritorno. Con lo scanner leggi la temperatura dell'evaporatore: se scende sotto 0°C il compressore si spegne per prevenire il ghiaccio. Impara a eseguire il reintegro del gas refrigerante (R1234yf nei veicoli recenti) con la stazione di ricarica clima.",
  },
  "el-58": {
    explain:
      "Il sistema keyless entry permette di aprire e avviare il veicolo senza estrarre fisicamente la chiave dalla tasca. La chiave comunica via radio con le antenne del veicolo. Il sistema di start/stop motore usa un pulsante invece della tradizionale chiave.",
    deepen:
      "Il sistema usa la tecnologia RFID/UWB per rilevare la posizione della chiave: se è nelle vicinanze del veicolo le portiere si sbloccano, se è nell'abitacolo il motore può essere avviato. La chiave risponde alla richiesta dell'auto inviando un codice rolling crittografato. Il relay attack è una vulnerabilità nota: i ladri amplificano il segnale della chiave da dentro casa.",
    studyTips:
      "Studia il sistema di immobilizer: la ECU riconosce il transponder della chiave prima di permettere l'iniezione. Per proteggere la chiave dagli attacchi relay, conservala in un sacchetto metallico che blocca il segnale radio. Impara a programmare nuove chiavi keyless con lo scanner diagnostico: richiede sempre il PIN del proprietario.",
  },
  "el-59": {
    explain:
      "I fari adattativi (AFS, Adaptive Front-lighting System) ruotano il fascio luminoso nella direzione di sterzo per illuminare meglio le curve. Usano motori elettrici o meccanismi idraulici controllati dalla centralina fari. Il sistema legge l'angolo sterzo e la velocità per calcolare l'orientamento ottimale.",
    deepen:
      "I fari Matrix LED avanzati possono spegnere singoli segmenti LED per non abbagliare i veicoli che arrivano dal senso opposto, mantenendo il fascio abbagliante sulle zone senza traffico. Il sistema di livellamento automatico usa sensori di assetto per mantenere il fascio orizzontale al variare del carico. L'attivazione automatica degli abbaglianti usa una telecamera per rilevare le luci dei veicoli.",
    studyTips:
      "Studia come si regola la portata dei fari adattativi: il sistema usa sensori di assetto alle sospensioni anteriori e posteriori. Con lo scanner verifica il corretto funzionamento dei motori di orientamento fari. Impara la procedura di calibrazione del sistema AFS dopo la sostituzione di un'ottica o un sensore di assetto.",
  },
  "el-60": {
    explain:
      "Il sistema di visione notturna usa una telecamera a infrarossi per rilevare pedoni e animali oltre la portata dei fari normali. L'immagine elaborata viene proiettata sul head-up display o sul display del cruscotto. Può emettere avvisi sonori e visivi quando rileva persone.",
    deepen:
      "Esistono due tipi: visione notturna passiva (usa l'infrarosso termico emesso dai corpi caldi) e attiva (illumina con raggi IR invisibili e rileva il riflesso). Il sistema passivo è più efficace a lungo raggio. La fusione con il sistema di rilevamento pedoni può attivare la frenata autonoma d'emergenza.",
    studyTips:
      "Studia la differenza tra infrarosso termico (FIR) e infrarosso vicino (NIR): il primo rileva il calore dei corpi, il secondo illumina. Comprendi perché il sistema non funziona bene durante pioggia intensa: le gocce assorbono e diffondono la radiazione infrarossa. Studia come il sistema integra il dato della visione notturna con il radar ADAS per la frenata autonoma.",
  },
  "el-61": {
    explain:
      "Le telecamere di assistenza alla guida includono la telecamera di retromarcia, la visione a 360° (surround view), il lane departure warning e il riconoscimento segnali stradali. Usano sensori CMOS e algoritmi di elaborazione delle immagini. I dati visivi vengono inviati alla centralina ADAS per analisi.",
    deepen:
      "La telecamera frontale monoculare può riconoscere pedoni, ciclisti, veicoli e segnali usando reti neurali convoluzionali (CNN). I sistemi stereoscopici usano due telecamere per stimare le distanze. La fusione tra telecamera e radar è fondamentale: il radar rileva la presenza, la telecamera la classifica.",
    studyTips:
      "Studia le zone di copertura di ciascuna telecamera: frontale (grande angolo ma bassa risoluzione a distanza) vs. frontale lunga (alta risoluzione ma campo stretto). Impara la procedura di calibrazione delle telecamere ADAS: richiede target specifici e deve essere ripetuta dopo ogni sostituzione del parabrezza. Verifica che le telecamere siano sempre pulite: sporco e nebbia degradano il riconoscimento.",
  },
  "el-62": {
    explain:
      "Il radar automobilistico misura la distanza, la velocità e l'angolo degli oggetti emettendo onde radio millimetriche. Gli ultrasuoni misurano le distanze brevi (sensori di parcheggio). Entrambi funzionano anche in condizioni di scarsa visibilità. Sono la base dei sistemi ACC e AEB.",
    deepen:
      "Il radar a 77 GHz ha un campo di visione fino a 200 metri ed è usato per ACC, AEB e blind spot monitoring. Gli ultrasuoni a 40 kHz hanno portata di circa 2,5 metri ed sono usati per il parcheggio. La fusione radar-telecamera-ultrasuoni è la base dell'autonomia di guida: ogni sensore copre i punti deboli degli altri.",
    studyTips:
      "Studia l'effetto Doppler nel radar: la variazione di frequenza del segnale riflesso indica la velocità relativa del bersaglio. Per gli ultrasuoni, misura il tempo tra emissione e ricezione dell'eco: con la velocità del suono 340 m/s calcola la distanza. Impara la procedura di calibrazione del radar frontale: richiede un target riflettente specifico posizionato di fronte al veicolo.",
  },
  "el-63": {
    explain:
      "Il sistema di navigazione GPS usa la triangolazione dei segnali di almeno 4 satelliti per determinare la posizione del veicolo con precisione di pochi metri. La centralina combina il GPS con i dati dell'odometro e del giroscopio per la navigazione anche in tunnel. Le mappe sono archiviate localmente o scaricate in streaming.",
    deepen:
      "Il GPS moderno riceve anche segnali GLONASS (russo), Galileo (europeo) e BeiDou (cinese) per una maggiore precisione e affidabilità. L'HD mapping per la guida autonoma richiede precisione centimetrica e usa tecnologia RTK (Real Time Kinematic). I sistemi vehicle-to-everything (V2X) integrano il GPS con comunicazioni tra veicoli e infrastrutture.",
    studyTips:
      "Studia il funzionamento della triangolazione GPS: ogni satellite trasmette ora esatta e posizione, il ricevitore calcola la distanza da almeno 4 satelliti. Comprendi perché il GPS non funziona nei parcheggi sotterranei e in tunnel: il segnale radio non penetra edifici. Impara come il dead reckoning compensa la perdita del segnale GPS usando dati di velocità e giroscopio.",
  },
  "el-64": {
    explain:
      "Il sistema di infotainment gestisce la navigazione, l'audio, la connettività telefonica e i display del cruscotto. Usa sistemi operativi dedicati (QNX, Android Automotive) e si connette via Bluetooth, Wi-Fi e connessione mobile 4G/5G. Android Auto e Apple CarPlay proiettano il display dello smartphone sull'infotainment.",
    deepen:
      "I sistemi di infotainment moderni usano processori multi-core e GPU dedicate per gestire schermi ad alta risoluzione e grafiche fluide. L'aggiornamento OTA (Over The Air) permette di aggiornare mappe e software senza recarsi in officina. La cybersecurity è critica: un infotainment hackerato potrebbe potenzialmente accedere alla rete CAN del veicolo.",
    studyTips:
      "Studia la differenza tra Android Auto/Apple CarPlay (telefono proiettato) e Android Automotive (sistema nativo). Impara a diagnosticare i problemi di connettività: verifica il profilo Bluetooth, la compatibilità HFP/A2DP, i permessi dell'app. Studia come l'infotainment si connette alla rete CAN per visualizzare dati di bordo e inviare comandi.",
  },
  "el-65": {
    explain:
      "La ricarica wireless (induction charging) per veicoli elettrici trasferisce energia dalla bobina a terra alla bobina del veicolo per induzione elettromagnetica. Elimina la necessità di collegare fisicamente i cavi. La potenza attuale è fino a 22 kW per veicoli leggeri.",
    deepen:
      "Lo standard WPT (Wireless Power Transfer) SAE J2954 definisce frequenze e potenze per la ricarica wireless. Il sistema richiede un allineamento preciso tra le bobine (±10 cm): sensori di posizione guidano il parcheggio assistito. L'efficienza è leggermente inferiore alla ricarica cablata (~90% vs 95%) a causa delle perdite per accoppiamento imperfetto.",
    studyTips:
      "Studia il principio di induzione di Faraday: una corrente alternata nella bobina primaria genera un campo magnetico variabile che induce una corrente nella bobina secondaria. Comprendi perché la frequenza di lavoro (85 kHz) è scelta per minimizzare le perdite e i rischi biologici. Studia la procedura di installazione di una piastra di ricarica a terra: richiede allineamento preciso con la posizione di parcheggio del veicolo.",
  },
  "el-66": {
    explain:
      "Il BMS (Battery Management System) è il sistema elettronico che monitora e gestisce la batteria ad alta tensione dei veicoli elettrici. Controlla la tensione di ogni singola cella, la temperatura e lo stato di carica (SoC). Protegge la batteria da sovraccarica, scarica eccessiva e surriscaldamento.",
    deepen:
      "Il BMS esegue il bilanciamento delle celle: le celle più cariche vengono scaricate (bilanciamento passivo) o l'energia è trasferita alle celle più scariche (bilanciamento attivo). Lo State of Health (SoH) indica la capacità residua rispetto alla capacità nominale. Il BMS comunica con la centralina di ricarica, l'inverter e il display tramite CAN.",
    studyTips:
      "Ricorda i parametri fondamentali del BMS: SoC (stato di carica 0-100%), SoH (stato di salute 0-100%), temperatura min/max, tensione min/max per cella. Studia perché il bilanciamento delle celle è essenziale: una cella sbilanciata limita la capacità dell'intero pacco batteria. Impara a leggere i dati live del BMS con lo scanner: identifichi le celle problematiche dalla tensione fuori range.",
  },
  "el-67": {
    explain:
      "L'inverter nei veicoli elettrici converte la corrente continua della batteria in corrente alternata trifase per alimentare il motore elettrico. Controlla anche la velocità e la coppia del motore variando frequenza e tensione. Durante la frenata rigenerativa funziona al contrario, convertendo la corrente alternata del motore in continua per ricaricare la batteria.",
    deepen:
      "L'inverter usa transistor IGBT o SiC MOSFET ad alta potenza commutati a frequenze di 10-20 kHz. Il segnale PWM trifase generato sintetizza un'onda sinusoidale che fa ruotare il campo magnetico del motore. L'inverter deve dissipare il calore generato dalle commutazioni: usa raffreddamento a liquido integrato nel pacco motore.",
    studyTips:
      "Studia il funzionamento del ponte ad H trifase nell'inverter: 6 transistor commutati in sequenza generano le tre fasi. Comprendi la modulazione SVPWM (Space Vector PWM): massimizza la tensione di uscita e riduce le armoniche. Ricorda che l'inverter lavora ad alta tensione (300-800V): le norme di sicurezza HV sono obbligatorie prima di qualsiasi intervento.",
  },
  "el-68": {
    explain:
      'Il motore elettrico sincrono a magneti permanenti (PMSM) è il tipo più usato nei veicoli elettrici per la sua alta efficienza e densità di potenza. I magneti permanenti al rotore creano un campo magnetico fisso; lo statore è avvolto con bobine trifasi alimentate dall\'inverter. Il campo magnetico rotante dello statore "trascina" il rotore in sincronismo.',
    deepen:
      "I magneti in NdFeB (Neodimio-Ferro-Boro) offrono alta densità di energia ma contengono terre rare strategicamente importanti. Il motore può operare come generatore durante la frenata rigenerativa. Il controllo Field Oriented Control (FOC) permette di controllare indipendentemente coppia e flusso magnetico per massimizzare l'efficienza in ogni condizione.",
    studyTips:
      "Studia la curva coppia/velocità del PMSM: coppia massima a bassa velocità (campo costante) e potenza costante ad alta velocità (field weakening). Impara la differenza tra PMSM e BLDC: entrambi usano magneti permanenti ma il PMSM ha una forza controelettromotrice sinusoidale, il BLDC trapezoidale. Studia come il sensore CMP/resolver è usato per il controllo FOC: deve conoscere la posizione esatta del rotore in ogni istante.",
  },
  "el-69": {
    explain:
      "L'oscilloscopio automotive permette di visualizzare l'andamento nel tempo dei segnali elettrici del veicolo. È indispensabile per diagnosticare sensori, attuatori e comunicazioni CAN che il multimetro non può misurare correttamente. Mostra la forma d'onda, la frequenza, il duty cycle e i difetti intermittenti.",
    deepen:
      "Un oscilloscopio a due canali permette di confrontare simultaneamente due segnali: ad esempio CKP e CMP per verificare la fasatura. La funzione di decodifica dei protocolli (CAN, LIN, K-Line) trasforma la forma d'onda in messaggi leggibili. Il campionamento a 20+ MS/s è necessario per vedere i dettagli dei segnali CAN ad alta velocità.",
    studyTips:
      "Impara a impostare le scale di tensione e tempo corrette per il segnale da misurare: per i segnali CAN usa 1V/div e 50µs/div. Usa la funzione di trigger per stabilizzare forme d'onda ripetitive. Pratica con il segnale CKP: conta gli impulsi nell'arco di un giro (58 denti visibili + il gap dei 2 mancanti) per confermare che il sensore funzioni correttamente.",
  },
  "el-70": {
    explain:
      "Gli schemi elettrici automotive usano simboli standardizzati per rappresentare ogni componente e connessione del veicolo. La lettura corretta degli schemi è fondamentale per eseguire diagnosi rapide e accurate. Ogni schema mostra l'alimentazione, i circuiti di controllo e i percorsi di massa.",
    deepen:
      'Gli schemi seguono la norma DIN 72552 per i numeri terminali standard (30=batteria+, 31=massa, 15=contatto, 50=avviamento). Il software WIS (Mercedes), ELSA (VW), TIS (Toyota) o ESIS (BMW) fornisce gli schemi specifici del veicolo con i valori di riferimento. La tecnica "divide et impera" semplifica la diagnosi: isola il circuito in sezioni e testa ogni sezione separatamente.',
    studyTips:
      "Acquisisci il metodo di lettura sistematico: segui il flusso dall'alimentazione positiva al componente, poi al controllo (ECU/relay) e infine alla massa. Usa sempre gli schemi del veicolo specifico: non fare mai riferimento a schemi generici. Esercitati identificando i punti di massa comuni: un cattivo contatto di massa può causare decine di sintomi apparentemente non correlati.",
  },
};

export default elettrica31_70;
