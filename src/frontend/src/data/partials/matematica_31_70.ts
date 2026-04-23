const matematica31_70 = {
  "mat-31": {
    explain:
      "Una funzione è una regola che associa ad ogni elemento di un insieme (dominio) esattamente un elemento di un altro insieme (codominio). Le funzioni si classificano in algebriche (polinomiali, razionali, irrazionali) e trascendenti (esponenziali, logaritmiche, trigonometriche). La notazione f(x) indica il valore della funzione nel punto x.",
    deepen:
      "Le funzioni iniettive associano elementi distinti del dominio a elementi distinti del codominio, mentre le suriettive coprono tutto il codominio. Una funzione biettiva è sia iniettiva che suriettiva e ammette sempre una funzione inversa. Le funzioni composte combinano due funzioni applicandole in sequenza.",
    studyTips:
      "Disegna sempre un diagramma freccia per visualizzare la relazione tra dominio e codominio. Classifica le funzioni creando una mappa mentale con le categorie principali e sottocategorie. Esercitati a riconoscere il tipo di funzione dalla sua espressione algebrica prima di procedere con i calcoli.",
  },
  "mat-32": {
    explain:
      "Il dominio di una funzione è l'insieme di tutti i valori di x per cui la funzione è definita (esiste). Il codominio è l'insieme di tutti i valori che la funzione può assumere, ovvero i possibili risultati. Trovare il dominio significa escludere i valori che rendono l'espressione impossibile (radici di negativi, divisioni per zero, logaritmi di valori non positivi).",
    deepen:
      "Il codominio può coincidere con tutto l'insieme dei reali oppure essere solo un sottoinsieme, come per f(x)=x² dove il codominio è [0,+∞). L'immagine di una funzione è l'insieme dei valori effettivamente assunti, che può essere diverso dal codominio dichiarato. Per le funzioni composte il dominio deve soddisfare le condizioni di entrambe le funzioni componenti.",
    studyTips:
      'Per trovare il dominio, analizza sistematicamente ogni "fonte di problemi": denominatori, radicali di indice pari, logaritmi e funzioni inverse trigonometriche. Usa una tabella con il tipo di vincolo e la condizione corrispondente come promemoria. Verifica sempre il risultato sostituendo valori al bordo del dominio trovato.',
  },
  "mat-33": {
    explain:
      "Una funzione è pari se f(-x) = f(x) per ogni x nel dominio (il grafico è simmetrico rispetto all'asse y), dispari se f(-x) = -f(x) (simmetrico rispetto all'origine). Una funzione è crescente in un intervallo se al crescere di x cresce anche f(x), decrescente se f(x) diminuisce al crescere di x. Queste proprietà descrivono il comportamento globale della funzione.",
    deepen:
      "Non tutte le funzioni sono pari o dispari: la maggior parte è \"né pari né dispari\". La parità richiede che il dominio sia simmetrico rispetto all'origine. Per determinare crescenza e decrescenza si usa il segno della derivata prima: f'(x)>0 implica crescenza, f'(x)<0 implica decrescenza.",
    studyTips:
      "Per verificare la parità, sostituisci -x nella funzione e semplifica: se ottieni f(x) è pari, se ottieni -f(x) è dispari. Disegna il grafico per avere un riscontro visivo immediato sulla simmetria. Per crescenza/decrescenza, studia il segno di f'(x) tracciando una linea dei segni prima di disegnare il grafico.",
  },
  "mat-34": {
    explain:
      "Il limite descrive il comportamento di una funzione f(x) quando x si avvicina a un certo valore c, senza necessariamente raggiungere c. Intuitivamente, lim f(x) = L significa che i valori di f(x) si avvicinano quanto vogliamo a L quando x si avvicina a c. Il limite esiste se e solo se il limite destro e il limite sinistro coincidono.",
    deepen:
      'Il concetto di limite è fondamentale per definire continuità, derivate e integrali. I limiti all\'infinito descrivono il comportamento asintotico della funzione. Gli asintoti orizzontali si trovano calcolando il limite per x→±∞, quelli verticali dove la funzione diverge. La definizione formale (epsilon-delta) rende preciso il concetto intuitivo di "avvicinamento".',
    studyTips:
      "Inizia sempre con il limite intuitivo graficamente: osserva dove tende la funzione sul grafico avvicinandoti al punto. Categorizza i diversi tipi di limiti (finito, infinito, all'infinito) e associa a ciascuno metodi di calcolo specifici. Fai molti esercizi sui limiti fondamentali come lim(sin x)/x = 1 finché non li riconosci immediatamente.",
  },
  "mat-35": {
    explain:
      "Le forme indeterminate sono espressioni come 0/0, ∞/∞, 0·∞, ∞-∞ che non permettono di stabilire direttamente il valore del limite. Per risolverle si usano tecniche come raccoglimento, razionalizzazione, limiti notevoli o la regola di De l'Hôpital. Ogni forma indeterminata richiede una strategia specifica.",
    deepen:
      "La regola di De l'Hôpital afferma che se il limite assume la forma 0/0 o ∞/∞, allora lim f(x)/g(x) = lim f'(x)/g'(x), a condizione che il secondo limite esista. Le forme 0^0, ∞^0, 1^∞ si risolvono usando il logaritmo. Il raccoglimento del termine di grado massimo è la tecnica principale per ∞/∞ nei polinomi.",
    studyTips:
      "Crea una tabella di riferimento con ogni forma indeterminata e la tecnica consigliata per risolverla. Per i polinomi, allenati a riconoscere subito quale termine domina e raccoglilo. Prima di applicare De l'Hôpital verifica sempre che la forma sia effettivamente 0/0 o ∞/∞.",
  },
  "mat-36": {
    explain:
      "I teoremi sui limiti garantiscono che i limiti si comportino in modo prevedibile sotto operazioni algebriche. Il teorema dell'unicità afferma che se un limite esiste, è unico. Il teorema del confronto (dei carabinieri) dice che se g(x) ≤ f(x) ≤ h(x) e i limiti di g e h coincidono a L, allora anche il limite di f è L.",
    deepen:
      "I teoremi permettono di calcolare limiti di somme, prodotti e quozienti come combinazione dei limiti delle singole funzioni, a condizione che questi esistano e siano finiti. Il teorema del confronto è particolarmente utile per funzioni che oscillano come sin(x)/x. Esistono anche teoremi specifici per limiti di funzioni composte e funzioni monotone.",
    studyTips:
      'Memorizza i teoremi principali come strumenti da applicare: sapere quale teorema usare è già metà del lavoro. Esercitati a identificare quando una funzione può essere "stretta" tra due funzioni più semplici. Scrivi sempre la giustificazione teorica accanto ai passi del calcolo, così consolidi la logica oltre alla tecnica.',
  },
  "mat-37": {
    explain:
      "Una funzione è continua in un punto c se il limite di f(x) per x→c esiste, f(c) è definita, e il limite coincide con f(c). Intuitivamente, una funzione continua si disegna senza mai alzare la penna. Le funzioni continue godono di proprietà importanti come il teorema degli zeri e il teorema dei valori intermedi.",
    deepen:
      "I punti di discontinuità si classificano in: eliminabile (il limite esiste ma non coincide con f(c)), salto (i limiti destro e sinistro esistono ma sono diversi) ed essenziale (almeno uno dei limiti non esiste o è infinito). Tutte le funzioni elementari (polinomiali, esponenziali, trigonometriche) sono continue nel loro dominio. La composizione di funzioni continue è continua.",
    studyTips:
      "Per verificare la continuità, controlla sistematicamente i tre requisiti nell'ordine: esistenza del limite, definizione in c, uguaglianza. Quando studi una funzione, individua prima i punti sospetti (dove il denominatore si annulla o ci sono raccordi) e classificane la discontinuità. Collega sempre la continuità al grafico per avere intuizione geometrica.",
  },
  "mat-38": {
    explain:
      "La derivata di una funzione in un punto x₀ è il limite del rapporto incrementale Δy/Δx quando Δx→0, e rappresenta la pendenza della retta tangente al grafico in quel punto. Geometricamente, la derivata misura la velocità di variazione istantanea della funzione. Una funzione è derivabile in un punto se il limite del rapporto incrementale esiste ed è finito.",
    deepen:
      "La derivabilità implica la continuità ma non viceversa: ci sono funzioni continue ma non derivabili (come |x| nell'origine). Punti angolosi, cuspidi e tangenti verticali sono casi di non derivabilità. Fisicamente, la derivata dello spazio rispetto al tempo è la velocità, e la derivata della velocità è l'accelerazione.",
    studyTips:
      "Memorizza la definizione formale di derivata come limite del rapporto incrementale e usala almeno una volta per ogni tipo di funzione elementare. Associa sempre il valore della derivata alla pendenza della tangente nel grafico: f'(x₀)>0 tangente inclinata verso destra, f'(x₀)<0 verso sinistra. Esercitati a calcolare la derivata per definizione prima di usare le regole.",
  },
  "mat-39": {
    explain:
      "Le regole di derivazione permettono di calcolare la derivata di funzioni complesse senza usare la definizione. Le principali sono: derivata di una somma (la somma delle derivate), derivata di un prodotto (f'g + fg'), derivata di un quoziente ((f'g - fg')/g²) e derivata di una funzione composta (regola della catena). Queste regole si applicano combinandole tra loro.",
    deepen:
      "La regola del prodotto si estende a tre o più fattori. La regola della catena è fondamentale: la derivata di f(g(x)) è f'(g(x))·g'(x). La derivata della funzione inversa è 1/f'(f⁻¹(x)). Conoscere bene queste regole rende il calcolo differenziale molto più efficiente rispetto alla definizione.",
    studyTips:
      "Crea una scheda con tutte le regole di derivazione e portala sempre con te finché non le hai memorizzate. Esercitati prima sulle singole regole, poi su espressioni che combinano più regole insieme. Quando la funzione è complessa, analizza prima la struttura (è un prodotto? una composizione?) prima di applicare la regola giusta.",
  },
  "mat-40": {
    explain:
      "Le derivate delle funzioni elementari sono formule fondamentali da memorizzare: D(xⁿ) = nxⁿ⁻¹, D(eˣ) = eˣ, D(ln x) = 1/x, D(sin x) = cos x, D(cos x) = -sin x. Queste formule, combinate con le regole di derivazione, permettono di derivare qualsiasi funzione. Sono il punto di partenza del calcolo differenziale.",
    deepen:
      "Le derivate delle funzioni trigonometriche inverse sono altrettanto importanti: D(arcsin x) = 1/√(1-x²), D(arctan x) = 1/(1+x²). Le derivate delle funzioni iperboliche (sinh, cosh, tanh) sono simili a quelle trigonometriche. Per la funzione aˣ, la derivata è aˣ·ln(a).",
    studyTips:
      "Crea flashcard con la funzione su un lato e la sua derivata sull'altro, e ripassa ogni giorno. Raggruppa le formule per famiglie (potenze, esponenziali, trigonometriche) per memorizzarle con pattern. Verifica ogni formula almeno una volta usando la definizione di derivata per capire da dove viene.",
  },
  "mat-41": {
    explain:
      "La derivata composta (regola della catena) si usa quando una funzione è \"funzione di una funzione\": D[f(g(x))] = f'(g(x)) · g'(x). La derivata della funzione inversa usa la formula D[f⁻¹(x)] = 1/f'(f⁻¹(x)), utile quando la funzione inversa non ha una forma esplicita semplice. Queste regole si usano moltissimo nella pratica.",
    deepen:
      "La regola della catena si estende a composizioni multiple: D[f(g(h(x)))] = f'(g(h(x))) · g'(h(x)) · h'(x). In pratica conviene \"identificare gli strati\" e derivare dall'esterno verso l'interno. Le derivate di arcsin, arccos, arctan si derivano proprio usando la regola della derivata dell'inversa partendo da sin, cos, tan.",
    studyTips:
      'Per la regola della catena, allenati a identificare la funzione "esterna" e quella "interna" prima di derivare. Un errore comune è dimenticare di moltiplicare per la derivata della funzione interna: crea un promemoria visivo. Esercitati su composizioni a tre strati per consolidare la tecnica.',
  },
  "mat-42": {
    explain:
      "La derivata prima f'(x) dà informazioni sulla crescenza e decrescenza di f(x): dove f'(x)>0 la funzione cresce, dove f'(x)<0 decresce, dove f'(x)=0 si hanno punti stazionari (massimi, minimi o flessi a tangente orizzontale). Questo è uno degli strumenti più potenti per analizzare il comportamento di una funzione e disegnarne il grafico.",
    deepen:
      "I punti stazionari si trovano risolvendo f'(x)=0, ma non tutti sono massimi o minimi: occorre analizzare il segno di f' intorno al punto. Se f' cambia da + a -, il punto è un massimo locale; se cambia da - a +, è un minimo locale; se non cambia segno, è un flesso a tangente orizzontale. La crescenza globale dipende dal dominio considerato.",
    studyTips:
      'Costruisci sempre la "tabella del segno" della derivata prima prima di concludere sulla crescenza. Rappresenta graficamente le informazioni ottenute man mano: un piccolo schizzo aiuta a non perdere il filo. Ricorda che crescenza locale e globale sono concetti diversi e specifica sempre l\'intervallo.',
  },
  "mat-43": {
    explain:
      "Un massimo relativo è un punto dove la funzione assume un valore maggiore rispetto a tutti i punti vicini; un minimo relativo è il punto dove la funzione assume il valore minore rispetto ai punti vicini. I massimi e minimi assoluti sono i valori più grandi e più piccoli su tutto il dominio. Si trovano confrontando i valori nei punti stazionari e agli estremi del dominio.",
    deepen:
      "Il criterio della derivata seconda semplifica la classificazione: se f'(x₀)=0 e f''(x₀)>0, il punto è un minimo; se f''(x₀)<0, è un massimo; se f''(x₀)=0 il criterio non conclude. Per trovare massimi e minimi assoluti su un intervallo chiuso, si confrontano tutti i valori nei punti stazionari e agli estremi. I problemi di ottimizzazione cercano questi valori.",
    studyTips:
      "Distingui chiaramente massimi/minimi locali (confronto con punti vicini) da assoluti (confronto globale): sono concetti diversi. Per i problemi di ottimizzazione, inizia sempre disegnando la situazione e identificando la funzione da ottimizzare. Verifica il risultato con il criterio della derivata seconda e con una tabella del segno.",
  },
  "mat-44": {
    explain:
      "La concavità descrive la curvatura del grafico: una funzione è concava verso l'alto (convessa) in un intervallo dove f''(x)>0, concava verso il basso (concava) dove f''(x)<0. Un punto di flesso è dove la concavità cambia segno, cioè dove f''(x)=0 e la derivata seconda cambia effettivamente segno. La combinazione di queste informazioni permette lo studio completo di una funzione.",
    deepen:
      "La derivata seconda f''(x) misura la concavità come la derivata prima misura la crescenza. Punti di flesso a tangente orizzontale hanno sia f'(x₀)=0 che f''(x₀)=0. I punti di flesso a tangente obliqua hanno f'(x₀)≠0 ma f''(x₀)=0 con cambio di segno. Il raggio di curvatura di una curva in un punto dipende dalla derivata seconda.",
    studyTips:
      "Ricorda la regola pratica: f''(x)>0 il grafico \"sorride\" (concavo in su), f''(x)<0 il grafico \"è triste\" (concavo in giù). Studia concavità e crescenza insieme tracciando tabelle parallele dei segni di f' e f'. Disegna sempre prima uno schizzo qualitativo usando tutte le informazioni raccolte prima di rifinire il grafico definitivo.",
  },
  "mat-45": {
    explain:
      "Il teorema di Rolle afferma che se f è continua su [a,b], derivabile in (a,b) e f(a)=f(b), allora esiste almeno un punto c in (a,b) dove f'(c)=0 (la tangente è orizzontale). Il teorema di Lagrange generalizza Rolle: sotto le stesse ipotesi (senza richiedere f(a)=f(b)), esiste c in (a,b) tale che f'(c) = [f(b)-f(a)]/(b-a).",
    deepen:
      "Il teorema di Lagrange ha un'interpretazione geometrica chiara: esiste almeno un punto dove la tangente è parallela alla secante che congiunge gli estremi. È la base per molte dimostrazioni in analisi, come la monotonicità (se f'≥0 allora f è non decrescente). Il teorema di Cauchy è un'ulteriore generalizzazione che lega i rapporti incrementali di due funzioni.",
    studyTips:
      "Per i teoremi, focalizzati prima sulle ipotesi (cosa deve valere) e poi sulla tesi (cosa posso concludere): è la struttura logica fondamentale. Visualizza Rolle e Lagrange geometricamente prima di studiare la dimostrazione formale. Esercitati a verificare le ipotesi su funzioni concrete prima di applicare la conclusione.",
  },
  "mat-46": {
    explain:
      "Lo studio completo di una funzione è un procedimento sistematico che analizza: dominio, simmetrie, intersezioni con gli assi, segno, limiti agli estremi del dominio e asintoti, crescenza/decrescenza (derivata prima), massimi e minimi, concavità e flessi (derivata seconda), e infine il grafico. Questo schema organizza tutte le conoscenze sull'analisi di funzioni in un processo coerente.",
    deepen:
      "Gli asintoti si classificano in verticali (dove la funzione diverge), orizzontali (limite finito per x→±∞) e obliqui (lim f(x)/x = m finito non nullo). Per trovare l'asintoto obliquo y=mx+q si calcola prima m=lim f(x)/x e poi q=lim [f(x)-mx]. Lo studio completo culmina nel grafico, che deve essere coerente con tutte le informazioni trovate.",
    studyTips:
      "Seguire sempre lo stesso ordine di analisi: non saltare passaggi anche se la funzione sembra semplice. Crea un modulo prestampato con tutti i passi da compilare per ogni funzione, così non dimentichi nulla. Dopo aver tracciato il grafico, verifica che sia coerente con ogni proprietà trovata: è un'ottima forma di autocorrezione.",
  },
  "mat-47": {
    explain:
      "L'integrale indefinito di f(x) è l'insieme di tutte le funzioni F(x) la cui derivata è f(x), scritto ∫f(x)dx = F(x)+C, dove C è la costante di integrazione. L'integrazione è l'operazione inversa della derivazione. La costante C è necessaria perché infinite funzioni possono avere la stessa derivata (differiscono per una costante).",
    deepen:
      "Il teorema fondamentale del calcolo integrale collega integrale indefinito e definito: se F è una primitiva di f, allora ∫ₐᵇ f(x)dx = F(b)-F(a). Non tutte le funzioni hanno una primitiva esprimibile in forma chiusa con funzioni elementari (es. e^(-x²)). In questi casi si usano metodi numerici o si definiscono nuove funzioni speciali.",
    studyTips:
      "Memorizza le primitive fondamentali come hai fatto per le derivate: sono simmetriche. Verifica sempre il risultato di un'integrazione differenziando la primitiva trovata: deve restituire l'integranda. Allenati a \"leggere al contrario\" le formule di derivazione per riconoscere le primitive.",
  },
  "mat-48": {
    explain:
      "Gli integrali immediati sono quelli che si risolvono direttamente riconoscendo una formula fondamentale: ∫xⁿdx = xⁿ⁺¹/(n+1)+C, ∫eˣdx = eˣ+C, ∫(1/x)dx = ln|x|+C, ∫sin x dx = -cos x+C, ∫cos x dx = sin x+C. Riconoscerli rapidamente è essenziale per risolvere integrali più complessi. Molti integrali si riconducono a questi con piccole manipolazioni algebriche.",
    deepen:
      "Gli integrali quasi-immediati sono quelli dove l'integrale contiene f'(x)/f(x) (che dà ln|f(x)|+C) o f'(x)·f(x)ⁿ (che si integra con la formula della potenza). La tecnica di \"aggiustare la costante\" permette di ricondurre molti integrali alla forma immediata. La tabella degli integrali fondamentali è lo strumento di base del calcolo integrale.",
    studyTips:
      'Crea una tabella a due colonne: funzione e sua primitiva, e allenati a completarla senza guardare. Per gli integrali quasi-immediati, allena l\'occhio a riconoscere quando il numeratore è la derivata del denominatore. Esercitati a "smontare" integrali complessi fino a ricondurli alle forme fondamentali.',
  },
  "mat-49": {
    explain:
      "L'integrazione per sostituzione trasforma un integrale complesso in uno più semplice tramite il cambio di variabile t=g(x), con dt=g'(x)dx. Si sostituisce tutto in termini della nuova variabile t, si integra, e poi si ritorna alla variabile originale x. La chiave è scegliere la sostituzione giusta, spesso t è la funzione \"interna\" in una composizione.",
    deepen:
      "Per gli integrali definiti, la sostituzione richiede di cambiare anche gli estremi di integrazione in termini della nuova variabile. Le sostituzioni trigonometriche (t=sin x, t=cos x, t=tan x) sono utili per integrali con radicali. La sostituzione t=eˣ o t=ln x è frequente con funzioni esponenziali e logaritmiche.",
    studyTips:
      'Allenati a identificare la "funzione interna" nei casi di composizione: quella è spesso la sostituzione giusta. Dopo la sostituzione, controlla che l\'integrale in t sia effettivamente più semplice prima di procedere. Nella verifica finale, sostituisci indietro e deriva per controllare il risultato.',
  },
  "mat-50": {
    explain:
      "L'integrazione per parti usa la formula ∫f·g' dx = f·g - ∫f'·g dx, ricavata invertendo la regola di derivazione del prodotto. Si sceglie quale parte dell'integrale chiamare f (da derivare) e quale g' (da integrare). La scelta giusta di f e g' è cruciale: di solito si usa la regola LIATE (Logaritmica, Inversa, Algebrica, Trigonometrica, Esponenziale) per stabilire le priorità.",
    deepen:
      "In alcuni casi l'integrazione per parti deve essere applicata più volte. In altri casi, dopo due applicazioni si ottiene un'equazione con l'integrale cercato su entrambi i lati, che si risolve algebricamente. Gli integrali del tipo ∫xⁿeˣdx, ∫xⁿln x dx, ∫eˣsin x dx sono classici esempi di integrazione per parti.",
    studyTips:
      "Memorizza la sigla LIATE come guida per scegliere f: il fattore che viene prima nella lista è quello da scegliere come f. Scrivi sempre esplicitamente f, g', f', g prima di applicare la formula per non confondersi. Verifica il risultato derivando la primitiva trovata.",
  },
  "mat-51": {
    explain:
      "L'integrale definito ∫ₐᵇ f(x)dx rappresenta geometricamente l'area algebrica tra il grafico di f e l'asse x nell'intervallo [a,b] (positiva dove f>0, negativa dove f<0). Il teorema fondamentale del calcolo collega l'integrale definito alla derivazione: se F è una primitiva di f, allora ∫ₐᵇ f(x)dx = F(b)-F(a). Questo è uno dei risultati più profondi dell'analisi.",
    deepen:
      "Il teorema fondamentale ha due parti: la prima afferma che la funzione integrale G(x)=∫ₐˣf(t)dt è derivabile e G'(x)=f(x); la seconda è la regola di Newton-Leibniz usata nel calcolo pratico. Le proprietà dell'integrale definito (linearità, additività degli intervalli, monotonia) permettono di spezzare e combinare integrali complessi.",
    studyTips:
      "Distingui chiaramente integrale indefinito (funzione primitiva) da integrale definito (numero): sono cose diverse. Esercitati a calcolare integrali definiti applicando meccanicamente F(b)-F(a) e poi verifica con il significato geometrico dell'area. Crea esercizi dove disegni la regione e poi calcoli l'integrale corrispondente.",
  },
  "mat-52": {
    explain:
      "Per calcolare l'area di una regione piana con l'integrale, si usa ∫ₐᵇ|f(x)|dx se l'area è tra la curva e l'asse x, oppure ∫ₐᵇ[f(x)-g(x)]dx se l'area è tra due curve (dove f(x)≥g(x)). Quando la curva cambia segno nell'intervallo, bisogna spezzare l'integrale negli intervalli di segno costante. L'area è sempre un valore positivo.",
    deepen:
      "Se si integra senza il valore assoluto, si ottiene l'area algebrica (che può essere negativa). Per calcolare l'area tra due curve che si intersecano, bisogna prima trovare i punti di intersezione, poi integrare la differenza nella curva superiore meno quella inferiore. L'approccio con integrazione rispetto a y (x come funzione di y) può semplificare alcune regioni.",
    studyTips:
      "Disegna sempre la regione di cui stai calcolando l'area prima di impostare l'integrale: visualizzare aiuta enormemente. Ricordati di usare il valore assoluto o di spezzare l'intervallo quando la funzione cambia segno. Stima l'area geometricamente per verificare che il risultato abbia ordine di grandezza sensato.",
  },
  "mat-53": {
    explain:
      "Ruotando una curva y=f(x) attorno all'asse x, si genera un solido di rotazione. Il volume si calcola con il metodo dei dischi: V = π∫ₐᵇ[f(x)]²dx. Se si ruota attorno all'asse y, o se si usa il metodo delle shell cilindriche, la formula cambia. Questi metodi permettono di calcolare volumi di solidi con simmetria di rotazione.",
    deepen:
      "Il metodo delle shell cilindriche dà V = 2π∫ₐᵇ x·f(x)dx per rotazione attorno all'asse y. Per la rotazione attorno a un asse generico y=k o x=h, basta adattare le formule. Il volume di solidi come sfere, coni e cilindri può essere ricavato con questi metodi integrali, verificando le formule elementari note.",
    studyTips:
      "Disegna sempre il solido di rotazione prima di impostare l'integrale: aiuta a scegliere il metodo corretto. Ricorda che si elevan al quadrato per il metodo dei dischi (come area del cerchio πr²). Verifica il risultato con casi particolari noti: ad esempio la sfera di raggio r deve dare V=(4/3)πr³.",
  },
  "mat-54": {
    explain:
      "Un'equazione differenziale (ED) è un'equazione che contiene una funzione incognita e le sue derivate. L'ordine è il grado della derivata più alta presente. La soluzione generale contiene costanti arbitrarie; la soluzione particolare si trova con le condizioni iniziali. Le ED descrivono moltissimi fenomeni naturali: crescita, decadimento, oscillazioni, circuiti elettrici.",
    deepen:
      "Le ED del primo ordine separabili hanno la forma dy/dx = f(x)g(y) e si risolvono separando le variabili: ∫dy/g(y) = ∫f(x)dx. Le ED lineari del primo ordine si risolvono con il fattore integrante. Le ED del secondo ordine lineari a coefficienti costanti sono fondamentali per lo studio delle oscillazioni e si risolvono cercando soluzioni esponenziali.",
    studyTips:
      "Inizia classificando l'equazione differenziale (ordine, linearità, separabilità) prima di cercare il metodo di soluzione. Verifica sempre la soluzione sostituendola nell'equazione originale. Collega ogni tipo di ED a un fenomeno fisico reale per dare senso ai simboli.",
  },
  "mat-55": {
    explain:
      "Una successione è una funzione definita sui numeri naturali: a₁, a₂, a₃, ... Una serie numerica è la somma dei termini di una successione: S = Σaₙ. La serie converge se la somma parziale Sₙ tende a un valore finito L; diverge se tende a ±∞; è indeterminata altrimenti. La convergenza di una serie è una proprietà molto più delicata della convergenza di una successione.",
    deepen:
      "Una condizione necessaria (ma non sufficiente) per la convergenza della serie è che il termine generale aₙ tenda a zero. I criteri di convergenza più usati sono il criterio del rapporto (o di D'Alembert) e il criterio della radice (o di Cauchy). La convergenza assoluta (convergenza di Σ|aₙ|) implica la convergenza semplice ma non viceversa.",
    studyTips:
      "Impara prima le serie standard (geometrica, armonica) come punti di riferimento. Per studiare la convergenza, prova prima il criterio più semplice (termine generale tende a zero?) prima di usare criteri più potenti. Crea una mappa concettuale con i criteri di convergenza e le condizioni in cui si applicano.",
  },
  "mat-56": {
    explain:
      "La serie geometrica Σqⁿ converge a 1/(1-q) se |q|<1 e diverge se |q|≥1. La serie armonica Σ1/n diverge nonostante il termine generale tenda a zero: è un esempio fondamentale che mostra come la condizione aₙ→0 non basti per la convergenza. La serie armonica alternata Σ(-1)ⁿ/n invece converge per il criterio di Leibniz.",
    deepen:
      "La serie di Riemann Σ1/nᵖ converge se p>1 e diverge se p≤1: questo è lo strumento di confronto standard per molte serie. Le serie di potenze Σaₙ(x-x₀)ⁿ convergono in un intervallo centrato in x₀ detto raggio di convergenza. Le serie di Taylor e di Maclaurin sono serie di potenze che approssimano funzioni differenziabili.",
    studyTips:
      "Memorizza a fondo serie geometrica e serie armonica: sono i casi di riferimento per quasi tutti gli esercizi sulle serie. Pratica il criterio del confronto usando queste serie note come termine di paragone. Costruisci una tabella delle serie più comuni con il loro comportamento (convergente/divergente) e la somma se nota.",
  },
  "mat-57": {
    explain:
      "Il calcolo combinatorio studia il numero di modi di ordinare o selezionare oggetti. Le disposizioni semplici Dₙ,ₖ = n!/(n-k)! contano i modi di scegliere k oggetti da n e metterli in ordine. Le permutazioni Pₙ = n! contano tutti gli ordini possibili di n oggetti. Se ci sono oggetti ripetuti, le permutazioni si dividono per i fattoriali delle ripetizioni.",
    deepen:
      "Le disposizioni con ripetizione permettono di usare lo stesso oggetto più volte: Dₙ,ₖ = nᵏ. Le permutazioni circolari di n oggetti sono (n-1)! perché si fissa un elemento per eliminare le rotazioni equivalenti. Il fattoriale n! cresce molto rapidamente e si usa la formula di Stirling n! ≈ √(2πn)·(n/e)ⁿ per approssimarlo per grandi n.",
    studyTips:
      'La domanda chiave in ogni problema combinatorio è: "L\'ordine conta?". Se sì, usa disposizioni; se no, usa combinazioni. Leggi attentamente il testo per capire se gli oggetti sono distinguibili e se si può ripetere la scelta. Verifica il risultato con casi piccoli (n=2,3) che puoi enumerare a mano.',
  },
  "mat-58": {
    explain:
      "Le combinazioni Cₙ,ₖ = n!/(k!(n-k)!) contano il numero di modi di scegliere k oggetti da n senza badare all'ordine. I coefficienti binomiali (n su k) sono proprio i valori Cₙ,ₖ e appaiono nel binomio di Newton: (a+b)ⁿ = Σ Cₙ,ₖ aⁿ⁻ᵏ bᵏ. Il triangolo di Pascal organizza visivamente i coefficienti binomiali e mostra la relazione Cₙ,ₖ = Cₙ₋₁,ₖ₋₁ + Cₙ₋₁,ₖ.",
    deepen:
      "I coefficienti binomiali hanno molte proprietà: simmetria (Cₙ,ₖ = Cₙ,ₙ₋ₖ), somma di riga (Σ Cₙ,ₖ = 2ⁿ), alternanza di segno (Σ (-1)ᵏ Cₙ,ₖ = 0). Il binomio di Newton si usa in algebra per elevare a potenza espressioni binomiali senza moltiplicare ripetutamente. Il multinomio di Newton generalizza al caso di più termini.",
    studyTips:
      'Costruisci il triangolo di Pascal per le prime 6-7 righe a memoria: ti servirà spesso e ti aiuta a intuire i pattern. Distingui chiaramente le combinazioni dalle disposizioni: "quanti sottogruppi di k persone da un gruppo di n?" usa combinazioni. Esercitati a sviluppare (a+b)ⁿ per piccoli n usando i coefficienti binomiali.',
  },
  "mat-59": {
    explain:
      "La probabilità classica definisce P(A) = casi favorevoli / casi totali, valida quando tutti gli esiti sono equiprobabili. La definizione assiomatica di Kolmogorov pone tre assiomi: P(A)≥0, P(spazio campionario)=1, e la probabilità di eventi disgiunti è la somma delle probabilità. La probabilità misura la nostra incertezza su eventi futuri su una scala da 0 (impossibile) a 1 (certo).",
    deepen:
      "La probabilità frequentista interpreta P(A) come il limite della frequenza relativa su molte ripetizioni. La probabilità soggettiva misura il grado di credenza in un evento. Le proprietà derivate dagli assiomi includono: P(Ā)=1-P(A), P(A∪B)=P(A)+P(B)-P(A∩B). La sigma-algebra è la struttura matematica su cui si definisce formalmente la probabilità.",
    studyTips:
      "Parti sempre dallo spazio campionario: elenca tutti gli esiti possibili prima di calcolare qualsiasi probabilità. Impara a riconoscere quando usare la definizione classica (esiti equiprobabili) e quando serve l'approccio assiomatico. Verifica i tuoi calcoli controllando che la somma delle probabilità di tutti gli esiti sia 1.",
  },
  "mat-60": {
    explain:
      "La probabilità condizionata P(A|B) = P(A∩B)/P(B) è la probabilità che accada A sapendo che è già accaduto B. Due eventi A e B sono indipendenti se P(A∩B) = P(A)·P(B), cioè se il verificarsi di uno non influenza la probabilità dell'altro. L'indipendenza è un concetto fondamentale: molti modelli probabilistici la assumono come ipotesi.",
    deepen:
      "La formula della probabilità totale dice che P(A) = Σ P(A|Bᵢ)·P(Bᵢ) se i Bᵢ formano una partizione dello spazio campionario. L'indipendenza si estende a più eventi: A₁,...,Aₙ sono indipendenti se per ogni sottoinsieme la probabilità dell'intersezione è il prodotto delle probabilità. Indipendenza e incompatibilità (eventi disgiunti) sono concetti diversi e da non confondere.",
    studyTips:
      "Disegna sempre un diagramma di Venn o un albero di probabilità per visualizzare le relazioni tra eventi. Per l'indipendenza, controlla sempre la formula P(A∩B)=P(A)·P(B) e non fidarti del solo ragionamento intuitivo. Pratica con esempi concreti (lancio di dadi, estrazione di carte) per sviluppare l'intuizione.",
  },
  "mat-61": {
    explain:
      'Il teorema di Bayes permette di "invertire" la probabilità condizionata: P(Bᵢ|A) = P(A|Bᵢ)·P(Bᵢ) / Σⱼ P(A|Bⱼ)·P(Bⱼ). In pratica, permette di aggiornare la probabilità di una causa dopo aver osservato un effetto. È fondamentale in diagnostica, intelligenza artificiale, analisi dei dati e nella statistica bayesiana.',
    deepen:
      "Il denominatore del teorema di Bayes è la probabilità totale P(A), che funge da fattore di normalizzazione. P(Bᵢ) sono le probabilità a priori (prima dell'osservazione), P(Bᵢ|A) sono le probabilità a posteriori (dopo). L'inferenza bayesiana usa questo teorema per aggiornare le credenze man mano che arrivano nuove evidenze, ed è un intero paradigma statistico alternativo a quello frequentista.",
    studyTips:
      "Costruisci la tabella delle probabilità con righe e colonne per gli eventi: aiuta a organizzare le informazioni. Comprendi il significato pratico del teorema (aggiornare credenze con evidenze) prima di memorizzare la formula. Esercitati su problemi di diagnostica medica o test di qualità dove il teorema di Bayes è naturale.",
  },
  "mat-62": {
    explain:
      "Una variabile aleatoria discreta X associa un numero reale a ogni esito di un esperimento aleatorio, assumendo valori in un insieme finito o numerabile. La distribuzione di probabilità P(X=xᵢ) assegna una probabilità a ogni valore. Il valore atteso E(X) = Σ xᵢ·P(X=xᵢ) è la media pesata dei valori, e la varianza Var(X) = E[(X-μ)²] misura la dispersione.",
    deepen:
      "La funzione di ripartizione F(x) = P(X≤x) è una funzione non decrescente da 0 a 1. Le variabili aleatorie discrete più importanti sono la binomiale, la di Poisson, la geometrica e l'ipergeometrica. Il valore atteso è lineare: E(aX+b) = aE(X)+b. La varianza ha la proprietà Var(aX+b) = a²Var(X).",
    studyTips:
      'Per ogni variabile aleatoria, scrivi sempre la tabella completa dei valori e delle probabilità: è il punto di partenza di qualsiasi calcolo. Verifica che le probabilità sommino a 1 prima di calcolare valore atteso e varianza. Collega il valore atteso al concetto intuitivo di "media a lungo termine" in molte prove ripetute.',
  },
  "mat-63": {
    explain:
      "La distribuzione binomiale B(n,p) descrive il numero di successi in n prove indipendenti, ognuna con probabilità di successo p. La formula è P(X=k) = Cₙ,ₖ · pᵏ · (1-p)ⁿ⁻ᵏ. Il valore atteso è E(X) = np e la varianza è Var(X) = np(1-p). Si usa quando si contano successi/insuccessi in prove ripetute e indipendenti.",
    deepen:
      "La binomiale è la distribuzione discreta più importante dell'inferenza statistica. Per valori grandi di n, la binomiale si approssima con la distribuzione normale con μ=np e σ²=np(1-p). Se n è grande e p è piccolo, si approssima con la distribuzione di Poisson con λ=np. Il test binomiale è uno dei test statistici più usati nella pratica.",
    studyTips:
      "Identifica chiaramente i tre parametri del problema: n (numero prove), p (probabilità successo), k (successi di cui vogliamo la probabilità). Usa la calcolatrice per le potenze e i coefficienti binomiali nei calcoli, ma ragiona sui parametri a mano. Esercitati su problemi dove la binomiale si applica naturalmente: qualità, medicina, sondaggi.",
  },
  "mat-64": {
    explain:
      "La distribuzione di Poisson P(λ) descrive il numero di eventi rari che occorrono in un intervallo di tempo o spazio, quando gli eventi sono indipendenti e avvengono a tasso costante λ. La formula è P(X=k) = e⁻λ · λᵏ / k!. Il valore atteso e la varianza coincidono entrambi con λ. Si usa per contare eventi come chiamate telefoniche, guasti, emissioni radioattive.",
    deepen:
      "La distribuzione di Poisson emerge come limite della binomiale B(n,p) quando n→∞ e p→0 con np→λ costante. Il parametro λ è sia la media che la varianza, il che caratterizza univocamente la distribuzione. La somma di variabili di Poisson indipendenti con parametri λ₁ e λ₂ è ancora di Poisson con parametro λ₁+λ₂.",
    studyTips:
      'Riconosci la distribuzione di Poisson dalle parole "numero di eventi per unità di tempo/spazio" con eventi rari e indipendenti. Ricorda che il parametro λ deve essere espresso nella stessa unità del problema (eventi per ora, per km, ecc.). Controlla se il valore atteso e la varianza campionari sono simili: nella Poisson devono coincidere.',
  },
  "mat-65": {
    explain:
      "Una variabile aleatoria continua ha una distribuzione descritta da una funzione di densità f(x)≥0 con ∫f(x)dx=1. La probabilità è un'area: P(a≤X≤b) = ∫ₐᵇf(x)dx. La distribuzione normale N(μ,σ²) è la più importante: ha forma a campana simmetrica, con media μ e deviazione standard σ. Il 95% dei valori cade entro 2σ dalla media (regola empirica).",
    deepen:
      "La distribuzione normale standard Z~N(0,1) si usa tramite le tavole statistiche per calcolare probabilità. Qualsiasi normale si standardizza con Z=(X-μ)/σ. Il teorema centrale del limite afferma che la media campionaria di n variabili indipendenti tende alla distribuzione normale al crescere di n: questo spiega perché la normale è così comune. Altre distribuzioni continue importanti sono l'esponenziale, la chi-quadro, la t di Student.",
    studyTips:
      "Memorizza la regola 68-95-99.7: entro 1σ cade il 68% dei dati, entro 2σ il 95%, entro 3σ il 99.7%. Quando risolvi problemi con la normale, standardizza sempre prima e poi usa le tavole. Collega la distribuzione normale a fenomeni naturali (altezze, errori di misura) per sviluppare intuizione.",
  },
  "mat-66": {
    explain:
      "La statistica descrittiva riassume e rappresenta i dati con indici numerici. La media aritmetica x̄ = Σxᵢ/n è il centro dei dati. La mediana è il valore centrale quando i dati sono ordinati (non influenzata dagli outlier). La moda è il valore più frequente. Questi tre indici di posizione centrale danno informazioni diverse sulla distribuzione dei dati.",
    deepen:
      "Media, mediana e moda coincidono per distribuzioni simmetriche; divergono per distribuzioni asimmetriche. La media è sensibile ai valori estremi (outlier), mentre la mediana è robusta. Per dati raggruppati in classi, si usano le frequenze. Gli indici di posizione non bastano a descrivere la distribuzione: servono anche gli indici di variabilità come varianza e deviazione standard.",
    studyTips:
      "Per ogni dataset, calcola sempre tutti e tre gli indici di posizione e confrontali: la loro discordanza rivela informazioni importanti sulla forma della distribuzione. Esercitati su dataset reali (voti, altezze, prezzi) per dare senso ai calcoli. Ricorda che la mediana è il valore con rango n/2 nell'ordinamento.",
  },
  "mat-67": {
    explain:
      'La varianza σ² = Σ(xᵢ-x̄)²/n misura la dispersione media dei dati attorno alla media. La deviazione standard σ = √σ² è la misura di dispersione più usata perché ha la stessa unità di misura dei dati. Maggiore è la varianza, più i dati sono "sparsi" attorno alla media; varianza zero significa tutti i dati uguali.',
    deepen:
      "Per un campione (non tutta la popolazione) si usa s² = Σ(xᵢ-x̄)²/(n-1) con n-1 al denominatore (correzione di Bessel) per ottenere uno stimatore non distorto. Il coefficiente di variazione CV = σ/x̄ è adimensionale e permette di confrontare dispersioni tra grandezze diverse. Il range e il range interquartile (IQR) sono altre misure di variabilità più robuste.",
    studyTips:
      'Comprendi intuitivamente la varianza come "distanza quadratica media dalla media": più i dati sono lontani dalla media, più è grande. Per confrontare la variabilità di due distribuzioni con medie diverse, usa il coefficiente di variazione invece della deviazione standard. Esercitati a calcolare varianza e deviazione standard sia per la popolazione che per il campione.',
  },
  "mat-68": {
    explain:
      "La regressione lineare trova la retta y = a + bx che meglio approssima una nuvola di punti (xᵢ, yᵢ) nel piano. I coefficienti si trovano con il metodo dei minimi quadrati, minimizzando la somma dei quadrati degli scarti verticali. La retta di regressione passa sempre per il punto (x̄, ȳ). La regressione serve per prevedere y dato x.",
    deepen:
      "Il coefficiente di correlazione r (da -1 a 1) misura la forza e il verso della relazione lineare: r=1 correlazione positiva perfetta, r=-1 negativa perfetta, r≈0 assenza di correlazione lineare. Il coefficiente R² = r² indica la percentuale di varianza di y spiegata dalla variabile x. La regressione descrive associazione, non causalità: correlazione non implica causa.",
    studyTips:
      "Inizia sempre disegnando lo scatter plot dei dati prima di calcolare la regressione: visualizzare la nuvola di punti aiuta a capire se una relazione lineare ha senso. Ricorda la distinzione tra correlazione (misura di associazione) e regressione (previsione): sono strumenti diversi. Verifica la bontà del modello guardando R² e il grafico dei residui.",
  },
  "mat-69": {
    explain:
      "I numeri complessi estendono i reali aggiungendo l'unità immaginaria i con i²=-1. Un numero complesso z = a + bi ha parte reale a e parte immaginaria b. Le operazioni algebriche si estendono naturalmente: somma, prodotto, e il coniugato z̄ = a - bi. Il modulo |z| = √(a²+b²) misura la \"distanza dall'origine\" nel piano di Argand-Gauss.",
    deepen:
      "La forma trigonometrica (o polare) z = r(cosθ + i·sinθ) usa il modulo r e l'argomento θ. La formula di Eulero eⁱᶿ = cosθ + i·sinθ è uno dei risultati più eleganti della matematica. La formula di De Moivre (cosθ + i·sinθ)ⁿ = cos(nθ) + i·sin(nθ) semplifica il calcolo delle potenze. Ogni equazione polinomiale di grado n ha esattamente n radici complesse (teorema fondamentale dell'algebra).",
    studyTips:
      "Visualizza sempre i numeri complessi come punti nel piano di Argand-Gauss: l'intuizione geometrica aiuta moltissimo. Per moltiplicare numeri complessi in forma polare, moltiplica i moduli e somma gli argomenti. Esercitati sulla conversione tra forma algebrica e forma polare finché non diventa automatica.",
  },
  "mat-70": {
    explain:
      "La geometria analitica nello spazio estende le tecniche del piano a tre dimensioni usando coordinate (x,y,z). Il piano nello spazio ha equazione ax+by+cz+d=0, con il vettore (a,b,c) normale al piano. La retta nello spazio si descrive con equazioni parametriche o come intersezione di due piani. La distanza punto-piano e punto-retta si calcolano con formule analoghe al caso 2D.",
    deepen:
      "Le quadriche sono le superfici di secondo grado nello spazio: sfere, ellissoidi, paraboloidi, iperboloidi. Il prodotto scalare a·b = |a||b|cosθ misura l'angolo tra vettori; il prodotto vettoriale a×b fornisce un vettore perpendicolare ad entrambi. Le trasformazioni nello spazio (rotazioni, traslazioni, riflessioni) si rappresentano con matrici 4×4 in coordinate omogenee.",
    studyTips:
      "Allena la visione spaziale disegnando figure tridimensionali su carta: la geometria 3D richiede intuizione visiva che si sviluppa con la pratica. Parti dai casi particolari (piani coordinati, rette parallele agli assi) per capire le formule generali. Usa software di geometria 3D (GeoGebra 3D) per visualizzare piani, rette e intersezioni.",
  },
};

export default matematica31_70;
