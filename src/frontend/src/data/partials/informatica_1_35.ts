const informatica1_35 = {
  "inf-01": {
    explain:
      "L'informatica è la scienza che studia l'elaborazione automatica delle informazioni tramite computer. Un computer è una macchina programmabile che riceve dati in ingresso, li elabora e produce risultati. È composto da una parte fisica (hardware) e una parte logica (software).",
    deepen:
      "Il termine 'informatica' deriva dall'unione di 'informazione' e 'automatica'. I computer moderni seguono ancora l'architettura di Von Neumann (1945): CPU, memoria, unità di input/output e bus di sistema. Oggi esistono molte forme di computer: desktop, laptop, tablet, smartphone e server.",
    studyTips:
      "Disegna uno schema con le parti principali di un computer e le loro funzioni. Collega ogni componente alla sua categoria (hardware/software). Prova a spiegare a voce ad alta la differenza tra hardware e software usando esempi della vita quotidiana.",
  },
  "inf-02": {
    explain:
      "La CPU (Central Processing Unit) è il 'cervello' del computer: esegue le istruzioni dei programmi. La RAM (Random Access Memory) è la memoria temporanea dove vengono caricati i dati in uso. La ROM (Read Only Memory) è una memoria permanente che contiene le istruzioni di avvio del sistema.",
    deepen:
      "La CPU è caratterizzata dalla frequenza di clock (GHz) e dal numero di core. La RAM è volatile: perde i dati quando si spegne il computer. La ROM è non volatile e contiene il firmware (es. BIOS/UEFI). La cache è una memoria velocissima all'interno della CPU che accelera l'accesso ai dati più usati.",
    studyTips:
      "Crea una tabella comparativa tra RAM, ROM e Cache con colonne per: funzione, volatilità, velocità e capacità tipica. Usa la metafora della scrivania (RAM = piano di lavoro, ROM = istruzioni incollate sul muro, HDD = cassetto) per ricordare le differenze. Ripassa associando ogni sigla al suo significato in inglese.",
  },
  "inf-03": {
    explain:
      "Le periferiche di input sono dispositivi che inviano dati al computer, come tastiera, mouse, scanner e microfono. Le periferiche di output trasmettono informazioni dal computer all'utente, come monitor, stampante e altoparlanti. Alcune periferiche sono sia di input che di output, come i touchscreen.",
    deepen:
      "Le periferiche comunicano con la CPU tramite driver software e interfacce fisiche (USB, HDMI, Bluetooth). Esistono anche periferiche di storage (input/output) come chiavette USB e hard disk esterni. La velocità di trasferimento dati è un parametro chiave per le periferiche moderne.",
    studyTips:
      "Elenca 5 periferiche di input e 5 di output che usi quotidianamente e scrivi la loro funzione specifica. Classifica le periferiche in una mappa mentale divisa in input, output e input/output. Studia le interfacce di connessione (USB, HDMI, Bluetooth) associandole alle periferiche più comuni.",
  },
  "inf-04": {
    explain:
      "L'HDD (Hard Disk Drive) è un dispositivo di memorizzazione che usa dischi magnetici in rotazione per salvare i dati in modo permanente. L'SSD (Solid State Drive) usa memoria flash senza parti meccaniche, risultando molto più veloce e resistente agli urti. Entrambi conservano i dati anche senza alimentazione elettrica.",
    deepen:
      "L'HDD ha tempi di accesso nell'ordine dei millisecondi e può raggiungere capacità elevate a costi inferiori. L'SSD ha tempi di accesso in microsecondi, consuma meno energia e non produce rumore meccanico. Esistono anche gli NVMe (M.2), ancora più veloci degli SSD tradizionali, che si collegano direttamente al bus PCIe.",
    studyTips:
      "Confronta HDD e SSD in una tabella con criteri come velocità, prezzo, capacità, rumore e durata. Memorizza che HDD = meccanico/magnetico, SSD = elettronico/flash. Pensa a quando useresti uno o l'altro in base alle esigenze (es. archivio economico vs. sistema operativo veloce).",
  },
  "inf-05": {
    explain:
      "Il sistema operativo (SO) è il software fondamentale che gestisce le risorse hardware del computer e permette l'esecuzione degli altri programmi. Fa da intermediario tra l'utente, le applicazioni e l'hardware. I sistemi operativi più diffusi sono Windows, macOS e Linux.",
    deepen:
      "Il SO gestisce processi, memoria, file system e dispositivi di input/output. Il kernel è il nucleo del sistema operativo, sempre residente in memoria. Funzioni chiave includono la gestione della multitasking (esecuzione simultanea di più programmi) e la sicurezza degli accessi. Il boot è il processo di avvio che carica il SO in RAM.",
    studyTips:
      "Elenca le funzioni principali del sistema operativo usando l'acronimo PMFS (Processi, Memoria, File system, Sicurezza). Studia la differenza tra interfaccia a linea di comando (CLI) e interfaccia grafica (GUI) con esempi pratici. Approfondisci come il SO gestisce l'apertura di più programmi contemporaneamente.",
  },
  "inf-06": {
    explain:
      "Un file è un insieme di dati salvato su memoria di massa con un nome e un'estensione (es. documento.pdf). Una cartella (o directory) è un contenitore che organizza i file in modo gerarchico. L'estensione del file (.txt, .jpg, .exe) indica il tipo di contenuto e il programma necessario per aprirlo.",
    deepen:
      "Il file system è la struttura con cui il SO organizza e gestisce file e cartelle (es. NTFS in Windows, ext4 in Linux). Il percorso (path) identifica la posizione di un file nella gerarchia: assoluto (dalla radice) o relativo (dalla posizione corrente). I metadati di un file includono data di creazione, dimensione e permessi di accesso.",
    studyTips:
      "Disegna una struttura ad albero di cartelle e file per visualizzare la gerarchia. Impara la differenza tra percorso assoluto e relativo con esempi come C:\\Utenti\\Nome\\Desktop\\file.txt. Studia le estensioni più comuni (.docx, .pdf, .jpg, .mp3, .exe) e i programmi associati.",
  },
  "inf-07": {
    explain:
      "Un algoritmo è una sequenza finita di istruzioni precise e non ambigue che risolvono un problema. Ogni algoritmo ha un input (dati iniziali), un processo (elaborazione) e un output (risultato). Le proprietà fondamentali sono: finitezza, definitezza, input/output e correttezza.",
    deepen:
      "Gli algoritmi possono essere espressi in linguaggio naturale, pseudocodice o diagrammi di flusso. La complessità algoritmica (notazione Big-O) misura l'efficienza in termini di tempo e spazio. Algoritmi classici includono ordinamento (bubble sort, quicksort) e ricerca (binaria, lineare).",
    studyTips:
      "Esercitati scrivendo algoritmi per problemi semplici della vita quotidiana (es. fare il caffè, cercare un numero in rubrica). Verifica sempre le 4 proprietà dell'algoritmo dopo averlo scritto. Studia la differenza tra algoritmi iterativi e ricorsivi con esempi concreti come il calcolo del fattoriale.",
  },
  "inf-08": {
    explain:
      "Un diagramma di flusso (flowchart) è una rappresentazione grafica di un algoritmo usando simboli standardizzati. I simboli principali sono: ovale (inizio/fine), rettangolo (istruzione), rombo (decisione) e parallelogramma (input/output). Le frecce indicano il flusso di esecuzione.",
    deepen:
      "Il rombo di decisione ha sempre due uscite: Sì/Vero e No/Falso, permettendo di rappresentare strutture condizionali (if-else). I cicli si rappresentano con frecce che tornano indietro verso un blocco precedente. I flowchart sono uno strumento fondamentale nella fase di progettazione prima di scrivere codice.",
    studyTips:
      "Disegna il flowchart di algoritmi semplici come 'trovare il massimo tra due numeri' o 'verificare se un numero è pari'. Ricorda i simboli con una mappa: ovale=terminale, rettangolo=processo, rombo=decisione, parallelogramma=I/O. Trasforma poi ogni flowchart in pseudocodice per collegare le due rappresentazioni.",
  },
  "inf-09": {
    explain:
      "Lo pseudocodice è una descrizione informale di un algoritmo scritta in linguaggio semi-formale, a metà tra il linguaggio naturale e quello di programmazione. Non segue la sintassi di nessun linguaggio specifico, ma usa strutture logiche come SE/ALLORA, MENTRE, PER. Serve per progettare la logica del programma prima di codificarlo.",
    deepen:
      "Lo pseudocodice include strutture di controllo tipiche: sequenza (istruzioni in ordine), selezione (SE-ALLORA-ALTRIMENTI) e iterazione (MENTRE, RIPETI-FINO A, PER). È indipendente dal linguaggio di programmazione scelto. Un buon pseudocodice è chiaro abbastanza da essere tradotto in qualsiasi linguaggio di programmazione.",
    studyTips:
      "Scrivi lo pseudocodice per problemi concreti come 'calcola la media di N numeri' o 'trova il numero più grande in una lista'. Confronta lo stesso algoritmo scritto in pseudocodice e in Python per vedere le corrispondenze. Usa rientri (indentazione) per rendere chiara la struttura dei blocchi.",
  },
  "inf-10": {
    explain:
      "La programmazione è il processo di scrittura di istruzioni (codice sorgente) che un computer esegue per svolgere un compito. Un linguaggio di programmazione è un sistema formale con sintassi e semantica precise. I linguaggi si dividono in: linguaggi di basso livello (Assembly) e di alto livello (Python, Java, C++).",
    deepen:
      "Il codice sorgente scritto dall'uomo deve essere tradotto in linguaggio macchina (binario). Compilatori traducono tutto il codice prima dell'esecuzione (C, Java), mentre gli interpreti lo eseguono riga per riga (Python). Il debugging è il processo di ricerca e correzione degli errori (bug) nel codice.",
    studyTips:
      "Installa Python o usa un ambiente online (es. repl.it) per scrivere i tuoi primi programmi. Studia il ciclo di sviluppo: analisi → progettazione → codifica → test → manutenzione. Inizia con programmi semplici: stampa 'Hello World', calcola la somma di due numeri, chiedi input all'utente.",
  },
  "inf-11": {
    explain:
      "Una variabile è un contenitore con un nome che conserva un valore modificabile durante l'esecuzione del programma. I tipi di dati definiscono la natura del valore: intero (int), decimale (float), testo (string), booleano (bool). Scegliere il tipo giusto è importante per l'efficienza e la correttezza del programma.",
    deepen:
      "In linguaggi tipizzati staticamente (Java, C) il tipo si dichiara esplicitamente; in quelli dinamici (Python, JavaScript) viene determinato automaticamente. Una costante è simile a una variabile ma il suo valore non cambia. La gestione della memoria dipende dal tipo: i tipi primitivi occupano spazio fisso, le strutture dati complesse sono allocate dinamicamente.",
    studyTips:
      "Esercitati dichiarando variabili di diversi tipi in Python: x = 5 (int), y = 3.14 (float), nome = 'Marco' (str), attivo = True (bool). Crea una tabella con: nome variabile, tipo, esempio di valore, operazioni possibili. Prova a cambiare il tipo di una variabile durante l'esecuzione e osserva cosa succede.",
  },
  "inf-12": {
    explain:
      "Gli operatori sono simboli che eseguono operazioni su valori (operandi). Gli operatori aritmetici (+, -, *, /, %, //) eseguono calcoli matematici. Gli operatori di confronto (==, !=, <, >, <=, >=) confrontano valori e restituiscono un booleano. Gli operatori logici (AND, OR, NOT) combinano condizioni booleane.",
    deepen:
      "L'operatore modulo (%) restituisce il resto della divisione intera ed è utile per verificare se un numero è pari (n%2==0). La precedenza degli operatori segue regole simili alla matematica (PEMDAS/BODMAS). L'operatore di assegnazione (=) è diverso dall'operatore di uguaglianza (==): il primo assegna, il secondo confronta.",
    studyTips:
      "Crea una tabella con tutti gli operatori, la loro funzione e un esempio numerico. Esercitati con espressioni miste per capire la precedenza: 3 + 4 * 2 vs. (3 + 4) * 2. Scrivi piccoli programmi che usano ogni tipo di operatore per risolvere problemi pratici come calcolare l'IVA o verificare l'età.",
  },
  "inf-13": {
    explain:
      "La struttura di selezione (if-else) permette al programma di eseguire blocchi di codice diversi in base a una condizione. Se la condizione è vera (True) viene eseguito il blocco if, altrimenti quello else. La struttura elif (else if) permette di verificare più condizioni in sequenza.",
    deepen:
      "Le condizioni usano operatori di confronto e logici. L'indentazione (in Python) o le parentesi graffe (in C/Java) delimitano i blocchi di codice. L'istruzione switch/case (in molti linguaggi) è un'alternativa all'if-elif quando si devono confrontare molti valori di una stessa variabile.",
    studyTips:
      "Scrivi programmi con if-elif-else per problemi classici: voto scolastico (A/B/C/D/F), stagione dell'anno dal numero del mese, ticket prezzo (bambino/adulto/anziano). Disegna prima il flowchart con il rombo di decisione, poi trasformalo in codice. Testa sempre tutti i casi possibili (incluso il caso else).",
  },
  "inf-14": {
    explain:
      "Le strutture di iterazione (cicli) permettono di ripetere un blocco di codice più volte. Il ciclo for scorre gli elementi di una sequenza o un range di numeri. Il ciclo while ripete il blocco finché una condizione rimane vera. I cicli evitano la ripetizione manuale del codice e permettono di elaborare grandi quantità di dati.",
    deepen:
      "Il ciclo for è preferito quando si conosce il numero di iterazioni; while quando dipende da una condizione. break interrompe il ciclo, continue salta all'iterazione successiva. Un ciclo infinito (while True) è intenzionale solo se ha un break interno. I cicli annidati (nested loops) permettono di elaborare strutture dati multidimensionali.",
    studyTips:
      "Esercitati con i classici: stampa i numeri da 1 a 10, calcola la somma dei primi N numeri, trova tutti i multipli di 3 fino a 100. Disegna il flowchart di un ciclo while con la freccia che torna indietro. Studia la differenza tra for e while riscrivendo lo stesso programma in entrambi i modi.",
  },
  "inf-15": {
    explain:
      "Una funzione è un blocco di codice riutilizzabile che esegue un'operazione specifica e può ricevere parametri in ingresso e restituire un risultato. Le funzioni rendono il codice più leggibile, modulare e riutilizzabile. Una procedura è simile a una funzione ma non restituisce un valore.",
    deepen:
      "I parametri (o argomenti) sono i valori passati alla funzione al momento della chiamata. La parola chiave return specifica il valore restituito. Lo scope (ambito) di una variabile definita in una funzione è locale (non visibile fuori). La ricorsione è una tecnica in cui una funzione chiama se stessa per risolvere problemi come il calcolo del fattoriale.",
    studyTips:
      "Scrivi funzioni per compiti comuni: calcola area di un rettangolo, converti gradi Celsius in Fahrenheit, verifica se un numero è primo. Per ogni funzione, scrivi prima la firma (nome, parametri, tipo di ritorno) poi il corpo. Pratica la ricorsione con esempi semplici: fattoriale(n) = n * fattoriale(n-1).",
  },
  "inf-16": {
    explain:
      "Un array è una struttura dati che contiene più elementi dello stesso tipo, accessibili tramite un indice numerico che parte da 0. Una lista (in Python) è simile ma può contenere elementi di tipi diversi e ha dimensione variabile. Permettono di gestire insiemi di dati correlati con un unico nome.",
    deepen:
      "L'accesso a un elemento avviene tramite l'indice: array[0] è il primo elemento. Le operazioni comuni su array includono: scorrimento (loop), ricerca, ordinamento e inserimento/rimozione. Gli array multidimensionali (matrici) rappresentano tabelle di dati con due o più indici: matrice[riga][colonna].",
    studyTips:
      "Esercitati con array: crea una lista di 5 voti e calcola la media, trova il massimo e il minimo. Visualizza un array come una fila di cassetti numerati partendo da 0. Studia le operazioni sulle liste Python: append(), remove(), sort(), len(), e praticale con esempi concreti.",
  },
  "inf-17": {
    explain:
      "La programmazione orientata agli oggetti (OOP) è un paradigma che organizza il codice in oggetti, combinando dati (attributi) e comportamenti (metodi). I quattro pilastri della OOP sono: incapsulamento, astrazione, ereditarietà e polimorfismo. Rende il codice più modulare, riutilizzabile e facile da mantenere.",
    deepen:
      "L'incapsulamento nasconde i dettagli interni di un oggetto e espone solo un'interfaccia pubblica. L'astrazione semplifica la complessità mostrando solo le caratteristiche essenziali. La OOP è implementata in Java, C++, Python, C# e molti altri linguaggi moderni. Il design pattern è una soluzione riutilizzabile a problemi ricorrenti nella progettazione OOP.",
    studyTips:
      "Usa analogie del mondo reale: un'auto è un oggetto con attributi (colore, modello) e metodi (accelera(), frena()). Studia i 4 pilastri OOP uno alla volta con esempi concreti in Python o Java. Progetta una gerarchia di classi per un sistema concreto (es. un catalogo di prodotti o un sistema scolastico).",
  },
  "inf-18": {
    explain:
      "Una classe è il modello (template) che definisce la struttura e il comportamento degli oggetti. Un oggetto è un'istanza concreta di una classe. Ogni oggetto ha i propri valori per gli attributi definiti nella classe e può usare i metodi di quella classe.",
    deepen:
      "Il costruttore (__init__ in Python, o il metodo con stesso nome della classe in Java) è il metodo speciale chiamato automaticamente quando si crea un oggetto. L'attributo self (Python) o this (Java/C++) riferisce l'oggetto corrente. I metodi getter e setter controllano l'accesso agli attributi privati, implementando l'incapsulamento.",
    studyTips:
      "Crea in Python una classe 'Studente' con attributi nome, cognome, voto e metodi come stampa_info() e promuovi(). Istanzia 2-3 oggetti e chiama i loro metodi per capire la differenza tra classe e istanza. Aggiungi un metodo __str__ per visualizzare l'oggetto in modo leggibile.",
  },
  "inf-19": {
    explain:
      "L'ereditarietà permette a una classe figlia (sottoclasse) di ereditare attributi e metodi da una classe genitore (superclasse), aggiungendo o modificando funzionalità. Il polimorfismo permette a oggetti di classi diverse di rispondere allo stesso metodo in modi diversi. Questi meccanismi riducono la duplicazione del codice.",
    deepen:
      "In Python si usa la sintassi class Figlio(Genitore). La funzione super() chiama il costruttore o metodo della superclasse. Il polimorfismo si realizza tramite overriding (ridefinizione) dei metodi nella sottoclasse. L'ereditarietà multipla (supportata in Python, non in Java) permette a una classe di ereditare da più classi.",
    studyTips:
      "Crea una gerarchia: Animale → Cane, Gatto con il metodo verso() ridefinito in ogni sottoclasse (polimorfismo). Studia la sintassi di ereditarietà nel linguaggio che stai imparando. Disegna un diagramma UML delle classi con le frecce di ereditarietà per visualizzare la gerarchia.",
  },
  "inf-20": {
    explain:
      "Python è un linguaggio di programmazione ad alto livello, interpretato e multiparadigma (procedurale, OOP, funzionale). È famoso per la sua sintassi semplice e leggibile, che usa l'indentazione per delimitare i blocchi di codice. È molto usato in data science, intelligenza artificiale, automazione e sviluppo web.",
    deepen:
      "Python usa la tipizzazione dinamica e dispone di una vasta libreria standard. Moduli popolari includono NumPy e Pandas (dati), Matplotlib (grafica), Django e Flask (web), TensorFlow e PyTorch (AI). L'interprete Python esegue il codice riga per riga, rendendolo ideale per prototipazione rapida e scripting.",
    studyTips:
      "Installa Python 3 e usa IDLE o VS Code per scrivere i tuoi programmi. Inizia con: variabili, input/output, if-else, cicli for/while, funzioni e liste. Fai un progetto concreto: calcolatrice, quiz a risposta multipla, lista della spesa interattiva — per consolidare tutte le basi.",
  },
  "inf-21": {
    explain:
      "Java è un linguaggio di programmazione orientato agli oggetti, compilato in bytecode ed eseguito dalla JVM (Java Virtual Machine), rendendolo portabile su qualsiasi sistema. È fortemente tipizzato: ogni variabile deve avere un tipo dichiarato esplicitamente. È molto usato in applicazioni enterprise, Android e sistemi distribuiti.",
    deepen:
      "Il motto di Java è 'Write Once, Run Anywhere' grazie alla JVM. Ogni programma Java inizia con il metodo public static void main(String[] args). Java gestisce la memoria automaticamente tramite il Garbage Collector. Le eccezioni (try-catch-finally) gestiscono gli errori in modo strutturato.",
    studyTips:
      "Installa JDK e un IDE come IntelliJ IDEA o Eclipse. Scrivi un programma base con System.out.println() e variabili tipizzate. Studia la struttura obbligatoria classe → main → istruzioni, e crea una semplice classe con attributi e metodi getter/setter.",
  },
  "inf-22": {
    explain:
      "Il linguaggio C è un linguaggio di programmazione procedurale, compilato e di livello medio, considerato il padre di molti linguaggi moderni (C++, Java, Python). Offre controllo diretto sulla memoria tramite i puntatori. È molto usato in programmazione di sistema, firmware e applicazioni che richiedono alte prestazioni.",
    deepen:
      "In C, la gestione della memoria è manuale: malloc() alloca memoria, free() la libera. I puntatori sono variabili che contengono l'indirizzo di memoria di un'altra variabile. Le funzioni della libreria standard (stdio.h, stdlib.h, string.h) forniscono I/O, gestione stringhe e memoria. Il compilatore più diffuso è GCC.",
    studyTips:
      "Studia le differenze tra C e Python: tipizzazione statica, compilazione, puntatori, gestione manuale della memoria. Scrivi programmi semplici in C: Hello World, lettura input con scanf(), calcolo della media. Fai particolare attenzione alla sintassi: ogni istruzione termina con ';' e i blocchi sono delimitati da '{}'.",
  },
  "inf-23": {
    explain:
      "Una base di dati (database) è un insieme organizzato di dati gestito da un DBMS (Database Management System). SQL (Structured Query Language) è il linguaggio standard per creare, interrogare e modificare database relazionali. I database sono fondamentali in quasi tutte le applicazioni moderne.",
    deepen:
      "I principali DBMS relazionali sono MySQL, PostgreSQL, Oracle, SQL Server e SQLite. L'architettura di un database include: tabelle (entità), campi (attributi), record (righe) e chiavi (primarie e esterne). Le proprietà ACID (Atomicità, Consistenza, Isolamento, Durabilità) garantiscono l'affidabilità delle transazioni.",
    studyTips:
      "Installa SQLite o usa un tool online come DB Browser for SQLite. Crea un database semplice con 2-3 tabelle collegate (es. studenti, corsi, iscrizioni). Impara prima la struttura CREATE TABLE, poi INSERT INTO, poi SELECT, UPDATE e DELETE per consolidare le operazioni fondamentali.",
  },
  "inf-24": {
    explain:
      "Il modello relazionale organizza i dati in tabelle (relazioni) composte da righe (tuple) e colonne (attributi). La chiave primaria (PRIMARY KEY) identifica univocamente ogni riga nella tabella. La chiave esterna (FOREIGN KEY) collega due tabelle creando relazioni tra i dati.",
    deepen:
      "La normalizzazione riduce la ridondanza organizzando i dati in più tabelle collegate. Le forme normali (1NF, 2NF, 3NF) guidano il processo di normalizzazione. Il diagramma ER (Entità-Relazione) è lo strumento grafico per progettare la struttura di un database prima di implementarlo. I tipi di relazione sono: uno-a-uno, uno-a-molti, molti-a-molti.",
    studyTips:
      "Disegna un diagramma ER per un sistema semplice (biblioteca, negozio, scuola) identificando entità, attributi e relazioni. Studia la differenza tra chiave primaria e chiave esterna con un esempio concreto. Porta un database non normalizzato alla 3NF step by step, spiegando ogni passaggio.",
  },
  "inf-25": {
    explain:
      "SELECT recupera dati da una o più tabelle: SELECT colonne FROM tabella WHERE condizione. INSERT INTO aggiunge nuove righe: INSERT INTO tabella (colonne) VALUES (valori). UPDATE modifica righe esistenti: UPDATE tabella SET colonna=valore WHERE condizione. DELETE rimuove righe: DELETE FROM tabella WHERE condizione.",
    deepen:
      "Le clausole avanzate di SELECT includono ORDER BY (ordinamento), GROUP BY (raggruppamento), HAVING (filtro sui gruppi) e JOIN (unione di tabelle). I tipi di JOIN sono: INNER JOIN (solo corrispondenze), LEFT JOIN (tutte le righe della tabella sinistra), RIGHT JOIN e FULL OUTER JOIN. Le funzioni aggregate COUNT(), SUM(), AVG(), MAX(), MIN() calcolano statistiche.",
    studyTips:
      "Esercitati con query crescenti: inizia con SELECT * FROM tabella, poi aggiungi WHERE, poi ORDER BY, poi GROUP BY. Pratica i JOIN disegnando prima le tabelle su carta e identificando le colonne di collegamento. Usa SQL Fiddle o DB Browser per testare le query in tempo reale e vedere i risultati.",
  },
  "inf-26": {
    explain:
      "Una rete di computer è un insieme di dispositivi (nodi) collegati tra loro per condividere risorse e informazioni. La LAN (Local Area Network) collega dispositivi in un'area limitata come una scuola o un ufficio. La WAN (Wide Area Network) copre aree geografiche estese, come Internet.",
    deepen:
      "I dispositivi di rete principali sono: router (instrada i pacchetti tra reti diverse), switch (collega dispositivi nella stessa rete), hub (diffonde i dati a tutti i dispositivi) e access point (connessione wireless). Le topologie di rete più comuni sono: bus, stella, anello e mesh. La banda (bandwidth) misura la capacità di trasmissione in bps.",
    studyTips:
      "Disegna le principali topologie di rete (stella, bus, anello) con i vantaggi e svantaggi di ciascuna. Crea una mappa dei dispositivi di rete a casa tua o a scuola identificando router, switch e access point. Studia la differenza tra LAN, MAN e WAN associando un esempio geografico a ciascuna.",
  },
  "inf-27": {
    explain:
      "Il modello OSI (Open Systems Interconnection) divide le comunicazioni di rete in 7 livelli: Fisico, Data Link, Rete, Trasporto, Sessione, Presentazione e Applicazione. Ogni livello ha funzioni specifiche e comunica con i livelli adiacenti tramite interfacce definite. Serve come riferimento teorico per comprendere i protocolli di rete.",
    deepen:
      "Il livello Fisico gestisce segnali elettrici/ottici. Il livello Rete (IP) gestisce l'instradamento dei pacchetti. Il livello Trasporto (TCP/UDP) garantisce la consegna affidabile. Il livello Applicazione ospita protocolli come HTTP, FTP, SMTP. Il modello TCP/IP semplifica l'OSI in 4 livelli: Accesso rete, Internet, Trasporto, Applicazione.",
    studyTips:
      "Memorizza i 7 livelli OSI con un mnemonico: 'Please Do Not Throw Sausage Pizza Away' (Physical, Data, Network, Transport, Session, Presentation, Application). Per ogni livello, associa almeno un protocollo o dispositivo concreto. Studia come un pacchetto HTTP 'scende' e 'sale' attraverso i livelli OSI.",
  },
  "inf-28": {
    explain:
      "TCP (Transmission Control Protocol) è un protocollo affidabile che garantisce la consegna ordinata dei dati tramite un meccanismo di acknowledgment (conferma di ricezione). IP (Internet Protocol) gestisce l'indirizzamento e il routing dei pacchetti attraverso le reti. TCP/IP è la base di Internet.",
    deepen:
      "TCP usa il three-way handshake (SYN, SYN-ACK, ACK) per stabilire una connessione. UDP (User Datagram Protocol) è più veloce ma non garantisce la consegna, usato per streaming e giochi online. Gli indirizzi IPv4 sono a 32 bit (es. 192.168.1.1), IPv6 a 128 bit per sopperire all'esaurimento degli indirizzi. I numeri di porta identificano le applicazioni (HTTP: 80, HTTPS: 443, FTP: 21).",
    studyTips:
      "Studia TCP vs UDP creando una tabella comparativa su: affidabilità, velocità, ordinamento e casi d'uso. Memorizza le porte standard più importanti: 80 (HTTP), 443 (HTTPS), 21 (FTP), 22 (SSH), 25 (SMTP). Analizza un indirizzo IP con la subnet mask per capire la suddivisione rete/host.",
  },
  "inf-29": {
    explain:
      "Internet è una rete globale di reti interconnesse che usa il protocollo TCP/IP. Il World Wide Web (WWW) è un servizio di Internet che permette di accedere a pagine web tramite browser usando il protocollo HTTP/HTTPS. Internet include anche altri servizi come email, FTP e VoIP.",
    deepen:
      "Il DNS (Domain Name System) traduce i nomi di dominio (www.google.com) in indirizzi IP numerici. HTTP è il protocollo di trasferimento ipertestuale, HTTPS è la versione sicura con crittografia TLS/SSL. Un URL (Uniform Resource Locator) specifica la posizione di una risorsa: protocollo://dominio:porta/percorso?query. I browser moderni supportano HTML5, CSS3, JavaScript e WebAssembly.",
    studyTips:
      "Studia come funziona una richiesta web step by step: digitare URL → DNS lookup → connessione TCP → richiesta HTTP → risposta HTML → rendering. Analizza la struttura di diversi URL identificando protocollo, dominio, TLD, percorso e parametri. Usa i developer tools del browser (F12) per vedere le richieste HTTP in tempo reale.",
  },
  "inf-30": {
    explain:
      "HTML (HyperText Markup Language) è il linguaggio di marcatura che definisce la struttura e il contenuto di una pagina web usando tag. Ogni documento HTML ha la struttura base: <!DOCTYPE html>, <html>, <head> (metadati) e <body> (contenuto visibile). I tag come <h1>, <p>, <a>, <img>, <div> e <table> definiscono gli elementi della pagina.",
    deepen:
      "HTML5 ha introdotto tag semantici come <header>, <nav>, <main>, <section>, <article>, <aside> e <footer> per descrivere il significato del contenuto. Gli attributi (es. href, src, class, id, alt) forniscono informazioni aggiuntive ai tag. I form (<form>, <input>, <button>, <select>) permettono all'utente di inserire dati.",
    studyTips:
      "Crea una pagina HTML semplice con tutti gli elementi base: titolo, paragrafi, lista, immagine e link. Impara i tag semantici HTML5 e usa una struttura corretta: header, nav, main, footer. Valida il tuo HTML con il W3C Validator per verificare che sia corretto e senza errori.",
  },
  "inf-31": {
    explain:
      "CSS (Cascading Style Sheets) è il linguaggio che definisce lo stile visivo delle pagine HTML: colori, font, dimensioni, spaziatura, layout. Le regole CSS hanno la forma: selettore { proprietà: valore; }. I selettori possono essere tag (p), classi (.mia-classe) o ID (#mio-id).",
    deepen:
      "La cascata CSS determina quale regola ha la priorità: ordine di apparizione, specificità e !important. Il box model descrive come ogni elemento è composto da: content, padding, border e margin. Flexbox e CSS Grid sono i sistemi moderni per creare layout responsive. Le media query (@media) adattano il layout a diverse dimensioni dello schermo.",
    studyTips:
      "Studia il box model disegnando un elemento con i suoi 4 layer: content → padding → border → margin. Pratica i selettori CSS con esercizi specifici: stila tutti i paragrafi, poi solo quelli con una certa classe. Sperimenta Flexbox con Flexbox Froggy (flexboxfroggy.com) e CSS Grid con Grid Garden.",
  },
  "inf-32": {
    explain:
      "JavaScript (JS) è un linguaggio di programmazione interpretato che aggiunge interattività alle pagine web. Eseguito direttamente nel browser, permette di modificare il contenuto HTML/CSS dinamicamente, gestire eventi utente e comunicare con server. È l'unico linguaggio di programmazione nativo del browser.",
    deepen:
      "Il DOM (Document Object Model) è la rappresentazione ad albero della pagina HTML che JavaScript manipola. Gli eventi (click, submit, keypress) permettono di rispondere alle azioni utente. Le funzioni asincrone (Promise, async/await) gestiscono operazioni come le richieste HTTP (fetch API). Node.js permette di usare JavaScript anche lato server.",
    studyTips:
      "Inizia con: document.getElementById(), addEventListener(), innerHTML e classList per manipolare il DOM. Crea un progetto interattivo semplice: cambio colore al click, validazione form, contatore. Studia la differenza tra var, let e const e usa sempre let/const nel codice moderno.",
  },
  "inf-33": {
    explain:
      "La sicurezza informatica (cybersecurity) protegge sistemi, reti e dati da attacchi, danni e accessi non autorizzati. I principi fondamentali sono la triade CIA: Confidenzialità (solo chi è autorizzato può accedere), Integrità (i dati non vengono alterati) e Disponibilità (il sistema è accessibile quando necessario). È una priorità crescente per aziende e privati.",
    deepen:
      "I principali tipi di attacchi sono: phishing (ingegneria sociale), SQL injection, XSS (Cross-Site Scripting), DDoS (Distributed Denial of Service) e ransomware. Le misure di difesa includono: firewall, antivirus, autenticazione a due fattori, crittografia e aggiornamenti regolari. Il principio del minimo privilegio limita i permessi degli utenti allo stretto necessario.",
    studyTips:
      "Studia la triade CIA con esempi concreti per ciascun principio. Analizza casi reali di attacchi informatici per capire come funzionano e come si difendono. Crea una checklist di buone pratiche di sicurezza: password forti, 2FA, aggiornamenti, backup — e verifica quali già applichi.",
  },
  "inf-34": {
    explain:
      "La crittografia è la scienza che trasforma i dati in una forma illeggibile (cifratura) per proteggerne la riservatezza. La crittografia simmetrica usa la stessa chiave per cifrare e decifrare (es. AES). La crittografia asimmetrica usa una coppia di chiavi: pubblica (per cifrare) e privata (per decifrare), come in RSA.",
    deepen:
      "L'hashing (es. SHA-256, MD5) trasforma dati in una stringa di lunghezza fissa non reversibile, usato per verificare l'integrità e memorizzare password. HTTPS usa TLS che combina crittografia asimmetrica (per lo scambio di chiavi) e simmetrica (per la trasmissione dei dati). Il certificato digitale autentica l'identità di un sito web.",
    studyTips:
      "Studia la crittografia simmetrica vs asimmetrica con l'analogia del lucchetto: simmetrica = stessa chiave per aprire e chiudere, asimmetrica = lucchetto (pubblica) e chiave (privata). Sperimenta con tool online per vedere come l'hashing trasforma una stringa. Comprendi perché le password vengono salvate come hash e non in chiaro.",
  },
  "inf-35": {
    explain:
      "Un virus informatico è un programma malevolo che si replica inserendo il proprio codice in altri programmi o file. Il malware è il termine generale per software dannoso: include virus, worm, trojan, ransomware e spyware. Un antivirus è un software che rileva, blocca e rimuove il malware usando firme digitali e analisi comportamentale.",
    deepen:
      "Un worm si diffonde autonomamente senza bisogno di un file ospite. Un trojan si maschera da software legittimo. Il ransomware cifra i file dell'utente e chiede un riscatto. Lo spyware raccoglie informazioni senza consenso. L'antivirus usa database di firme aggiornate e heuristica per rilevare nuove minacce. Il sandboxing esegue file sospetti in un ambiente isolato.",
    studyTips:
      "Crea una mappa mentale dei tipi di malware con: nome, come si diffonde, cosa fa e come si combatte. Studia le buone pratiche di prevenzione: non aprire allegati sospetti, non cliccare link dubbi, aggiornare sempre il sistema. Analizza un caso reale di attacco ransomware (es. WannaCry) per capire l'impatto pratico.",
  },
};

export default informatica1_35;
