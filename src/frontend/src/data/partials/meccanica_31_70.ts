const meccanica31_70 = {
  "mec-31": {
    explain:
      "Il motore Diesel funziona per autoaccensione: il carburante si incendia spontaneamente grazie all'alta pressione e temperatura raggiunte nella camera di combustione, senza bisogno di candele. Il ciclo Diesel prevede quattro tempi: aspirazione, compressione, combustione ed espansione, e scarico.",
    deepen:
      "Il rapporto di compressione del Diesel (16:1 – 22:1) è molto più alto rispetto al motore Otto, il che spiega la maggiore efficienza termica. Il gasolio viene iniettato direttamente nella camera di combustione ad altissima pressione tramite iniettori piezoelettrici o elettromagnetici.",
    studyTips:
      "Disegna il diagramma P-V del ciclo Diesel e confrontalo con quello del ciclo Otto per capire le differenze. Studia i quattro tempi con schemi illustrativi per visualizzare i movimenti del pistone. Memorizza i valori tipici del rapporto di compressione per Diesel e Otto.",
  },
  "mec-32": {
    explain:
      "Il motore Otto usa benzina con accensione a scintilla (candele), mentre il Diesel usa gasolio con autoaccensione per compressione. Il Diesel è più efficiente nei consumi ma produce più ossidi di azoto e particolato, mentre l'Otto è più silenzioso e adatto ai motori leggeri.",
    deepen:
      "Il motore Otto ha rapporti di compressione inferiori (8:1 – 12:1) per evitare la detonazione (battito in testa). Il Diesel offre una coppia maggiore ai bassi regimi, ideale per trasporti pesanti, mentre l'Otto raggiunge potenze specifiche più elevate. Le normative Euro hanno spinto verso sistemi di post-trattamento per entrambi.",
    studyTips:
      "Crea una tabella comparativa con almeno 8 parametri (compressione, carburante, accensione, rumorosità, consumi, emissioni, coppia, potenza). Esercitati a spiegare il perché di ogni differenza tecnica, non solo elencando le caratteristiche. Ripassa le normative Euro per capire il contesto normativo.",
  },
  "mec-33": {
    explain:
      "Il turbocompressore sfrutta l'energia dei gas di scarico per azionare una turbina che comprime l'aria in entrata nel motore, aumentandone la densità. Più aria compressa significa più carburante bruciabile, quindi più potenza dallo stesso cilindrata.",
    deepen:
      "Il turbolag è il ritardo nella risposta del turbo dovuto all'inerzia del rotore; i turbo a geometria variabile (VGT) lo riducono adattando il flusso dei gas. L'intercooler raffredda l'aria compressa prima che entri nel motore, aumentando ulteriormente la densità e riducendo il rischio di detonazione.",
    studyTips:
      "Studia il percorso dell'aria dal filtro, al turbo, all'intercooler, al collettore di aspirazione con uno schema di flusso. Concentrati sul principio dell'intercooler: perché l'aria calda è un problema e come il raffreddamento aumenta la densità. Fai esercizi sui calcoli di pressione di sovralimentazione.",
  },
  "mec-34": {
    explain:
      "Il sistema di raffreddamento mantiene il motore alla temperatura di lavoro ottimale (circa 90°C) per evitare surriscaldamenti e garantire la corretta dilatazione dei componenti. Il liquido refrigerante circola tra il motore e il radiatore, cedendo calore all'aria esterna.",
    deepen:
      "Il termostato è la valvola che regola il flusso di refrigerante verso il radiatore: rimane chiuso a freddo per riscaldare rapidamente il motore, si apre a temperatura operativa. La pompa dell'acqua, solitamente azionata dalla cinghia di distribuzione, garantisce la circolazione forzata del liquido refrigerante.",
    studyTips:
      "Traccia il circuito di raffreddamento su carta, indicando tutti i componenti e la direzione del flusso. Studia il funzionamento del termostato a cera: come si dilata e apre il circuito del radiatore. Memorizza i sintomi principali di un guasto al sistema di raffreddamento (spia temperatura, vapore, consumo di acqua).",
  },
  "mec-35": {
    explain:
      "Il sistema di lubrificazione distribuisce l'olio motore a tutte le parti in movimento per ridurre l'attrito, raffreddare i componenti e rimuovere le impurità. La pompa dell'olio, azionata dal motore, preleva l'olio dalla coppa e lo invia sotto pressione a cuscinetti, albero a camme e altri organi.",
    deepen:
      "La viscosità dell'olio, indicata dalla classificazione SAE (es. 5W-40), determina la sua capacità di scorrere a diverse temperature. Il filtro dell'olio trattiene le particelle metalliche e le impurità. La spia della pressione olio è un indicatore critico: se si accende con motore in moto, è necessario fermarsi immediatamente.",
    studyTips:
      "Studia la classificazione SAE degli oli e cosa significano i numeri prima e dopo la W (es. 5W-40: 5 a freddo, 40 a caldo). Ripassa il circuito di lubrificazione con attenzione agli organi lubrificati e alla pressione tipica. Esercitati a identificare i sintomi di scarsa lubrificazione.",
  },
  "mec-36": {
    explain:
      "Il carburatore è un dispositivo meccanico che miscela aria e benzina nel rapporto stechiometrico (14,7:1) prima di inviare la miscela al motore. Il principio di funzionamento si basa sull'effetto Venturi: la riduzione di sezione aumenta la velocità dell'aria e crea una depressione che aspira il carburante.",
    deepen:
      "Il carburatore ha diversi circuiti: minimo (al ralenti), parziale carico e pieno carico. La valvola a farfalla regola la quantità di miscela in base alla posizione dell'acceleratore. I carburatori sono stati quasi completamente sostituiti dall'iniezione elettronica negli anni '90 per motivi di precisione e riduzione delle emissioni.",
    studyTips:
      "Studia l'effetto Venturi come principio fisico fondamentale del carburatore con esercizi numerici. Ripassa i diversi circuiti del carburatore e in quali condizioni di marcia si attivano. Confronta i vantaggi dell'iniezione elettronica rispetto al carburatore per capire il motivo della sua sostituzione.",
  },
  "mec-37": {
    explain:
      "L'iniezione elettronica (EFI) usa sensori, una centralina elettronica (ECU) e iniettori per dosare con precisione la quantità di carburante in base alle condizioni di guida. Questo sistema ottimizza il consumo, riduce le emissioni e migliora le prestazioni rispetto al carburatore.",
    deepen:
      "I sensori principali sono: MAF/MAP (flusso/pressione aria), sonda lambda (ossigeno nei gas di scarico), sensore di temperatura, posizione farfalla (TPS) e regime motore (RPM). La sonda lambda in circuito chiuso permette alla ECU di correggere continuamente la miscela per mantenerla stechiometrica.",
    studyTips:
      "Crea uno schema che mostra i sensori principali, la ECU e gli attuatori (iniettori, bobine). Concentrati sul ruolo della sonda lambda nel controllo in retroazione della miscela. Studia i codici di guasto (DTC) più comuni legati all'EFI e cosa indicano.",
  },
  "mec-38": {
    explain:
      "L'iniezione diretta di benzina (GDI) inietta il carburante direttamente nella camera di combustione ad altissima pressione (100-200 bar), come il Diesel, invece che nel collettore di aspirazione. Questo permette una combustione più precisa, minor consumo e potenza superiore.",
    deepen:
      "La GDI consente la stratificazione della carica: la miscela ricca si concentra attorno alla candela mentre il resto della camera contiene aria quasi pura, permettendo di bruciare meno carburante ai carichi parziali. Lo svantaggio è la maggiore tendenza alla formazione di depositi sulle valvole di aspirazione, poiché la benzina non le lava più.",
    studyTips:
      "Confronta il percorso della benzina nell'iniezione indiretta (MPI) e diretta (GDI) con uno schema. Studia il concetto di stratificazione della carica e quando viene usata. Approfondisci il problema dei depositi sulle valvole e le soluzioni adottate (iniezione doppia o porta di lavaggio).",
  },
  "mec-39": {
    explain:
      "Il sistema di accensione genera la scintilla alla candela al momento preciso per incendiare la miscela aria-carburante nel cilindro. Nei sistemi moderni l'anticipo di accensione viene gestito elettronicamente dalla ECU in base a regime, carico, temperatura e detonazione.",
    deepen:
      "La bobina di accensione trasforma la bassa tensione della batteria (12V) in alta tensione (15.000-40.000V) necessaria per creare la scintilla. I sistemi DIS (Direct Ignition System) eliminano il distributore meccanico e assegnano una bobina a ogni cilindro, aumentando l'affidabilità. La candela ha una vita media di 20.000-100.000 km a seconda della tipologia (rame, platino, iridio).",
    studyTips:
      "Studia il circuito elettrico dell'accensione dalla batteria, alla bobina, alla candela. Comprendi il concetto di anticipo di accensione: perché cambia con il regime e il carico. Ripassal'azione della detonazione (knock) e come il sensore knock protegge il motore.",
  },
  "mec-40": {
    explain:
      "Il sistema di scarico convoglia i gas combusti fuori dal motore, riducendo rumore ed emissioni inquinanti. Il catalizzatore (marmetta catalitica) trasforma idrocarburi incombusti, monossido di carbonio e ossidi di azoto in sostanze meno nocive (CO₂, H₂O, N₂).",
    deepen:
      "Il catalizzatore trivalente funziona solo a temperatura operativa (oltre 300°C) e richiede una miscela stechiometrica monitorata dalla sonda lambda. Il collettore di scarico raccoglie i gas da tutti i cilindri; il silenziatore riduce le pulsazioni sonore. Le normative Euro impongono limiti sempre più stringenti sulle emissioni di CO, HC, NOx e PM.",
    studyTips:
      "Studia le reazioni chimiche avvenute nel catalizzatore per ciascuno dei tre inquinanti principali. Ripassa il ruolo della sonda lambda pre e post-catalizzatore nella diagnosi del sistema. Memorizza le normative Euro principali (Euro 5, Euro 6) e i limiti di emissione.",
  },
  "mec-41": {
    explain:
      "Il filtro antiparticolato (DPF nei motori Diesel, FAP nel sistema Peugeot) intrappola le particelle di fuliggine (PM) presenti nei gas di scarico Diesel. Periodicamente il filtro si rigenera bruciando il particolato accumulato grazie a temperature elevate.",
    deepen:
      "La rigenerazione può essere passiva (temperature di esercizio elevate, es. autostrada) o attiva (post-iniezione di carburante per alzare la temperatura). Se il DPF si intasa troppo, è necessaria una rigenerazione forzata con la diagnostica o la sostituzione del filtro. Il livello di olio può aumentare se la rigenerazione avviene troppo spesso in ciclo urbano (diluizione dell'olio con gasolio).",
    studyTips:
      "Comprendi la differenza tra rigenerazione passiva e attiva e in quali condizioni avviene ciascuna. Studia i sintomi di un DPF intasato: perdita di potenza, aumento consumi, spia accesa. Esercitati a interpretare i dati del DPF con uno strumento di diagnostica (pressione differenziale, temperatura).",
  },
  "mec-42": {
    explain:
      "Il sistema EGR (Exhaust Gas Recirculation) ricircola una parte dei gas di scarico nel collettore di aspirazione per ridurre la temperatura di combustione e quindi la formazione di ossidi di azoto (NOx). È obbligatorio sulle auto moderne per rispettare le normative sulle emissioni.",
    deepen:
      "L'EGR può essere ad alta pressione (preleva i gas prima del turbo) o a bassa pressione (dopo il DPF). La valvola EGR si apre in base al carico e alla temperatura del motore. Il problema principale è la formazione di depositi carboniosi nella valvola e nel collettore di aspirazione, che richiedono pulizia periodica.",
    studyTips:
      "Studia perché l'EGR riduce i NOx: abbassa la temperatura di picco della combustione diluendo l'ossigeno. Ripassa i diversi tipi di EGR (alta/bassa pressione) e i loro vantaggi. Esercitati a diagnosticare una valvola EGR bloccata aperta o chiusa tramite sintomi e codici di guasto.",
  },
  "mec-43": {
    explain:
      "Il cambio manuale permette al guidatore di selezionare il rapporto di trasmissione tramite leva e frizione. La frizione è il componente che connette e disconnette il motore dalla trasmissione, consentendo di cambiare marcia senza danneggiare gli ingranaggi.",
    deepen:
      "La frizione monodisco a secco è composta da disco frizione, volano, spingidisco e cuscinetto a pressione. L'usura del disco frizione si manifesta con slittamento della frizione (aumento RPM senza aumento velocità) o pedale morbido. I sincronizzatori nel cambio permettono di innestare marce senza sincronizzare manualmente i giri prima e dopo.",
    studyTips:
      'Studia i componenti della frizione e il meccanismo di disinnesto con uno schema dettagliato. Comprendi il funzionamento dei sincronizzatori e perché consentono il cambio marcia "senza strappi". Esercitati a identificare i sintomi di frizione usurata e i tempi di sostituzione raccomandati.',
  },
  "mec-44": {
    explain:
      "Il cambio automatico seleziona automaticamente il rapporto di trasmissione in base alla velocità, al carico e allo stile di guida, senza intervento del guidatore. Il convertitore di coppia sostituisce la frizione idraulica, trasmettendo il moto tramite fluido in pressione.",
    deepen:
      "Il convertitore di coppia ha tre componenti: pompa (solidale al motore), turbina (solidale al cambio), statore (fissa la direzione del fluido per moltiplicare la coppia). La frizione a lamelle bagnate e i pianeti epicicloidali gestiscono i rapporti interni. I cambi automatici moderni a 8-10 rapporti abbinano la fluidità alla efficienza del manuale.",
    studyTips:
      "Studia il principio di funzionamento del convertitore di coppia: pompa, turbina e statore con uno schema. Confronta il cambio automatico tradizionale con il cambio CVT e il doppio frizione. Ripassa i sintomi di un cambio automatico con problemi: slittamento, ritardi negli innesti, perdite di fluido ATF.",
  },
  "mec-45": {
    explain:
      "Il cambio CVT (Continuously Variable Transmission) offre un rapporto di trasmissione variabile in modo continuo, senza gradini, grazie a due pulegge coniche e una cinghia metallica. Il motore può lavorare sempre al regime di massima efficienza, migliorando i consumi.",
    deepen:
      'Le pulegge CVT variano il loro diametro effettivo stringendo o allargando le metà coniche, modificando il rapporto senza interruzioni. Il CVT è particolarmente efficiente in uso urbano; il limite è la trasmissione di coppia massima, per cui è poco usato su veicoli sportivi ad alte prestazioni. La sensazione di guida può risultare "monotona" per l\'assenza di cambi marcia percepibili.',
    studyTips:
      "Disegna lo schema delle due pulegge CVT nelle configurazioni di rapporto minimo e massimo. Comprendi perché il CVT migliora i consumi rispetto al cambio automatico tradizionale. Studia le applicazioni tipiche del CVT e i suoi limiti di coppia massima trasmissibile.",
  },
  "mec-46": {
    explain:
      "Il cambio a doppio frizione (DSG/DCT) combina la praticità dell'automatico con l'efficienza del manuale, usando due frizioni separate: una per le marce dispari e una per le pari. Mentre si percorre una marcia, la successiva è già preselezionata, rendendo i cambi quasi istantanei.",
    deepen:
      "Il DSG (Volkswagen) è bagnato in olio per marce basse (>350 Nm) o a secco per motori più piccoli. Il tempo di cambio marcia può scendere sotto i 100 millisecondi, più rapido di qualsiasi cambio manuale. I problemi tipici includono vibrazioni al cambio nelle versioni a secco a bassa temperatura e consumo elevato di olio nell'unità bagnata.",
    studyTips:
      "Comprendi la logica delle due frizioni alternate con un diagramma temporale dei cambi marcia. Confronta le versioni bagnata e secca del DCT: applicazioni e problematiche. Studia i codici di guasto più comuni del DSG/DCT e come diagnosticarli.",
  },
  "mec-47": {
    explain:
      "L'albero di trasmissione trasmette il moto dal cambio alle ruote motrici nei veicoli a trazione posteriore o integrale. Il differenziale permette alle ruote di girare a velocità diverse in curva, evitando slittamenti e usure anomale degli pneumatici.",
    deepen:
      "Il differenziale aperto distribuisce la coppia equamente, ma può trasferire tutta la potenza alla ruota che slitta (svantaggio in fuoristrada). I differenziali a slittamento limitato (LSD) o elettronici (ELD/eTorque) correggono questo problema. I giunti omocinetici (CV joint) all'estremità degli semiassi consentono di trasmettere il moto anche con variazioni dell'angolo dello sterzo e delle sospensioni.",
    studyTips:
      "Studia il meccanismo del differenziale con ingranaggi planetari: disegna come ruotano i satelliti in curva. Comprendi la differenza tra differenziale aperto e LSD e quando ciascuno è vantaggioso. Ripassa il funzionamento dei giunti omocinetici (CV joint) e i sintomi di usura (rumore in curva).",
  },
  "mec-48": {
    explain:
      "I sistemi 4x4 e AWD trasmettono la coppia a tutte e quattro le ruote per migliorare la trazione in condizioni di scarsa aderenza (neve, fango, fuoristrada). Il 4x4 tradizionale può essere inserito manualmente, mentre l'AWD distribuisce automaticamente la coppia dove serve.",
    deepen:
      "Il trasferimento (transfer box) nei 4x4 ha la riduzione per il fuoristrada estremo. I sistemi AWD moderni usano frizioni multidisco elettroattuate per variare la coppia tra assali (da 0% a 100%) in millisecondi. I sistemi Torque Vectoring vanno oltre, distribuendo la coppia anche tra le ruote dello stesso asse per migliorare la dinamica in curva.",
    studyTips:
      "Studia le differenze tra 4x4 part-time, full-time e AWD: quando usare ciascuno. Comprendi come funziona il differenziale centrale nei sistemi full-time. Ripassa i principali sistemi AWD commerciali (Haldex, XDrive, Quattro) e le loro caratteristiche.",
  },
  "mec-49": {
    explain:
      "I freni a disco usano una pinza con pistoni idraulici che spingono le pastiglie contro un disco rotante solidale alla ruota, generando attrito che rallenta il veicolo. Sono usati sull'asse anteriore di tutti i veicoli moderni e sempre più anche sull'asse posteriore per l'elevata efficienza frenante.",
    deepen:
      "I dischi ventilati (con canali interni) smaltiscono meglio il calore rispetto ai dischi pieni, prevenendo il fading (calo di efficienza per surriscaldamento). Le pinze flottanti usano un solo pistone e si spostano lateralmente; le pinze fisse hanno pistoni su entrambi i lati per prestazioni migliori. Lo spessore minimo del disco e delle pastiglie è critico per la sicurezza.",
    studyTips:
      "Studia il circuito idraulico del freno a disco dalla pompa freno, alla pinza, al disco. Comprendi la differenza tra pinza fissa e flottante con uno schema. Memorizza i valori minimi di spessore disco e pastiglia e come misurarli con il calibro.",
  },
  "mec-50": {
    explain:
      "I freni a tamburo usano ganasce che vengono spinte verso l'interno di un tamburo rotante dalla pressione idraulica del cilindretto ruota. Sono ancora usati sull'asse posteriore di molte auto economiche per il basso costo e la facilità di integrazione del freno di stazionamento.",
    deepen:
      "La ganascia autoancorante sfrutta la rotazione del tamburo per aumentare automaticamente la pressione di contatto, riducendo la forza necessaria al pedale. Lo svantaggio principale è la minore smaltimento del calore rispetto al disco e la tendenza all'espansione del tamburo a caldo. Il freno di stazionamento è quasi sempre integrato nel tamburo posteriore o in un piccolo tamburo ricavato nella campana del disco.",
    studyTips:
      "Disegna il schema del freno a tamburo indicando ganasce, cilindretto, molla di richiamo e tamburo. Comprendi il meccanismo dell'autoancoraggio e perché la ganascia anteriore è più efficace di quella posteriore. Confronta freni a disco e tamburo in termini di efficienza, smaltimento calore e applicazioni.",
  },
  "mec-51": {
    explain:
      "L'ABS (Anti-lock Braking System) impedisce il bloccaggio delle ruote durante la frenata d'emergenza, mantenendo il controllo direzionale del veicolo. Il sistema modula la pressione frenante su ogni ruota individualmente tramite valvole idrauliche, riducendo la pressione se rileva uno slittamento eccessivo.",
    deepen:
      "I sensori di velocità (pickup e ruota fonica) su ogni ruota inviano segnali alla centralina ABS che calcola la decelerazione e lo slittamento. Il sistema EBD (Electronic Brake-force Distribution) distribuisce la forza frenante in base al carico su ogni asse. Il sistema ESC (Electronic Stability Control) integra l'ABS con il controllo della trazione e della stabilità laterale.",
    studyTips:
      "Studia il ciclo di modulazione ABS: riduzione, mantenimento e aumento della pressione. Comprendi come il sensore di velocità ruota rileva il bloccaggio. Ripassa i sistemi correlati: EBD, TCS, ESC e come si integrano tra loro.",
  },
  "mec-52": {
    explain:
      "Il sistema di sterzo trasmette il movimento del volante alle ruote anteriori, permettendo al guidatore di controllare la direzione del veicolo. Il rapporto di sterzo indica quanti gradi deve ruotare il volante per ottenere un grado di sterzata alle ruote.",
    deepen:
      "Lo sterzo a cremagliera è il sistema più comune: il pignone sul piantone sterzante ingrana con una cremagliera orizzontale collegata ai tiranti. Lo sterzo a ricircolazione di sfere è usato su veicoli pesanti per la maggiore durevolezza. La geometria dello sterzo (caster, camber, convergenza) influenza il comportamento di guida e il ritorno al centro del volante.",
    studyTips:
      "Studia il meccanismo del pignone e cremagliera con uno schema di funzionamento. Comprendi i parametri geometrici dello sterzo: caster (assetto), camber e convergenza. Esercitati a diagnosticare giochi e rumori nello sterzo e a identificarne la causa.",
  },
  "mec-53": {
    explain:
      "Il servosterzo elettrico (EPS) usa un motore elettrico per assistere lo sforzo di sterzata del guidatore, eliminando la pompa idraulica e il liquido servosterzo. I vantaggi principali sono il minor consumo di carburante, la possibilità di variare l'assistenza in base alla velocità e l'integrazione con i sistemi ADAS.",
    deepen:
      "I sensori di coppia sul piantone sterzante misurano lo sforzo del guidatore e la ECU comanda il motore elettrico di assistenza. L'assistenza varia automaticamente: massima a bassa velocità per le manovre, minima ad alta velocità per la precisione di guida. L'EPS può essere a colonna (più economico) o a cremagliera (maggiore precisione) a seconda del veicolo.",
    studyTips:
      "Confronta EPS e servosterzo idraulico: componenti, vantaggi e svantaggi di ciascuno. Studia come il sistema varia l'assistenza in base alla velocità (variable assist). Comprendi come l'EPS si integra con i sistemi di assistenza alla guida come il mantenimento della corsia (LKA).",
  },
  "mec-54": {
    explain:
      "Le sospensioni collegano la carrozzeria alle ruote, assorbendo le irregolarità del manto stradale e mantenendo il contatto pneumatico-asfalto. I tipi principali sono: a schema McPherson (molto diffuso sull'asse anteriore), a doppio braccio (sportivo), e a bracci multipli (multilink, comfort elevato).",
    deepen:
      "La sospensione McPherson usa un ammortizzatore telescopico come elemento guida superiore, riducendo spazio e costo. Il doppio braccio offre un migliore controllo della geometria della ruota durante le escursioni. Le sospensioni attive o semiattive (CDC, DCC) regolano elettronicamente la rigidità in tempo reale per ottimizzare comfort e dinamica.",
    studyTips:
      "Disegna e confronta i tre tipi di sospensione principali (McPherson, doppio braccio, multilink) indicando i componenti. Studia come cambia il camber della ruota durante le escursioni verticali in ciascun tipo. Ripassa le sospensioni attive: cosa rilevano e come modificano la rigidità.",
  },
  "mec-55": {
    explain:
      "L'ammortizzatore controlla le oscillazioni della molla smorzando le vibrazioni della sospensione: senza di esso il veicolo continuerebbe a rimbalzare dopo ogni irregolarità. Funziona facendo passare un fluido attraverso valvole calibrate, convertendo l'energia cinetica in calore.",
    deepen:
      "L'ammortizzatore monotubo ha un singolo stelo con valvola flottante e gas ad alta pressione, offrendo migliori prestazioni termiche. Il bitubolare è più economico e comune. I test principali per verificare l'usura sono: il test di rimbalzo (spingere sul paraurti), l'ispezione visiva per perdite di olio e il test su piastra vibrante (Boge test). La sostituzione è raccomandata ogni 60.000-100.000 km.",
    studyTips:
      "Comprendi la differenza tra molla (accumula energia) e ammortizzatore (dissipa energia). Studia la costruzione di un ammortizzatore monotubo con le valvole in compressione ed estensione. Esercitati a riconoscere i sintomi di ammortizzatori usurati: rollio eccessivo, rimbalzo, consumo anomalo degli pneumatici.",
  },
  "mec-56": {
    explain:
      "Il pneumatico è l'unico contatto tra il veicolo e la strada, e deve garantire aderenza, comfort, efficienza e sicurezza. È composto da: battistrada (contatto con asfalto), fianchi (assorbimento laterale), tele di carcassa e cerchio metallico (tallone) per il fissaggio al cerchione.",
    deepen:
      "La sigla del pneumatico (es. 205/55 R16 91V) indica larghezza in mm, rapporto d'aspetto in %, tipo di costruzione (R=radiale), diametro cerchio in pollici, indice di carico e indice di velocità. Il TWI (Tread Wear Indicator) indica il limite minimo legale di usura (1,6 mm). I pneumatici run-flat consentono di percorrere fino a 80 km a 80 km/h con pressione zero.",
    studyTips:
      "Impara a leggere e interpretare la sigla completa del pneumatico esercitandoti con esempi reali. Studia la struttura interna del pneumatico radiale: tele di carcassa, cinture breaker, battistrada. Memorizza i controlli periodici: pressione (mensile), profondità battistrada, usura anomala e cause.",
  },
  "mec-57": {
    explain:
      "La geometria delle ruote definisce gli angoli con cui i pneumatici si appoggiano al suolo e influenza il comportamento di guida, la sicurezza e l'usura degli pneumatici. I parametri principali sono la convergenza/divergenza (toe), il campanatura (camber) e l'inclinazione del perno (caster e kingpin).",
    deepen:
      "La convergenza (toe-in) indica che le ruote sono leggermente avvicinate davanti; la divergenza (toe-out) il contrario. Il camber negativo (ruote inclinate verso l'interno in alto) migliora la tenuta in curva ma aumenta l'usura interna. Il caster positivo (perno sterzante inclinato all'indietro) migliora la stabilità rettilinea e il ritorno al centro dello sterzo.",
    studyTips:
      "Crea una tabella con tutti i parametri geometrici, il loro segno positivo/negativo, l'effetto sull'usura pneumatici e sull'handling. Studia come si misura e corregge la convergenza con le macchine per la geometria. Comprendi perché la convergenza varia tipicamente dopo impatti con buche o marciapiedi.",
  },
  "mec-58": {
    explain:
      "Il bilanciamento dei pneumatici elimina le oscillazioni causate da una distribuzione non uniforme del peso nella ruota-pneumatico. Il bilanciamento statico corregge le oscillazioni verticali, mentre quello dinamico corregge anche le oscillazioni laterali.",
    deepen:
      "La macchina per la bilanciatura ruota la ruota montata sul cerchione e misura le forze generate dallo squilibrio tramite sensori. Il tecnico applica masse di contrappeso (in piombo o in acciaio) sul bordo interno ed esterno del cerchione. Un bilanciamento scorretto provoca vibrazioni al volante (tipicamente tra 80-120 km/h) e usura a chiazze del battistrada.",
    studyTips:
      "Comprendi la differenza tra bilanciamento statico e dinamico con esempi pratici. Studia come si legge il display della macchina bilanciabatrice e dove posizionare i contrappesi. Memorizza i sintomi di sbilanciamento e la frequenza di controllo consigliata (ogni sostituzione pneumatici).",
  },
  "mec-59": {
    explain:
      "La carrozzeria del veicolo ha la doppia funzione di contenere abitacolo, motore e bagagli, e di proteggere gli occupanti in caso di incidente. Le strutture moderne usano il concetto di \"crash box\" con zone di deformazione programmata che assorbono l'energia dell'urto proteggendo il vano passeggeri.",
    deepen:
      "La scocca autoportante (monoscocca) è il tipo più diffuso: la struttura portante è integrata nella carrozzeria stessa, senza un telaio separato. I materiali moderni includono acciai ad alta resistenza (UHSS), alluminio e compositi in fibra di carbonio per ridurre il peso mantenendo la rigidità. Le celle di sopravvivenza (safety cell) e i pilastri A/B/C rinforzati proteggono l'abitacolo dall'intrusione.",
    studyTips:
      "Studia il concetto di crash box e zone di deformazione controllata: dove sono posizionate e perché. Confronta i materiali usati in carrozzeria (acciaio comune, UHSS, alluminio) e le loro proprietà. Ripassa la normativa EuroNCAP e cosa valuta nei crash test.",
  },
  "mec-60": {
    explain:
      "La verniciatura protegge la carrozzeria dalla corrosione e le conferisce l'aspetto estetico. Il processo prevede più strati: fosfatazione (preparazione superficie), cataforesi (primer antiruggine elettrodepositato), primer, base color e vernice trasparente (clear coat).",
    deepen:
      "La cataforesi è fondamentale: la carrozzeria immersa in una vasca elettrolitica riceve uno strato uniforme di primer anche nelle cavità interne, garantendo protezione anticorrosiva completa. La base color è sempre separate dal trasparente nelle verniciature a due strati (2K): la base dà il colore, il trasparente la brillantezza e la durevolezza. I colori metallici e perlescenti usano pigmenti in alluminio o mica che riflettono la luce in modo diverso.",
    studyTips:
      "Studia la sequenza completa del processo di verniciatura industriale: preparazione, cataforesi, primer, base, trasparente. Comprendi il principio della cataforesi e perché è superiore alla semplice immersione. Esercitati a riconoscere i difetti di verniciatura (buccia d'arancia, ritiro, colature) e le loro cause.",
  },
  "mec-61": {
    explain:
      "La riparazione della carrozzeria comprende il ripristino delle parti deformate da urti, grandinata o incidenti. Le tecniche principali sono: raddrizzatura (con banco di riscontro e estrattori), stuccatura, levigatura e verniciatura per ripristinare l'aspetto originale.",
    deepen:
      "Il banco di riscontro verifica l'allineamento geometrico della scocca confrontando le misure reali con i dati tecnici del costruttore: essenziale dopo incidenti gravi che modificano la geometria dei punti di ancoraggio. La PDR (Paintless Dent Removal) è una tecnica moderna per eliminare piccoli ammaccamenti senza verniciatura, usando attrezzi speciali che spingono la lamiera dall'interno.",
    studyTips:
      "Studia le fasi della riparazione di un danno medio: valutazione, smontaggio, raddrizzatura, stuccatura, levigatura, verniciatura. Comprendi come funziona il banco di riscontro e quali misure controlla. Approfondisci la tecnica PDR: quando è applicabile e i suoi vantaggi rispetto alla riparazione tradizionale.",
  },
  "mec-62": {
    explain:
      "La saldatura MIG/MAG (Metal Inert/Active Gas) è la tecnica più usata in carrozzeria per unire lamiere di acciaio e alluminio. Un filo metallico continuo viene fuso dall'arco elettrico e depositato nel giunto, con gas protettivo che impedisce l'ossidazione della saldatura.",
    deepen:
      "Il MIG usa gas inerte (argon) per leghe leggere come alluminio; il MAG usa gas attivo (miscela argon/CO₂) per acciaio. I parametri principali da regolare sono: tensione, velocità filo e portata del gas. Per le lamiere di carrozzeria (0,7-1,5 mm) si usano saldature a punti o a cordone intermittente per limitare il riscaldamento e le deformazioni.",
    studyTips:
      "Studia i parametri della saldatura MIG/MAG e come variarli in base allo spessore della lamiera. Comprendi la differenza tra saldatura continua e a punti e quando usare ciascuna in carrozzeria. Esercitati a riconoscere i difetti di saldatura (porosità, incollatura, spruzzo eccessivo) e come correggerli.",
  },
  "mec-63": {
    explain:
      "Il veicolo ibrido combina un motore termico (benzina o Diesel) con uno o più motori elettrici e una batteria. Il motore elettrico può spingere il veicolo a bassa velocità (zero emissioni), recuperare energia frenando (recupero energetico) e assistere il motore termico sotto carico.",
    deepen:
      "I tipi principali sono: mild hybrid (solo assistenza, non si muove in elettrico), full hybrid (può muoversi solo in elettrico per brevi tratti), plug-in hybrid (PHEV, batteria ricaricabile esternamente, autonomia elettrica fino a 50-80 km). Il sistema Toyota THS (Hybrid Synergy Drive) usa una trasmissione planetaria che ripartisce meccanicamente la potenza tra motore termico, motore/generatore e ruote.",
    studyTips:
      "Crea uno schema con i flussi di energia nelle diverse modalità di guida ibrida: solo elettrico, solo termico, combinato, rigenerazione. Confronta mild hybrid, full hybrid e PHEV: componenti aggiuntivi, autonomia elettrica e benefici. Studia il sistema Toyota THS come esempio di ibrido parallelo/serie.",
  },
  "mec-64": {
    explain:
      "Il veicolo elettrico (BEV) è mosso esclusivamente da motori elettrici alimentati da un pacco batterie. L'assenza di motore termico elimina le emissioni dirette, riduce la manutenzione e offre coppia immediata fin da fermo.",
    deepen:
      "Le batterie agli ioni di litio (Li-ion) sono lo standard: hanno alta densità energetica e cicli di ricarica elevati (500-1500 cicli). Il BMS (Battery Management System) monitora e bilancia le celle, gestisce temperatura e stato di carica. La ricarica rapida DC (fino a 350 kW) riduce i tempi a 15-30 minuti per l'80%, ma il calore generato accelera l'invecchiamento delle celle.",
    studyTips:
      "Studia i componenti del powertrain elettrico: batteria, inverter, motore elettrico e riduttore. Comprendi il ruolo del BMS nella sicurezza e durata della batteria. Ripassa i diversi livelli di ricarica (Level 1/2/3 e DC Fast Charging) e le relative potenze.",
  },
  "mec-65": {
    explain:
      "Nei veicoli ibridi, la gestione dell'energia ottimizza il trasferimento di potenza tra motore termico, motori elettrici e batteria per massimizzare l'efficienza e ridurre i consumi. La logica di controllo decide in ogni momento quale fonte di energia usare in base alla velocità, carico, stato della batteria e temperatura.",
    deepen:
      "Il recupero dell'energia in frenata (regenerative braking) converte l'energia cinetica in elettrica tramite il motore che funziona da generatore, ricaricando la batteria. Il SoC (State of Charge) della batteria viene mantenuto in una finestra ottimale (tipicamente 40-80%) per garantire capacità sia di recupero che di erogazione. La modalità \"EV\" permette la guida puramente elettrica finché la batteria ha carica sufficiente.",
    studyTips:
      "Studia i flussi di energia ibrida nelle diverse modalità con un diagramma Sankey semplificato. Comprendi il concetto di SoC e perché si mantiene in una finestra intermedia (non al 100% né allo 0%). Ripassa come il recupero frenante viene coordinato con i freni meccanici (brake blending).",
  },
  "mec-66": {
    explain:
      "I veicoli a gas usano GPL (gas di petrolio liquefatto, miscela di propano e butano) o metano (CNG, compressed natural gas) come carburante alternativo alla benzina. Il GPL si conserva liquido a bassa pressione (6-10 bar), mentre il metano richiede alta pressione (200-250 bar) in bombole rinforzate.",
    deepen:
      "I veicoli a gas bifuel hanno sia il serbatoio benzina che quello a gas: il motore parte a benzina e commuta automaticamente al gas quando raggiunge la temperatura operativa. Il metano offre autonomia inferiore ma emissioni di CO₂ inferiori del 20-25% rispetto alla benzina. Le bombole di metano devono superare collaudi periodici (ogni 4 anni) certificati dall'ISPESL.",
    studyTips:
      "Studia le differenze fisiche tra GPL e metano: stato fisico, pressione di stoccaggio, densità energetica. Comprendi la logica di funzionamento bifuel: quale carburante viene usato e quando. Ripassa le norme di sicurezza per i veicoli a gas: collaudi, installazioni omologate, parcheggi interrati vietati per GPL.",
  },
  "mec-67": {
    explain:
      "La sicurezza passiva comprende i sistemi che proteggono gli occupanti durante un incidente, senza intervenire prima dell'impatto. Le cinture di sicurezza trattenete il corpo, mentre gli airbag si gonflano istantaneamente per ridurre il contatto diretto con parti rigide dell'abitacolo.",
    deepen:
      "I pretensionatori delle cinture si attivano al momento dell'impatto (rilevato dall'accelerometro) per eliminare il lasco della cintura prima che il corpo si proietti in avanti. I limitatori di carico delle cinture rilasciano gradualmente la cintura per ridurre le lesioni toraciche da compressione. Gli airbag laterali, a tendina e per le ginocchia integrano i frontali per protezione completa in urti laterali e ribaltamenti.",
    studyTips:
      "Studia la sequenza di attivazione del sistema airbag: impatto, accelerometro, ECU airbag, pirotecnico, gonfiaggio. Comprendi come funziona il pretensionatore pirotecnico e il limitatore di carico insieme. Ripassa le diverse tipologie di airbag (frontale, laterale, tendina, ginocchia) e gli scenari di impatto in cui si attivano.",
  },
  "mec-68": {
    explain:
      "I sistemi ADAS (Advanced Driver Assistance Systems) usano sensori, radar, telecamere e LIDAR per rilevare l'ambiente intorno al veicolo e assistere il guidatore nella guida sicura. Esempi comuni: cruise control adattivo (ACC), avviso di collisione, frenata autonoma d'emergenza (AEB), mantenimento della corsia (LKA).",
    deepen:
      "Il radar millimetrico (77 GHz) rileva ostacoli fino a 200 metri anche in condizioni di nebbia e pioggia. Le telecamere stereo o mono riconoscono pedoni, ciclisti, segnali stradali e linee di carreggiata. Il LIDAR (usato nelle auto autonome) crea una mappa 3D dell'ambiente con precisione centimetrica. I sistemi ADAS sono classificati da SAE Level 0 (nessuna automazione) a Level 5 (guida completamente autonoma).",
    studyTips:
      "Studia i livelli SAE di automazione da 0 a 5 con esempi di veicoli commerciali per ogni livello. Confronta radar, telecamera e LIDAR: cosa rilevano, vantaggi e limiti in diverse condizioni meteo. Ripassa i sistemi ADAS più diffusi e le normative che ne rendono obbligatoria l'installazione (es. direttiva EU 2022/2100).",
  },
  "mec-69": {
    explain:
      "Il veicolo autonomo percepisce l'ambiente circostante tramite sensori (radar, LIDAR, telecamere), elabora le informazioni con algoritmi di intelligenza artificiale e prende decisioni di guida senza intervento umano. Il principio di funzionamento si basa su tre fasi: percezione, pianificazione e attuazione.",
    deepen:
      "La fusione dei sensori (sensor fusion) combina i dati di radar, LIDAR e telecamere per creare una rappresentazione affidabile del mondo esterno, compensando i limiti di ciascun sensore. La mappa HD (High Definition) ad alta precisione centimetrica è fondamentale per la localizzazione del veicolo. Le sfide principali sono: comportamento in condizioni meteo avverse, scenari imprevisti, responsabilità legale in caso di incidente e cybersicurezza.",
    studyTips:
      "Studia la pipeline di un sistema di guida autonoma: percezione → pianificazione → attuazione con esempi concreti. Comprendi il concetto di sensor fusion e perché la ridondanza dei sensori è necessaria per la sicurezza. Approfondisci le sfide etiche e legali della guida autonoma (es. dilemma del tram).",
  },
  "mec-70": {
    explain:
      "La manutenzione preventiva e programmata consiste nell'eseguire interventi di controllo e sostituzione a scadenze prefissate (km o tempo) per prevenire guasti e mantenere il veicolo in sicurezza. Il libretto di manutenzione del costruttore indica gli interventi obbligatori e le cadenze consigliate.",
    deepen:
      "Gli interventi tipici includono: cambio olio e filtro (ogni 10.000-30.000 km), sostituzione filtro aria, filtro carburante e filtro abitacolo, controllo e sostituzione delle candele, cinghia di distribuzione (ogni 5-10 anni o 100.000-150.000 km) e liquido freni (ogni 2 anni). Il piano di manutenzione viene aggiornato dal costruttore in base alle caratteristiche del motore e alle normative vigenti. La mancata manutenzione può invalidare la garanzia.",
    studyTips:
      "Crea una tabella delle scadenze di manutenzione per un'auto comune, indicando intervento, km e anni. Studia quali controlli vanno fatti a ogni tagliando e quali periodicamente senza smontaggio. Memorizza i sintomi di ritardo nella manutenzione (olio scuro, candele sporche, perdita di potenza) e le conseguenze dei ritardi.",
  },
};

export default meccanica31_70;
