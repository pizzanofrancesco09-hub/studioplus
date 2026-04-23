const informatica36_70 = {
  "inf-36": {
    explain:
      "Un firewall è un sistema di sicurezza che monitora e controlla il traffico di rete in entrata e in uscita, bloccando le connessioni non autorizzate. Funziona come un guardiano che decide quali dati possono entrare o uscire dalla rete. Esistono firewall hardware (dispositivi fisici) e software (programmi installati sul computer).",
    deepen:
      "I firewall moderni utilizzano tecniche avanzate come la stateful inspection, che analizza il contesto delle connessioni, e il deep packet inspection, che esamina il contenuto dei pacchetti dati. Possono essere configurati con regole precise basate su indirizzi IP, porte e protocolli. I Next-Generation Firewall (NGFW) integrano anche funzioni antivirus, rilevamento intrusioni e filtraggio delle applicazioni.",
    studyTips:
      "Disegna uno schema che mostri come il traffico di rete passa attraverso il firewall con le sue regole di filtraggio. Prova a configurare il firewall del tuo sistema operativo per capire come funzionano le regole praticamente. Studia i tipi di attacchi che i firewall proteggono (port scanning, DoS, spoofing) per capire meglio il perché di ogni regola.",
  },
  "inf-37": {
    explain:
      'Il cloud computing è un modello che permette di accedere a risorse informatiche (server, storage, applicazioni) via Internet senza possederle fisicamente. Invece di comprare hardware costoso, si "affitta" la potenza di calcolo da grandi data center remoti. I principali modelli sono IaaS (infrastruttura), PaaS (piattaforma) e SaaS (software come servizio).',
    deepen:
      "I provider cloud più importanti sono Amazon Web Services (AWS), Microsoft Azure e Google Cloud Platform. Il cloud offre vantaggi come scalabilità automatica, pagamento a consumo e alta disponibilità grazie alla ridondanza geografica. Tuttavia presenta sfide legate alla sicurezza dei dati, alla dipendenza dal provider (vendor lock-in) e alla conformità normativa (GDPR).",
    studyTips:
      "Crea un account gratuito su AWS, Google Cloud o Azure e sperimenta i servizi base — la pratica diretta è fondamentale. Disegna una tabella comparativa tra IaaS, PaaS e SaaS con esempi concreti per ciascuno. Studia i casi d'uso reali di aziende che usano il cloud per capire i vantaggi economici e tecnici.",
  },
  "inf-38": {
    explain:
      "Il Big Data si riferisce a enormi volumi di dati che non possono essere gestiti con i tradizionali strumenti informatici, caratterizzati dalle \"3 V\": Volume (quantità enorme), Velocità (generati in tempo reale) e Varietà (strutturati e non strutturati). L'analisi dei dati permette di estrarre informazioni utili e previsioni da questi enormi dataset. Aziende come Google, Amazon e Netflix basano i loro servizi sull'analisi dei Big Data.",
    deepen:
      "Le tecnologie principali per il Big Data includono Hadoop (framework per elaborazione distribuita), Spark (analisi in memoria, molto più veloce) e strumenti di visualizzazione come Tableau o Power BI. Il processo di analisi segue fasi precise: raccolta, pulizia (data cleaning), trasformazione, analisi e visualizzazione. Il ruolo del data scientist è diventato cruciale: combina statistica, programmazione e conoscenza del dominio applicativo.",
    studyTips:
      "Studia i concetti base di statistica descrittiva prima di affrontare il Big Data — sono la fondamenta di tutta l'analisi. Sperimenta con dataset pubblici su Kaggle per fare analisi pratiche con Python o R. Impara a usare almeno uno strumento di visualizzazione dati (Excel avanzato, Tableau Public, o matplotlib in Python) per presentare i risultati.",
  },
  "inf-39": {
    explain:
      "L'intelligenza artificiale (IA) è la capacità dei computer di svolgere compiti che normalmente richiederebbero l'intelligenza umana, come riconoscere immagini, comprendere il linguaggio o giocare a scacchi. Non si tratta di macchine \"pensanti\" nel senso umano, ma di algoritmi molto sofisticati addestrati su grandi quantità di dati. L'IA è divisa in IA debole (specializzata in un compito) e IA forte (teoricamente in grado di fare qualsiasi cosa, ancora non esistente).",
    deepen:
      "Le principali branche dell'IA includono il machine learning, il deep learning, il natural language processing e la computer vision. Il test di Turing, proposto da Alan Turing nel 1950, è il classico criterio per valutare se una macchina possa \"sembrare\" intelligente. Oggi l'IA è presente ovunque: nei motori di ricerca, nei sistemi di raccomandazione, nei veicoli autonomi e nella diagnostica medica.",
    studyTips:
      "Studia la storia dell'IA conoscendo i principali pionieri (Turing, McCarthy, Minsky) per capire come il campo si è evoluto. Sperimenta con strumenti no-code come Teachable Machine di Google per creare il tuo primo modello senza scrivere codice. Distingui sempre nella tua mente tra IA come viene rappresentata nei film e come funziona realmente — la differenza è enorme.",
  },
  "inf-40": {
    explain:
      'Il machine learning è una branca dell\'intelligenza artificiale in cui i computer imparano dai dati senza essere esplicitamente programmati per ogni compito. Invece di scrivere regole fisse, si fornisce al modello un grande dataset da cui "impara" autonomamente i pattern. I tre tipi principali sono apprendimento supervisionato, non supervisionato e per rinforzo.',
    deepen:
      "Nell'apprendimento supervisionato il modello viene addestrato su dati etichettati (es. foto di gatti etichettate come \"gatto\") per fare previsioni su nuovi dati. Gli algoritmi più comuni includono regressione lineare, alberi decisionali, SVM (Support Vector Machine) e Random Forest. La fase di validazione del modello è cruciale: si divide il dataset in training set, validation set e test set per evitare l'overfitting (il modello impara troppo bene i dati di training ma non generalizza).",
    studyTips:
      "Impara Python e la libreria scikit-learn — sono gli strumenti standard per il machine learning. Inizia con problemi semplici e dataset classici come Iris (classificazione fiori) o Housing Prices (regressione). Studia bene i concetti di overfitting, underfitting e cross-validation prima di procedere con modelli complessi.",
  },
  "inf-41": {
    explain:
      'Le reti neurali artificiali sono modelli computazionali ispirati al funzionamento del cervello umano, composti da strati di "neuroni" artificiali connessi tra loro. Ogni neurone riceve input, li elabora e passa l\'output al neurone successivo, modificando i "pesi" delle connessioni durante l\'addestramento. Le reti neurali profonde (deep learning) hanno strati multipli e sono alla base dei sistemi di IA più avanzati.',
    deepen:
      "Le architetture più importanti includono le reti convoluzionali (CNN) per il riconoscimento di immagini, le reti ricorrenti (RNN e LSTM) per sequenze temporali e testo, e i Transformer che sono alla base di modelli come GPT e BERT. L'addestramento avviene tramite backpropagation: l'errore viene propagato all'indietro per aggiustare i pesi. Servono enormi quantità di dati e potenza di calcolo (spesso GPU) per addestrare reti neurali profonde.",
    studyTips:
      "Studia prima l'algebra lineare e il calcolo (derivate, gradiente) poiché sono fondamentali per capire come funziona il training. Usa TensorFlow o PyTorch con i tutorial ufficiali — inizia con il classico problema di classificazione del dataset MNIST (cifre scritte a mano). Visualizza la rete che stai costruendo con strumenti come Netron o TensorBoard per capire meglio la struttura.",
  },
  "inf-42": {
    explain:
      "La computer grafica è il campo dell'informatica che si occupa della creazione e manipolazione di immagini tramite computer. La grafica vettoriale utilizza formule matematiche (curve di Bézier, equazioni geometriche) per descrivere le immagini, rendendole scalabili senza perdita di qualità. Al contrario, la grafica raster (bitmap) usa una griglia di pixel ed è adatta per fotografie ma perde qualità se ingrandita.",
    deepen:
      "I formati vettoriali più comuni sono SVG (per il web), PDF e AI (Adobe Illustrator). La grafica 3D aggiunge una dimensione e utilizza tecniche come il ray tracing per simulare la luce in modo realistico. Software professionali come Adobe Illustrator, CorelDRAW e Inkscape (gratuito open source) sono usati per la grafica vettoriale, mentre Blender è lo standard per la grafica 3D.",
    studyTips:
      "Impara i principi base del design (colore, tipografia, composizione) prima di concentrarti sugli strumenti tecnici. Sperimenta con Inkscape (gratuito) per creare loghi e illustrazioni vettoriali, iniziando da forme semplici. Confronta sempre una stessa immagine in versione vettoriale e raster ingrandita per capire concretamente la differenza di qualità.",
  },
  "inf-43": {
    explain:
      "L'elaborazione delle immagini digitali è il processo di analisi e modifica di immagini tramite algoritmi informatici. Le operazioni base includono filtraggio (sfocatura, nitidezza), rilevamento dei bordi, segmentazione (separare oggetti dallo sfondo) e trasformazioni geometriche. Queste tecniche sono usate in medicina (TAC, radiografie), sorveglianza, astronomia e produzione fotografica.",
    deepen:
      "Un'immagine digitale è rappresentata come una matrice di pixel, dove ogni pixel contiene valori numerici per i canali di colore (RGB) o luminosità. Gli istogrammi mostrano la distribuzione dei valori di luminosità e sono fondamentali per correggere esposizione e contrasto. Librerie come OpenCV (Python) e PIL/Pillow rendono accessibile l'elaborazione delle immagini, consentendo di applicare filtri, trasformazioni e riconoscimento di pattern.",
    studyTips:
      "Studia come è strutturata un'immagine digitale a livello di array numpy in Python — capire i pixel come numeri semplifica moltissimo i concetti. Sperimenta con OpenCV applicando filtri, sogliatura e rilevamento dei bordi su immagini reali. Studia i colori in diversi spazi (RGB, HSV, grayscale) e prova a convertire immagini tra questi spazi per capire le differenze.",
  },
  "inf-44": {
    explain:
      "La compressione dei dati è il processo di riduzione della dimensione di un file eliminando ridondanze o approssimando le informazioni. La compressione senza perdita (lossless) permette di ricostruire esattamente il file originale ed è usata per testi e programmi. La compressione con perdita (lossy) elimina alcune informazioni per ridurre di più la dimensione ed è usata per audio (MP3), video (MP4) e immagini (JPEG).",
    deepen:
      "Gli algoritmi lossless più noti sono Huffman coding (assegna codici più corti ai simboli più frequenti), LZ77/LZ78 (trovano pattern ripetuti) e DEFLATE (usato in ZIP e PNG). Per la compressione audio, MP3 sfrutta le limitazioni dell'udito umano eliminando frequenze difficilmente percepibili. Il formato JPEG comprime le immagini lavorando su blocchi 8×8 pixel con la trasformata discreta del coseno (DCT).",
    studyTips:
      "Studia l'algoritmo di Huffman passo dopo passo su carta — è il modo migliore per capire il principio della compressione lossless. Confronta visivamente immagini JPEG salvate con qualità diverse (100%, 70%, 30%) per vedere concretamente gli artefatti della compressione lossy. Comprimi gli stessi dati con diversi algoritmi (ZIP, 7z, RAR) e confronta i risultati per capire le differenze pratiche.",
  },
  "inf-45": {
    explain:
      "I sistemi embedded sono computer integrati all'interno di dispositivi con funzione specifica, come una lavatrice, un'automobile o un semaforo. I microcontrollori (come Arduino o i chip nei telefoni) sono il cuore di questi sistemi: integrano processore, memoria e periferiche di I/O in un singolo chip. A differenza dei PC, i sistemi embedded devono essere affidabili, efficienti in termini di energia e spesso rispettare vincoli di tempo reale.",
    deepen:
      "I sistemi embedded possono usare un sistema operativo in tempo reale (RTOS) come FreeRTOS per gestire task con requisiti temporali precisi. La programmazione in C e C++ è predominante in questo campo per il controllo fine delle risorse hardware. Arduino (per prototipazione) e Raspberry Pi (Linux completo su scheda piccola) sono le piattaforme più popolari per imparare — mentre in produzione si usano microcontrollori come STM32, PIC o ESP32.",
    studyTips:
      "Inizia con Arduino e il linguaggio C per fare esperimenti pratici con LED, sensori e motori — l'hardware pratico accelera enormemente l'apprendimento. Studia i fondamenti dell'elettronica digitale (segnali digitali, GPIO, PWM, I2C, SPI) perché sono il ponte tra software e hardware. Leggi sempre i datasheet dei componenti che usi — imparare a leggere documentazione tecnica è una competenza fondamentale nel campo.",
  },
  "inf-46": {
    explain:
      "L'Internet of Things (IoT) è la rete di oggetti fisici connessi a Internet che raccolgono e scambiano dati: termostati, lampade intelligenti, sensori industriali, veicoli connessi. Ogni oggetto IoT ha sensori per raccogliere dati, capacità di elaborazione locale e connettività di rete. Si stima che ci siano decine di miliardi di dispositivi IoT nel mondo, con numeri in costante crescita.",
    deepen:
      "I protocolli di comunicazione IoT più usati sono MQTT (leggero, per reti con larghezza di banda limitata), CoAP e HTTP/REST. Le piattaforme cloud come AWS IoT, Azure IoT Hub e Google Cloud IoT gestiscono enormi flotte di dispositivi raccogliendo e analizzando i dati. La sicurezza è una sfida critica nell'IoT: molti dispositivi hanno risorse limitate e spesso vengono tralasciati aggiornamenti di sicurezza, rendendoli vulnerabili.",
    studyTips:
      "Costruisci un progetto IoT semplice con un Raspberry Pi o un ESP8266/ESP32 connettendo sensori di temperatura e inviando dati a un server MQTT. Studia i protocolli di rete IoT confrontandoli con HTTP standard per capire perché sono stati progettati diversamente. Analizza i casi di sicurezza IoT reali (attacchi alla botnet Mirai) per capire le vulnerabilità tipiche e come difendersi.",
  },
  "inf-47": {
    explain:
      "La blockchain è una struttura dati distribuita che memorizza informazioni in blocchi collegati crittograficamente in una catena immutabile. Non c'è un server centrale: copie identiche del registro esistono su migliaia di computer (nodi) in tutto il mondo. Le criptovalute come Bitcoin ed Ethereum usano la blockchain per registrare transazioni in modo sicuro e trasparente senza bisogno di una banca.",
    deepen:
      "Ogni blocco contiene un hash crittografico del blocco precedente, rendendo praticamente impossibile alterare i dati storici senza invalidare tutta la catena. I meccanismi di consenso (Proof of Work, Proof of Stake) decidono quale nodo ha il diritto di aggiungere il prossimo blocco. Gli smart contract (Ethereum) sono programmi che si eseguono automaticamente sulla blockchain quando si verificano determinate condizioni, abilitando applicazioni decentralizzate (DApps) senza intermediari.",
    studyTips:
      "Studia come funziona l'hashing crittografico (SHA-256) e come viene usato per collegare i blocchi — è il cuore della sicurezza blockchain. Usa strumenti online per visualizzare la blockchain di Bitcoin e analizzare transazioni reali, così capisci concretamente come funziona. Distingui tra la tecnologia blockchain (utile) e le speculazioni sulle criptovalute — studia i casi d'uso reali in settori come supply chain, voto digitale e contratti.",
  },
  "inf-48": {
    explain:
      "Il quantum computing sfrutta i principi della meccanica quantistica (sovrapposizione e entanglement) per eseguire calcoli impossibili per i computer classici. A differenza dei bit classici (0 o 1), i qubit possono essere in sovrapposizione di 0 e 1 simultaneamente, permettendo di elaborare molte possibilità in parallelo. I computer quantistici sono utili per crittografia, simulazione molecolare, ottimizzazione e IA — non per i compiti quotidiani.",
    deepen:
      "I computer quantistici più avanzati sono sviluppati da IBM, Google e Microsoft. L'algoritmo di Shor può fattorizzare numeri enormi in tempo polinomiale, minacciando la crittografia RSA. L'errore quantistico (decoerenza) è la sfida principale: i qubit sono estremamente sensibili alle perturbazioni ambientali e richiedono temperature vicino allo zero assoluto (-273°C). IBM offre accesso a computer quantistici reali attraverso IBM Quantum Experience.",
    studyTips:
      "Inizia con i concetti base della meccanica quantistica (sovrapposizione, entanglement, misura) prima di affrontare gli aspetti computazionali. Usa IBM Quantum Experience per programmare circuiti quantistici elementari con Qiskit (Python) su hardware reale. Studia l'algoritmo di Grover (ricerca) e di Shor (fattorizzazione) come esempi concreti di vantaggio quantistico rispetto all'informatica classica.",
  },
  "inf-49": {
    explain:
      "I sistemi operativi (SO) sono il software fondamentale che gestisce l'hardware del computer e fornisce servizi alle applicazioni. Windows è il SO più diffuso nei PC (Microsoft), Linux è open source e domina i server e i sistemi embedded, mentre macOS è il SO di Apple per Mac. Tutti e tre gestiscono processi, memoria, file system e dispositivi di I/O, ma con filosofie e architetture diverse.",
    deepen:
      "Il kernel è il nucleo del SO che comunica direttamente con l'hardware; Linux usa un kernel monolitico modulare, mentre macOS usa un kernel ibrido (XNU). Il file system determina come i dati vengono organizzati: NTFS (Windows), ext4 (Linux), APFS (macOS moderni). Linux è fondamentale per i professionisti IT: la maggior parte dei server web, cloud e dispositivi Android ne è derivata, e la conoscenza della riga di comando (bash) è una competenza indispensabile.",
    studyTips:
      "Installa una distribuzione Linux (Ubuntu o Fedora) in una macchina virtuale e usala regolarmente per abituarti alla riga di comando. Studia i comandi base di bash (ls, cd, cp, mv, grep, chmod, ps, top) e i permessi dei file — sono fondamentali per qualsiasi carriera IT. Confronta la gestione dei processi, della memoria e del file system nei tre SO principali per capire i principi comuni e le differenze architetturali.",
  },
  "inf-50": {
    explain:
      "La virtualizzazione è la tecnologia che permette di eseguire più sistemi operativi virtuali (macchine virtuali, VM) su un singolo hardware fisico, isolati tra loro. Ogni VM crede di avere il proprio hardware dedicato, ma in realtà condivide le risorse fisiche gestite dall'hypervisor. Questo permette di ottimizzare l'utilizzo dell'hardware, fare test senza rischi e creare ambienti isolati per lo sviluppo.",
    deepen:
      "I due tipi di hypervisor sono di tipo 1 (bare-metal, gira direttamente sull'hardware: VMware ESXi, Hyper-V) e di tipo 2 (gira sopra un SO host: VirtualBox, VMware Workstation). I container (Docker) sono un'alternativa più leggera alle VM: condividono il kernel del SO host e sono molto più veloci da avviare. Kubernetes è il sistema standard per orchestrare centinaia o migliaia di container in ambienti di produzione cloud.",
    studyTips:
      'Installa VirtualBox (gratuito) e crea una VM con Ubuntu per fare esperimenti sicuri senza rischiare il tuo sistema principale. Impara Docker con i tutorial ufficiali — i container sono diventati fondamentali nello sviluppo software moderno. Studia il concetto di snapshot nelle VM: ti permette di fare "save state" e tornare indietro, fondamentale per test e sperimentazioni.',
  },
  "inf-51": {
    explain:
      "DevOps è una cultura e insieme di pratiche che unisce lo sviluppo software (Dev) e le operazioni IT (Ops) per consegnare software più velocemente e in modo più affidabile. Il ciclo di vita del software (SDLC) comprende fasi di pianificazione, sviluppo, test, deployment e monitoring in loop continuo. L'obiettivo è l'integrazione continua (CI) e il deployment continuo (CD), dove ogni modifica al codice viene testata e rilasciata automaticamente.",
    deepen:
      "Gli strumenti fondamentali del DevOps includono Git (versionamento), Jenkins/GitHub Actions (CI/CD pipeline), Docker (containerizzazione), Kubernetes (orchestrazione) e Terraform (infrastructure as code). Il monitoring con strumenti come Prometheus, Grafana e ELK Stack permette di rilevare problemi in produzione in tempo reale. La cultura DevOps enfatizza la collaborazione, l'automazione, la misurazione e la condivisione delle responsabilità tra sviluppatori e operations.",
    studyTips:
      "Crea una pipeline CI/CD semplice con GitHub Actions che esegua automaticamente i test a ogni push — è il modo migliore per capire il concetto nella pratica. Studia l'infrastruttura come codice (IaC) con Terraform o Ansible per capire come si gestiscono i server in modo programmabile. Segui le pratiche Agile/Scrum insieme al DevOps per capire come si integrano nel ciclo di sviluppo moderno.",
  },
  "inf-52": {
    explain:
      "Il test del software è il processo di verifica che un programma funzioni correttamente e soddisfi i requisiti previsti. I test unitari verificano singole funzioni o classi, i test di integrazione verificano l'interazione tra componenti, e i test di sistema (o end-to-end) verificano l'intero sistema come lo userebbe l'utente. Scrivere test è fondamentale: un software senza test è fragile e ogni modifica rischia di rompere qualcosa senza accorgersene.",
    deepen:
      "Il Test-Driven Development (TDD) è una pratica in cui si scrive prima il test e poi il codice che lo fa passare, portando a codice più modulare e testabile. I principali framework di test sono JUnit (Java), pytest (Python), Jest (JavaScript) e xUnit. La code coverage misura la percentuale di codice coperta dai test — un valore alto non garantisce qualità, ma aiuta a identificare parti non testate. I test di regressione assicurano che le modifiche non rompano funzionalità già funzionanti.",
    studyTips:
      "Inizia a scrivere test unitari per funzioni che già hai scritto — è il modo più semplice per capire il valore pratico dei test. Studia il principio FIRST per i buoni test unitari: Fast, Independent, Repeatable, Self-validating, Timely. Prova il TDD su un piccolo progetto: scrivi prima i test, poi l'implementazione — la mentalità cambierà completamente il tuo approccio alla progettazione del codice.",
  },
  "inf-53": {
    explain:
      'Il versioning è il sistema per tracciare le modifiche al codice sorgente nel tempo, permettendo di tornare a versioni precedenti e collaborare con altri sviluppatori. Git è lo strumento di version control più usato al mondo: ogni modifica viene salvata come "commit" con un messaggio descrittivo. GitHub, GitLab e Bitbucket sono piattaforme web che ospitano repository Git e aggiungono funzionalità di collaborazione come pull request e code review.',
    deepen:
      "Il branching è una funzionalità chiave di Git: si lavora su rami separati (branch) senza modificare il codice principale (main/master), poi si fa il merge quando il lavoro è pronto. Git Flow e GitHub Flow sono strategie di branching standard per team professionali. I comandi fondamentali sono: git init, clone, add, commit, push, pull, branch, merge, rebase e stash — ogni professionista IT deve conoscerli a memoria.",
    studyTips:
      "Inizia a usare Git per ogni tuo progetto, anche personale e piccolo — l'abitudine si costruisce con la pratica quotidiana. Studia i comandi visualizzando il grafo delle commit con git log --graph o strumenti come GitKraken per capire visivamente la struttura del repository. Simula un conflitto di merge e risolvilo manualmente — è la situazione più difficile che incontrerai lavorando in team e devi essere pronto.",
  },
  "inf-54": {
    explain:
      "Le architetture software definiscono come vengono organizzate e strutturate le parti di un'applicazione. MVC (Model-View-Controller) separa i dati (Model), l'interfaccia (View) e la logica di controllo (Controller) per rendere il codice più organizzato e manutenibile. I microservizi dividono un'applicazione in servizi piccoli e indipendenti che comunicano via API, al contrario delle applicazioni monolitiche dove tutto è unito.",
    deepen:
      "I pattern architetturali più comuni includono anche Repository Pattern, Factory, Observer e Singleton. I microservizi offrono vantaggi come deployment indipendente, scalabilità selettiva e isolamento dei guasti, ma aumentano la complessità operativa (service discovery, comunicazione di rete, distributed tracing). Framework come Spring Boot (Java), Django (Python) e Express (Node.js) implementano MVC e altri pattern in modo nativo, aiutando gli sviluppatori a seguire le best practice.",
    studyTips:
      "Costruisci una semplice applicazione web usando MVC, identificando chiaramente quali file appartengono a Model, View e Controller. Studia il principio SOLID (Single responsibility, Open-closed, Liskov, Interface segregation, Dependency inversion) — è la base per scrivere codice manutenibile. Analizza un progetto open source grande su GitHub per vedere come le architetture vengono applicate nella realtà.",
  },
  "inf-55": {
    explain:
      "Le API (Application Programming Interface) sono interfacce che permettono a programmi diversi di comunicare tra loro. Un Web Service è un'API accessibile via Internet usando protocolli standard come HTTP. REST (Representational State Transfer) è l'architettura più usata per le API web: usa metodi HTTP (GET, POST, PUT, DELETE) e restituisce dati in formato JSON o XML.",
    deepen:
      "SOAP è un protocollo più vecchio e rigido rispetto a REST, ancora usato in ambienti enterprise. GraphQL è un'alternativa moderna a REST che permette al client di richiedere esattamente i dati di cui ha bisogno. L'autenticazione delle API avviene tipicamente tramite API Key, OAuth 2.0 o JWT (JSON Web Token). Strumenti come Postman, Insomnia o curl sono fondamentali per testare le API durante lo sviluppo.",
    studyTips:
      "Usa Postman per fare richieste a API pubbliche gratuite (OpenWeather, JSONPlaceholder, Pokémon API) e analizza le risposte JSON. Costruisci una semplice API REST con Flask (Python) o Express (Node.js) che gestisca operazioni CRUD — è l'esercizio fondamentale per capire come funzionano lato server. Studia la documentazione di un'API ben fatta (Stripe, Twilio, GitHub) come modello per la struttura e la chiarezza della documentazione.",
  },
  "inf-56": {
    explain:
      "Lo sviluppo di app mobile riguarda la creazione di applicazioni per smartphone e tablet su piattaforme iOS (Apple) e Android (Google). Esistono approcci nativi (Swift/Objective-C per iOS, Kotlin/Java per Android), ibridi (React Native, Flutter) e web-based (Progressive Web App). Le app mobile hanno accesso a funzionalità hardware del dispositivo come GPS, camera, sensori e notifiche push.",
    deepen:
      "Flutter (Dart, Google) e React Native (JavaScript, Meta) sono i framework cross-platform più usati: si scrive una sola codebase che funziona su iOS e Android. Le app vengono distribuite attraverso gli store ufficiali (App Store di Apple, Google Play Store) dopo un processo di revisione. Le Progressive Web App (PWA) sono siti web che si comportano come app native senza passare dagli store, ma con accesso limitato all'hardware del dispositivo.",
    studyTips:
      "Inizia con Flutter o React Native piuttosto che con lo sviluppo nativo — ti permette di creare app per entrambe le piattaforme imparando un solo framework. Studia i design guideline ufficiali di Apple (Human Interface Guidelines) e Google (Material Design) per creare interfacce native e intuitive. Pubblica la tua prima app sullo store (anche gratuita) per vivere l'intero processo: sviluppo, testing, screenshot, descrizione e submission.",
  },
  "inf-57": {
    explain:
      "L'accessibilità digitale (a11y) garantisce che siti web, app e documenti digitali possano essere utilizzati da persone con disabilità visive, uditive, motorie o cognitive. Seguire le linee guida WCAG (Web Content Accessibility Guidelines) significa assicurarsi che i contenuti siano percepibili, utilizzabili, comprensibili e robusti. Non è solo una questione etica: in molti paesi è un obbligo legale per i siti pubblici e aziendali.",
    deepen:
      "Le pratiche chiave includono: alt text per le immagini (per screen reader), contrasto sufficiente tra testo e sfondo (4.5:1 secondo WCAG AA), navigazione via tastiera, focus visibile, etichette per i form e struttura semantica HTML corretta. Gli screen reader (NVDA, JAWS, VoiceOver) leggono il contenuto ad alta voce per persone non vedenti — testare l'app con un screen reader è il modo migliore per identificare problemi reali. Gli strumenti automatici come axe, Lighthouse e WAVE rilevano molti problemi ma non tutti — il test manuale rimane indispensabile.",
    studyTips:
      "Naviga un sito web usando solo la tastiera (Tab, Invio, Frecce) senza usare il mouse — scoprirai immediatamente se l'accessibilità è stata curata. Installa un'estensione di screen reader (NVDA è gratuito su Windows) e prova a usare un sito con gli occhi chiusi — è un'esperienza illuminante. Usa Lighthouse in Chrome DevTools per ottenere un report di accessibilità del tuo sito e correggi tutti i problemi segnalati.",
  },
  "inf-58": {
    explain:
      "L'etica informatica studia le implicazioni morali e sociali delle tecnologie digitali, mentre la privacy riguarda il diritto delle persone a controllare i propri dati personali. I temi principali includono la raccolta e l'uso dei dati, la sorveglianza digitale, il bias negli algoritmi di IA, la responsabilità nei sistemi automatizzati e la proprietà intellettuale del software. In Europa, il GDPR (Regolamento Generale sulla Protezione dei Dati) è la principale normativa sulla privacy dei dati personali.",
    deepen:
      'Il bias algoritmico si verifica quando i sistemi di IA prendono decisioni discriminatorie a causa di dati di addestramento non rappresentativi — ci sono casi documentati in sistemi di selezione del personale, concessione di prestiti e riconoscimento facciale. Il principio del Privacy by Design richiede di integrare la protezione dei dati fin dalle prime fasi di sviluppo, non aggiungerla in seguito. I diritti GDPR includono: accesso ai dati, rettifica, cancellazione ("diritto all\'oblio"), portabilità e opposizione al trattamento automatizzato.',
    studyTips:
      "Leggi il testo del GDPR (è disponibile gratuitamente online) focalizzandoti sulle definizioni di dato personale, trattamento e i diritti degli interessati. Analizza le politiche sulla privacy di servizi che usi ogni giorno (Google, Facebook) per capire quali dati raccolgono e come li usano. Studia casi reali di violazioni etiche nell'informatica (Cambridge Analytica, facial recognition nei servizi pubblici) per sviluppare un senso critico.",
  },
  "inf-59": {
    explain:
      "Il software open source ha il codice sorgente pubblicamente disponibile, che chiunque può leggere, modificare e redistribuire secondo i termini della licenza. Al contrario, il software proprietario (closed source) non rende disponibile il codice e limita fortemente l'uso. Linux, Firefox, Android, Apache, MySQL e Python sono esempi famosi di software open source che alimentano gran parte di Internet.",
    deepen:
      "Le licenze open source più importanti sono GNU GPL (modifiche devono rimanere open source), MIT e Apache (più permissive, permettono uso in software proprietario), e Creative Commons (per contenuti non software). Il modello open source ha rivoluzionato lo sviluppo software: GitHub ospita milioni di progetti open source e contribuire a progetti open source è uno dei modi migliori per imparare e costruire un portfolio professionale. Il copyleft è il principio che impone alle versioni modificate di mantenere la stessa licenza libera.",
    studyTips:
      'Trova un progetto open source che usi regolarmente su GitHub e leggi il codice sorgente — capire come funziona "dentro" è un enorme acceleratore dell\'apprendimento. Contribuisci a un progetto open source risolvendo anche solo piccoli bug o migliorando la documentazione — la prima contribuzione è la più difficile, ma poi diventa naturale. Studia le differenze tra licenze (MIT, GPL, Apache) per capire quali diritti hai quando usi o modifichi software open source.',
  },
  "inf-60": {
    explain:
      'La stampa 3D (manifattura additiva) crea oggetti fisici tridimensionali aggiungendo materiale strato per strato a partire da un modello digitale 3D. Il processo inizia con la progettazione del modello in software CAD (come Fusion 360, Blender o Tinkercad), poi un software "slicer" converte il modello in istruzioni per la stampante. I materiali più comuni sono PLA e ABS (plastica), ma esistono stampanti per metallo, ceramica, gomma e persino cibo.',
    deepen:
      "Le tecnologie di stampa 3D principali sono FDM (Fused Deposition Modeling, la più diffusa per uso casalingo), SLA/DLP (resina indurendo con luce UV, alta precisione) e SLS (sinterizzazione laser su polvere, per metalli e nylon di qualità professionale). Il formato standard per i file di stampa 3D è STL. Piattaforme come Thingiverse e MyMiniFactory offrono migliaia di modelli gratuiti da scaricare e stampare. La stampa 3D sta rivoluzionando prototipazione, medicina (protesi personalizzate), architettura e industria.",
    studyTips:
      "Inizia con Tinkercad (gratuito, online) per progettare modelli 3D semplici — è intuitivo e non richiede installazione. Se hai accesso a una stampante 3D (molti FabLab e biblioteche ne offrono una), stampa i tuoi modelli e scopri le sfide pratiche (supporti, orientamento, ritiro del materiale). Studia la differenza tra modellazione geometrica/CAD (per oggetti tecnici precisi) e scultura digitale (Blender/ZBrush, per forme organiche) per scegliere l'approccio giusto al tuo progetto.",
  },
  "inf-61": {
    explain:
      "La realtà virtuale (VR) crea ambienti digitali completamente immersivi in cui l'utente è immerso tramite visori (come Meta Quest, PlayStation VR o HTC Vive). La realtà aumentata (AR) sovrappone elementi digitali al mondo reale, visibili tramite smartphone (Pokémon Go, filtri Instagram) o occhiali smart (Microsoft HoloLens, Apple Vision Pro). La realtà mista (MR) combina entrambe, permettendo agli oggetti digitali di interagire con l'ambiente fisico.",
    deepen:
      "Lo sviluppo VR/AR usa motori di gioco come Unity e Unreal Engine con SDK specifici (Oculus SDK, ARKit di Apple, ARCore di Google). Le sfide tecniche principali sono il motion sickness (nausea da movimento), la latenza (deve essere sotto 20ms per evitare malessere) e il rendering in alta risoluzione a 90+ fps. Le applicazioni vanno oltre i giochi: training medico, architettura, educazione, simulatori di guida e terapia per fobie.",
    studyTips:
      "Inizia con Unity e il pacchetto AR Foundation per creare una semplice app AR sul tuo smartphone — è gratuito e non richiede hardware speciale. Studia i principi di UX per VR/AR che sono diversi da quelli web: l'utente è immerso nello spazio 3D e le interazioni devono essere intuitive senza un mouse o una tastiera. Analizza casi d'uso aziendali della VR/AR (training chirurgico, progettazione architettonica, formazione industriale) per capire dove sta il valore reale oltre i giochi.",
  },
  "inf-62": {
    explain:
      "La robotica è il campo interdisciplinare che combina meccanica, elettronica e informatica per progettare e costruire macchine capaci di eseguire compiti autonomamente o semi-autonomamente. I robot moderni possono essere industriali (bracci robotici in fabbriche), di servizio (aspirapolvere robot, droni), medici (sistemi chirurgici) o umanoidi (ricerca). La programmazione di un robot richiede la gestione di sensori, attuatori, navigazione e spesso algoritmi di IA.",
    deepen:
      "ROS (Robot Operating System) è il framework open source standard per la programmazione di robot — fornisce librerie, strumenti e comunicazione tra componenti del robot. La cinematica studia il movimento dei robot: cinematica diretta (dati gli angoli delle giunture, qual è la posizione dell'end-effector?) e inversa (data una posizione target, quali angoli devo impostare?). La navigazione autonoma usa tecniche come SLAM (Simultaneous Localization and Mapping) per costruire una mappa dell'ambiente e localizzarsi contemporaneamente.",
    studyTips:
      "Inizia con kit robotici educativi come LEGO Mindstorms o Makeblock per capire i principi base di sensori, attuatori e programmazione in modo pratico. Studia Python e poi ROS per la programmazione avanzata — tutta la comunità robotica professionale usa questi strumenti. Simula robot in ambienti virtuali con Gazebo (integrato con ROS) prima di passare all'hardware fisico, così puoi fare esperimenti senza rompere nulla.",
  },
  "inf-63": {
    explain:
      "L'automazione industriale usa sistemi informatici e macchine per controllare processi produttivi con minimo intervento umano. I PLC (Programmable Logic Controller) sono computer industriali robusti programmati per controllare macchinari in modo preciso e affidabile in ambienti difficili. I sistemi SCADA (Supervisory Control and Data Acquisition) permettono di monitorare e controllare impianti industriali a distanza tramite interfacce grafiche.",
    deepen:
      "Il modello di automazione si struttura in livelli: il livello di campo (sensori e attuatori), il livello di controllo (PLC e DCS), il livello di supervisione (SCADA e HMI) e il livello di gestione (ERP e MES). Industria 4.0 è il paradigma della fabbrica intelligente che integra IoT, Big Data, IA e cloud nell'automazione industriale. La cybersecurity degli impianti industriali (OT security) è diventata critica: gli attacchi informatici a infrastrutture come centrali elettriche o gasdotti possono causare danni fisici reali.",
    studyTips:
      "Studia il linguaggio Ladder Diagram (LD) per la programmazione PLC — è il più diffuso e visivamente intuitivo poiché imita i vecchi schemi a relè. Impara i protocolli di comunicazione industriali (Modbus, Profibus, OPC-UA) che sono diversi dai protocolli IT standard. Cerca simulatori PLC gratuiti come OpenPLC o CODESYS per fare pratica senza hardware costoso.",
  },
  "inf-64": {
    explain:
      "I sistemi di raccomandazione sono algoritmi che suggeriscono contenuti personalizzati agli utenti basandosi sui loro comportamenti e preferenze passate. Netflix usa un sistema di raccomandazione per suggerire film, Amazon per prodotti, Spotify per musica e YouTube per video. Esistono due approcci principali: collaborative filtering (basato sul comportamento di utenti simili) e content-based filtering (basato sulle caratteristiche degli elementi che ti sono piaciuti).",
    deepen:
      'Il collaborative filtering risolve il "problema della matrice sparsa": non tutti gli utenti valutano tutti i prodotti, quindi bisogna stimare le valutazioni mancanti. La matrix factorization (SVD, NMF) è una tecnica efficace che scompone la matrice utente-elemento in fattori latenti. Il problema del cold start è una sfida tipica: come raccomandare qualcosa a un nuovo utente senza nessuna storia? Le soluzioni includono chiedere preferenze iniziali, usare dati demografici o raccomandare contenuti popolari.',
    studyTips:
      "Implementa un sistema di raccomandazione base con Python usando la libreria Surprise o scikit-learn su dataset pubblici come MovieLens. Studia le metriche di valutazione dei sistemi di raccomandazione: MAE, RMSE per la predizione dei rating e Precision@K, Recall@K per la qualità delle liste. Analizza come Netflix, Amazon e Spotify descrivono i loro sistemi di raccomandazione nei blog tecnici pubblici — sono risorse preziose e gratuite.",
  },
  "inf-65": {
    explain:
      "Il Natural Language Processing (NLP) è la branca dell'IA che permette ai computer di comprendere, interpretare e generare il linguaggio umano. Applicazioni NLP includono traduzione automatica (Google Translate), assistenti vocali (Siri, Alexa), analisi del sentiment, riassunto automatico di testi e chatbot. I modelli linguistici di grandi dimensioni (LLM) come GPT-4 hanno rivoluzionato il campo, dimostrando capacità di comprensione e generazione del testo sorprendenti.",
    deepen:
      "La pipeline NLP classica comprende tokenizzazione (suddividere il testo in parole/sottounità), lemmatizzazione, rimozione delle stopword, POS tagging (tag morfologici) e parsing sintattico. I Transformer, introdotti nel 2017 con il paper \"Attention is All You Need\", sono l'architettura alla base di tutti i modelli LLM moderni. Il meccanismo di attenzione permette al modello di pesare l'importanza di ogni parola nel contesto della frase intera — è questo che li rende così efficaci.",
    studyTips:
      "Inizia con la libreria NLTK o spaCy (Python) per fare operazioni NLP base su testi reali: tokenizzazione, rimozione stopword, frequency analysis. Studia il modello Word2Vec per capire come le parole vengono rappresentate come vettori nello spazio semantico — \"king - man + woman = queen\" è l'esempio classico. Usa l'API di Hugging Face per sperimentare con modelli pre-addestrati (sentiment analysis, ner, translation) senza dover addestrare nulla da zero.",
  },
  "inf-66": {
    explain:
      'La computer vision è la branca dell\'IA che permette ai computer di "vedere" e interpretare il contenuto di immagini e video. Applicazioni pratiche includono riconoscimento facciale, veicoli autonomi, controllo qualità in fabbrica, diagnostica medica tramite immagini e riconoscimento di oggetti. Le reti neurali convoluzionali (CNN) sono la tecnologia chiave che ha reso possibile il riconoscimento di immagini con accuratezza paragonabile o superiore a quella umana.',
    deepen:
      "I task fondamentali di computer vision sono: classificazione (che oggetto è?), object detection (dove si trovano gli oggetti nell'immagine?), segmentazione (a quale pixel appartiene ogni oggetto?) e pose estimation (la posizione del corpo umano). Architetture CNN famose includono AlexNet, VGG, ResNet, e più recentemente i Vision Transformer (ViT). La tecnica del transfer learning permette di usare modelli pre-addestrati su ImageNet (milioni di immagini) come base per problemi specifici, riducendo enormemente i dati e il tempo necessari.",
    studyTips:
      "Usa OpenCV per operazioni base (lettura immagini, filtri, rilevamento bordi) e PyTorch/TensorFlow per le reti neurali. Inizia con la classificazione di immagini usando un modello ResNet pre-addestrato con transfer learning — puoi ottenere buoni risultati anche con poche centinaia di immagini. Sperimenta con il dataset CIFAR-10 (60.000 immagini in 10 classi) per addestrare e valutare modelli CNN di diversa complessità.",
  },
  "inf-67": {
    explain:
      "La sicurezza delle applicazioni web protegge i siti e le app web da attacchi informatici che possono compromettere dati, funzionalità o disponibilità del servizio. I vulnerabilità più comuni sono elencate nella OWASP Top 10: SQL injection, Cross-Site Scripting (XSS), autenticazione non sicura, broken access control e molti altri. Un'applicazione web sicura deve validare tutti gli input, proteggere i dati sensibili e implementare correttamente autenticazione e autorizzazione.",
    deepen:
      "SQL injection permette agli attaccanti di iniettare comandi SQL malevoli nei form di input per leggere o modificare il database — la protezione è usare query parametrizzate o ORM. XSS inietta script JavaScript malevoli nelle pagine web che vengono eseguiti nel browser di altri utenti — la protezione è fare escaping dell'output e impostare Content Security Policy. HTTPS con TLS è obbligatorio per proteggere i dati in transito, e le password devono essere hasinate con algoritmi sicuri (bcrypt, Argon2) mai MD5 o SHA1 plain.",
    studyTips:
      "Studia la OWASP Top 10 nel dettaglio — è la guida di riferimento per la sicurezza web e conoscerla è fondamentale per qualsiasi sviluppatore web. Usa OWASP WebGoat o DVWA (Damn Vulnerable Web Application) per praticare attacchi in un ambiente sicuro e capire come funzionano dall'interno. Imposta un'analisi statica del codice con strumenti come Bandit (Python) o SonarQube nel tuo workflow di sviluppo per rilevare vulnerabilità automaticamente.",
  },
  "inf-68": {
    explain:
      "L'hacking etico (ethical hacking o penetration testing) è il processo autorizzato di testare la sicurezza di sistemi informatici simulando attacchi reali per trovare vulnerabilità prima che lo facciano i malintenzionati. I penetration tester usano le stesse tecniche degli hacker malintenzionati, ma con l'esplicito permesso del proprietario del sistema. Il processo si divide in fasi: ricognizione, scansione, sfruttamento delle vulnerabilità, post-exploitation e report dettagliato.",
    deepen:
      "Le principali certificazioni nel settore sono CEH (Certified Ethical Hacker), OSCP (Offensive Security Certified Professional, molto pratico e rispettato) e CompTIA Security+. Gli strumenti standard includono Kali Linux (distribuzione con tutti gli strumenti di hacking), Nmap (scansione rete), Metasploit (framework per exploitation), Burp Suite (test applicazioni web) e Wireshark (analisi del traffico di rete). Le piattaforme di bug bounty come HackerOne e Bugcrowd permettono a hacker etici di trovare vulnerabilità in siti reali in cambio di ricompense economiche.",
    studyTips:
      "Usa piattaforme come TryHackMe e HackTheBox per fare pratica in ambienti legali e controllati — sono le migliori risorse pratiche disponibili. Studia il framework MITRE ATT&CK che cataloga le tattiche e tecniche usate dagli attaccanti reali — è il riferimento standard nel settore della sicurezza. Impara sempre a usare prima le difese (firewall, IDS, SIEM) per capire cosa vuole proteggere il blue team, poi studia l'offensiva del red team.",
  },
  "inf-69": {
    explain:
      "La forensics digitale è la disciplina che raccoglie, analizza e preserva prove digitali da dispositivi informatici per scopi legali o investigativi. Viene usata nelle indagini penali (crimini informatici, frodi, terrorismo), nelle indagini aziendali (furti di dati, violazioni di policy) e nella risposta agli incidenti di sicurezza. Il principio fondamentale è la catena di custodia: le prove devono essere raccolta e conservate in modo da garantirne l'integrità e l'ammissibilità in tribunale.",
    deepen:
      "Il processo di analisi forense comprende: acquisizione (copia bit per bit del disco con strumenti come dd o FTK Imager), analisi del file system (file cancellati, timestamp, metadati), analisi della memoria RAM (processi attivi, password in chiaro) e analisi di rete (log, pcap). La steganografia è la tecnica di nascondere informazioni all'interno di file apparentemente innocui (immagini, audio) — i forensici devono essere in grado di rilevarla. Gli strumenti professionali includono Autopsy, Volatility (analisi memoria), Wireshark e EnCase.",
    studyTips:
      "Usa Autopsy (gratuito) per analizzare immagini disco di prova disponibili online — è lo strumento di riferimento open source per la digital forensics. Studia i file system (FAT, NTFS, ext4) in dettaglio per capire come vengono memorizzati e cancellati i file — la comprensione del file system è fondamentale per il recupero di dati. Partecipa a CTF (Capture The Flag) con categorie forensi su piattaforme come CTFtime.org per fare pratica con sfide reali e confrontarti con altri.",
  },
  "inf-70": {
    explain:
      "Il futuro dell'informatica sarà plasmato da tecnologie emergenti come il quantum computing, l'intelligenza artificiale generale (AGI), l'informatica neuromorfifica (chip ispirati al cervello) e i computer biologici (DNA computing). L'integrazione sempre più profonda tra mondo fisico e digitale (cyber-physical systems) trasformerà ogni settore: medicina, energia, trasporti e comunicazioni. Le competenze informatiche diventeranno fondamentali per qualsiasi professione, non solo per i tecnici IT.",
    deepen:
      "Le tendenze tecnologiche più significative includono: la crisi dei semiconduttori e la fine della legge di Moore (i transistor hanno raggiunto i limiti fisici), l'edge computing (elaborazione vicino alla fonte dei dati invece che nel cloud), i chip AI specializzati (NPU, TPU), e l'informatica spaziale. Le sfide etiche diventeranno sempre più centrali: chi controlla i sistemi di IA? Come si garantisce la privacy? Come si evita il bias algoritmico? Il ruolo degli informatici include sempre di più la responsabilità etica e sociale dei sistemi che costruiscono.",
    studyTips:
      "Leggi regolarmente blog tecnici come MIT Technology Review, Wired, IEEE Spectrum e Hacker News per rimanere aggiornato sulle tendenze emergenti. Sviluppa una mentalità di apprendimento continuo: le tecnologie cambiano rapidamente, ma i principi fondamentali (algoritmi, strutture dati, reti) rimangono stabili — investi su questi. Partecipa a comunità professionali (conferenze, meetup, comunità open source) per costruire la tua rete professionale e scoprire le direzioni future del settore.",
  },
};

export default informatica36_70;
