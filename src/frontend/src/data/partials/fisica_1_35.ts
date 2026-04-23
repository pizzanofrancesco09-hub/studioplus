const fisica1_35 = {
  "fis-01": {
    explain:
      "Una grandezza fisica è qualsiasi proprietà misurabile di un fenomeno naturale, come la lunghezza, il tempo o la massa. Per misurarla si confronta con un'unità di misura standard: il Sistema Internazionale (SI) definisce 7 unità base come il metro, il kilogrammo e il secondo. L'errore di misura indica quanto il valore ottenuto può differire da quello reale.",
    deepen:
      "Le grandezze fisiche si dividono in fondamentali (definite indipendentemente) e derivate (ottenute combinando le fondamentali, come la velocità = m/s). La notazione scientifica e le cifre significative sono essenziali per esprimere correttamente i risultati sperimentali. La propagazione degli errori permette di stimare l'incertezza nelle grandezze derivate.",
    studyTips:
      "Memorizza le 7 unità base del SI con i rispettivi simboli e grandezze associate. Esercitati nella conversione tra unità (es. km → m, °C → K) risolvendo almeno 10 esercizi pratici. Crea una tabella riassuntiva con grandezza, simbolo, unità SI e dimensioni fisiche.",
  },
  "fis-02": {
    explain:
      "Un vettore è una grandezza che ha sia un valore numerico (modulo) sia una direzione e un verso, come la forza o la velocità. Uno scalare invece ha solo un valore numerico, come la temperatura o la massa. Per sommare i vettori si usa la regola del parallelogramma o la scomposizione in componenti.",
    deepen:
      "Il prodotto scalare tra due vettori restituisce uno scalare ed è uguale al prodotto dei moduli per il coseno dell'angolo tra di essi. Il prodotto vettoriale restituisce un vettore perpendicolare al piano dei due vettori, con modulo pari al prodotto dei moduli per il seno dell'angolo. La scomposizione in componenti cartesiane (x, y, z) semplifica enormemente i calcoli.",
    studyTips:
      'Disegna sempre i vettori con frecce su carta millimetrata per visualizzare le somme graficamente. Esercitati a scomporre vettori in componenti usando le funzioni trigonometriche sin e cos. Ricorda il metodo "testa-coda" per sommare vettori graficamente e verifica sempre con il calcolo.',
  },
  "fis-03": {
    explain:
      "La cinematica descrive il moto senza preoccuparsi delle cause. Nel moto rettilineo uniforme, la velocità è costante e lo spostamento è proporzionale al tempo (s = v·t). La posizione nel tempo si rappresenta graficamente con una retta.",
    deepen:
      "La velocità media è il rapporto tra spostamento e intervallo di tempo (v = Δs/Δt), mentre la velocità istantanea è il limite di questo rapporto per Δt → 0, cioè la derivata della posizione rispetto al tempo. Nel moto uniforme il grafico s-t è una retta con pendenza uguale alla velocità, mentre il grafico v-t è una retta orizzontale.",
    studyTips:
      "Esercitati a costruire e interpretare i grafici s(t) e v(t): la pendenza del grafico s-t dà la velocità. Risolvi problemi di moto relativo (due treni che si avvicinano, sorpassi) che compaiono spesso nei compiti. Usa sempre le unità di misura e verifica le dimensioni fisiche nelle formule.",
  },
  "fis-04": {
    explain:
      "Nel moto uniformemente accelerato, la velocità cambia in modo costante nel tempo a causa di un'accelerazione uniforme. Le equazioni fondamentali sono: v = v₀ + a·t e s = v₀·t + ½·a·t². Il moto di caduta libera è il caso più comune con a = g ≈ 9,8 m/s².",
    deepen:
      "L'equazione v² = v₀² + 2·a·s permette di trovare la velocità senza conoscere il tempo, ed è molto utile nei problemi pratici. Il grafico v-t è una retta con pendenza uguale all'accelerazione, e l'area sotto la curva rappresenta lo spostamento. Nella caduta libera si trascura la resistenza dell'aria e tutti i corpi cadono con la stessa accelerazione g.",
    studyTips:
      "Memorizza le tre equazioni del moto uniformemente accelerato e identifica sempre le variabili note e incognite prima di iniziare. Esercitati sui problemi di lancio verticale (verso l'alto e verso il basso) fino a padroneggiarne la logica. Disegna sempre uno schema con sistema di riferimento e segni delle grandezze.",
  },
  "fis-05": {
    explain:
      "Nel moto circolare uniforme, un oggetto percorre una circonferenza con velocità costante in modulo ma variabile in direzione. L'accelerazione centripeta è sempre diretta verso il centro della traiettoria e vale a = v²/r. Il periodo T è il tempo per completare un giro.",
    deepen:
      "La velocità angolare ω (rad/s) è legata alla velocità lineare da v = ω·r e al periodo da ω = 2π/T. La forza centripeta non è una forza a sé stante, ma è la risultante delle forze applicate all'oggetto dirette verso il centro (es. tensione di un filo, forza normale, attrito). Nel moto circolare non uniforme compare anche un'accelerazione tangenziale.",
    studyTips:
      "Distingui chiaramente tra velocità angolare ω e velocità lineare v: sono legate da v = ω·r. Esercitati su problemi con curve stradali e satelliti orbitanti per capire quale forza svolge il ruolo centripeto. Ricorda che la forza centripeta fa cambiare direzione ma non il modulo della velocità.",
  },
  "fis-06": {
    explain:
      "Il moto armonico è un'oscillazione periodica in cui il corpo si muove avanti e indietro attorno a una posizione di equilibrio. La forza di richiamo è proporzionale allo spostamento e opposta ad esso: F = -k·x (legge di Hooke). Esempi classici sono il pendolo (per piccole oscillazioni) e la massa su molla.",
    deepen:
      "L'equazione del moto è x(t) = A·cos(ωt + φ), dove A è l'ampiezza, ω = √(k/m) la pulsazione e φ la fase iniziale. L'energia totale rimane costante e si trasforma continuamente tra energia cinetica (massima al centro) e energia potenziale elastica (massima agli estremi). Il periodo del pendolo T = 2π√(L/g) dipende solo dalla lunghezza e non dalla massa.",
    studyTips:
      "Studia separatamente la massa su molla e il pendolo, memorizzando le rispettive formule del periodo. Esercitati a trovare posizione, velocità e accelerazione in un istante qualsiasi usando le funzioni trigonometriche. Collega sempre il moto armonico al cerchio di riferimento per visualizzarlo meglio.",
  },
  "fis-07": {
    explain:
      "Le tre leggi di Newton sono alla base di tutta la meccanica classica. La prima legge (inerzia) dice che un corpo rimane in quiete o in moto rettilineo uniforme se la forza risultante è zero. La seconda legge lega forza, massa e accelerazione: F = m·a. La terza legge afferma che ad ogni azione corrisponde una reazione uguale e contraria.",
    deepen:
      "La prima legge definisce i sistemi di riferimento inerziali, in cui vale la seconda legge. La seconda legge implica che la forza è uguale alla variazione della quantità di moto nel tempo: F = Δp/Δt. La terza legge riguarda sempre due corpi diversi: le forze di azione e reazione agiscono su oggetti differenti e non si annullano mai tra loro.",
    studyTips:
      "Costruisci sempre il diagramma di corpo libero (free body diagram) prima di applicare F = m·a: disegna tutte le forze che agiscono sull'oggetto. Non confondere mai le forze di azione-reazione (3ª legge) con forze in equilibrio (1ª legge). Esercitati su sistemi con più corpi collegati da funi o su piani inclinati.",
  },
  "fis-08": {
    explain:
      "La forza peso è la forza gravitazionale con cui la Terra attrae un corpo verso il basso: P = m·g, dove g ≈ 9,8 m/s². La forza normale è la forza perpendicolare che una superficie esercita su un corpo appoggiato su di essa, impedendogli di penetrarla. Su un piano orizzontale, la forza normale bilancia il peso.",
    deepen:
      "Su un piano inclinato di angolo θ, il peso si scompone in una componente parallela al piano (P·sinθ, che causa il moto) e una perpendicolare (P·cosθ, bilanciata dalla normale). La forza normale non è sempre uguale al peso: su un piano inclinato è N = m·g·cosθ, e varia se ci sono accelerazioni verticali (ascensore in movimento). Il peso dipende da g e cambia con la posizione geografica e l'altitudine.",
    studyTips:
      "Disegna sempre il piano inclinato con le componenti del peso chiaramente indicate. Esercitati a trovare la forza normale in situazioni diverse: piano orizzontale, piano inclinato, ascensore accelerante. Ricorda che peso (forza) e massa (proprietà del corpo) sono concetti diversi, anche se spesso confusi.",
  },
  "fis-09": {
    explain:
      "L'attrito è la forza che si oppone al movimento relativo tra due superfici a contatto. L'attrito statico impedisce il moto fino a un valore massimo (Fs = μs·N), mentre l'attrito dinamico (o cinetico) rallenta il moto già in corso (Fd = μd·N). Il coefficiente di attrito μ dipende dai materiali ma non dall'area di contatto.",
    deepen:
      "Il coefficiente di attrito statico è sempre maggiore di quello dinamico (μs > μd), il che spiega perché è più difficile avviare un moto che mantenerlo. L'attrito volvente (ruote) è molto minore dell'attrito radente ed è fondamentale nella progettazione di veicoli. In assenza di attrito non sarebbe possibile camminare, frenare o stringere viti.",
    studyTips:
      "Impara a distinguere quando si applica l'attrito statico (corpo fermo) e quando quello dinamico (corpo in moto). Risolvi problemi su piani inclinati con e senza attrito confrontando i risultati. Ricorda che la forza di attrito dinamico è sempre opposta al vettore velocità del corpo.",
  },
  "fis-10": {
    explain:
      "Il lavoro è l'energia trasferita da una forza a un oggetto quando questo si sposta. Si calcola come W = F·d·cosθ, dove θ è l'angolo tra forza e spostamento. L'energia cinetica è l'energia posseduta da un corpo in movimento: Ec = ½·m·v².",
    deepen:
      "Il teorema lavoro-energia afferma che il lavoro netto compiuto su un corpo è uguale alla variazione della sua energia cinetica: W_netto = ΔEc. Se la forza è perpendicolare allo spostamento il lavoro è nullo (es. forza centripeta). La potenza è il lavoro compiuto nell'unità di tempo: P = W/t = F·v.",
    studyTips:
      "Memorizza il teorema lavoro-energia e usalo per trovare la velocità finale senza conoscere il tempo. Fai attenzione al segno del lavoro: positivo se la forza aiuta il moto, negativo se lo contrasta. Esercitati su problemi dove forza e spostamento non sono paralleli, ricordando il fattore cosθ.",
  },
  "fis-11": {
    explain:
      "L'energia potenziale è l'energia immagazzinata in un sistema a causa della sua posizione o configurazione. L'energia potenziale gravitazionale è Ep = m·g·h, dove h è l'altezza rispetto a un livello di riferimento scelto arbitrariamente. L'energia potenziale elastica è Ee = ½·k·x², dove k è la costante della molla e x è la deformazione.",
    deepen:
      "L'energia potenziale è associata alle forze conservative, cioè quelle il cui lavoro non dipende dal percorso ma solo dal punto iniziale e finale (gravità, forza elastica). La relazione tra forza conservativa e energia potenziale è F = -dEp/dx: la forza è uguale al gradiente negativo dell'energia potenziale. Le forze non conservative (attrito) dissipano energia meccanica in calore.",
    studyTips:
      "Scegli sempre il livello di riferimento per l'energia potenziale gravitazionale in modo da semplificare i calcoli (spesso il punto più basso). Distingui chiaramente energia potenziale gravitazionale (dipende da h) da quella elastica (dipende da x). Esercitati su problemi con molle compressa che lancia un oggetto: Ee → Ec.",
  },
  "fis-12": {
    explain:
      "Il principio di conservazione dell'energia meccanica afferma che, in assenza di forze non conservative, la somma di energia cinetica e potenziale rimane costante. In formule: Ec₁ + Ep₁ = Ec₂ + Ep₂. Questo permette di risolvere problemi di moto senza calcolare forze e accelerazioni.",
    deepen:
      "Quando sono presenti forze non conservative (attrito, resistenza dell'aria), l'energia meccanica non si conserva ma diminuisce: il lavoro dell'attrito è uguale alla variazione negativa di energia meccanica. L'energia totale (incluso il calore generato) si conserva sempre, in accordo con il primo principio della termodinamica. I problemi con piani inclinati, molle e pendoli si risolvono elegantemente con la conservazione dell'energia.",
    studyTips:
      "Usa la conservazione dell'energia come scorciatoia: quando conosci posizioni e altezze, eviti di calcolare forze e accelerazioni. Identifica sempre se il sistema è conservativo (solo peso e forze elastiche) o non conservativo (presenza di attrito). Esercitati su montagne russe, pendoli e scivoli usando E_tot = costante.",
  },
  "fis-13": {
    explain:
      "La quantità di moto p di un corpo è il prodotto della sua massa per la sua velocità: p = m·v. L'impulso J è la variazione della quantità di moto causata da una forza in un intervallo di tempo: J = F·Δt = Δp. Un grande impulso significa una grande variazione di quantità di moto.",
    deepen:
      "Il principio di conservazione della quantità di moto afferma che, in un sistema isolato (senza forze esterne), la quantità di moto totale rimane costante. Questo vale per qualsiasi interazione tra i corpi del sistema, compresi gli urti. Il teorema impulso-variazione della quantità di moto è la forma integrale della seconda legge di Newton.",
    studyTips:
      "Ricorda che la quantità di moto è un vettore: nei problemi 2D devi conservarla separatamente nelle componenti x e y. Usa la conservazione di p per risolvere problemi di esplosioni e separazioni (es. razzo che espelle propellente). Distingui impulso (F·Δt) da lavoro (F·Δs): uno cambia p, l'altro cambia Ec.",
  },
  "fis-14": {
    explain:
      "Un urto è l'interazione rapida tra due o più corpi in cui si scambiano forze molto intense per un breve tempo. Negli urti elastici si conserva sia la quantità di moto sia l'energia cinetica. Negli urti anelastici si conserva solo la quantità di moto, mentre parte dell'energia si trasforma in calore, suono o deformazione.",
    deepen:
      "L'urto completamente anelastico è quello in cui i corpi rimangono uniti dopo l'urto: è quello in cui si perde la maggior quantità di energia cinetica. Il coefficiente di restituzione e (0 ≤ e ≤ 1) misura l'elasticità dell'urto: e = 1 urto perfettamente elastico, e = 0 urto completamente anelastico. Per gli urti frontali in una dimensione, le equazioni di conservazione di p e Ec (se elastico) permettono di trovare le velocità finali.",
    studyTips:
      "Scrivi sempre le equazioni di conservazione della quantità di moto per entrambi i casi (elastico e anelastico). Per gli urti elastici hai due equazioni (p e Ec) e due incognite (v₁', v₂'): risolvile come sistema. Esercitati su urti tra sfere di uguale massa: nell'urto elastico frontale le velocità si scambiano.",
  },
  "fis-15": {
    explain:
      "La legge di gravitazione universale di Newton afferma che due masse si attraggono con una forza proporzionale al prodotto delle masse e inversamente proporzionale al quadrato della distanza: F = G·m₁·m₂/r². La costante G = 6,67×10⁻¹¹ N·m²/kg² è universale. La gravità è sempre attrattiva.",
    deepen:
      "Il campo gravitazionale g è la forza gravitazionale per unità di massa: g = G·M/r². Sulla superficie terrestre g ≈ 9,8 m/s², ma diminuisce con l'altitudine. La velocità di fuga da un pianeta è la velocità minima per sfuggire alla sua attrazione gravitazionale: v_fuga = √(2·G·M/r). La teoria della relatività generale di Einstein ha poi ridefinito la gravità come curvatura dello spazio-tempo.",
    studyTips:
      "Ricorda che la forza gravitazionale varia con r²: se raddoppi la distanza, la forza diventa 4 volte più piccola. Esercitati a calcolare il peso di un corpo a diverse altitudini usando g = G·M/(R+h)². Distingui la costante G (universale) da g (accelerazione di gravità, locale e variabile).",
  },
  "fis-16": {
    explain:
      "Le leggi di Keplero descrivono il moto dei pianeti attorno al Sole. La prima legge dice che le orbite sono ellissi con il Sole in uno dei fuochi. La seconda legge afferma che il raggio vettore pianeta-Sole spazza aree uguali in tempi uguali (il pianeta è più veloce vicino al Sole). La terza legge lega il periodo orbitale alla distanza: T² ∝ a³.",
    deepen:
      "La seconda legge di Keplero è equivalente alla conservazione del momento angolare, che si conserva perché la forza gravitazionale è centrale (diretta lungo il raggio). La terza legge nella forma esatta è T² = (4π²/G·M)·a³, dove M è la massa del corpo centrale. Le leggi di Keplero, derivate empiricamente, trovano giustificazione teorica nella legge di gravitazione universale di Newton.",
    studyTips:
      "Memorizza le tre leggi di Keplero con una frase chiave per ciascuna: ellisse, aree uguali, T²∝a³. Esercitati ad applicare la terza legge confrontando orbite di pianeti diversi (es. Marte e Terra). Collega la seconda legge alla conservazione del momento angolare per capirne il significato fisico profondo.",
  },
  "fis-17": {
    explain:
      "La pressione è la forza esercitata perpendicolarmente su una superficie diviso l'area: P = F/A. Nei fluidi (liquidi e gas) la pressione si trasmette in tutte le direzioni (principio di Pascal). La pressione idrostatica in un liquido aumenta con la profondità: P = P₀ + ρ·g·h.",
    deepen:
      "Il principio di Pascal è alla base del funzionamento dei torchi idraulici e dei freni delle automobili. La pressione atmosferica al livello del mare vale circa 101.325 Pa (1 atm) ed è sostenuta dal peso della colonna d'aria. Il teorema di Bernoulli descrive il moto stazionario dei fluidi ideali: P + ½ρv² + ρgh = costante, mostrando che la pressione diminuisce dove la velocità aumenta.",
    studyTips:
      "Ricorda la formula della pressione idrostatica P = P₀ + ρgh e applicala a vasi comunicanti e manometri. Esercitati con il principio di Pascal: se la forza su un pistone piccolo è piccola, sull'area grande la forza è grande ma lo spostamento è piccolo. Studia le applicazioni del teorema di Bernoulli (portanza degli aerei, tubo di Venturi).",
  },
  "fis-18": {
    explain:
      "Il principio di Archimede afferma che un corpo immerso in un fluido subisce una spinta verso l'alto (spinta di Archimede) uguale al peso del fluido spostato: F_A = ρ_fluido·g·V_immerso. Un corpo galleggia se la spinta di Archimede eguaglia il suo peso. Un corpo affonda se è più denso del fluido.",
    deepen:
      "La condizione di galleggiamento è ρ_corpo < ρ_fluido. I sottomarini modificano la loro densità media pompando acqua o aria nei serbatoi di assetto. Il principio di Archimede vale anche per i gas: le mongolfiere salgono perché l'aria calda all'interno è meno densa di quella esterna. La spinta di Archimede non dipende dalla forma del corpo ma solo dal volume immerso.",
    studyTips:
      "Distingui i tre casi: corpo che affonda (ρ_corpo > ρ_fluido), corpo in equilibrio (ρ_corpo = ρ_fluido), corpo galleggiante (ρ_corpo < ρ_fluido). Esercitati a calcolare la frazione del volume immersa per un corpo che galleggia: V_immerso/V_totale = ρ_corpo/ρ_fluido. Collega il principio alla densità del corpo e del fluido.",
  },
  "fis-19": {
    explain:
      "La temperatura misura l'agitazione media delle particelle di un corpo: più alta è la temperatura, più veloci si muovono le molecole. Il calore è l'energia termica trasferita tra due corpi a temperature diverse, sempre dal caldo al freddo. La scala Kelvin (temperatura assoluta) parte dallo zero assoluto (−273,15 °C) dove il moto termico è minimo.",
    deepen:
      "Il calore specifico c è la quantità di calore necessaria per alzare di 1 K la temperatura di 1 kg di una sostanza: Q = m·c·ΔT. Il calore latente è l'energia assorbita o rilasciata durante un cambio di stato (fusione, evaporazione) senza variazione di temperatura. I meccanismi di trasmissione del calore sono tre: conduzione (solidi), convezione (fluidi) e irraggiamento (qualsiasi mezzo, anche il vuoto).",
    studyTips:
      "Memorizza i valori tipici del calore specifico: acqua (4186 J/kg·K), ferro (~450 J/kg·K). Esercitati sui problemi di calorimetria (miscela di liquidi a temperature diverse) impostando Q_ceduto = Q_assorbito. Distingui calore sensibile (Q = mcΔT) da calore latente (Q = m·L): nei cambi di stato la temperatura non cambia.",
  },
  "fis-20": {
    explain:
      "Quando la temperatura di un solido o liquido aumenta, le sue dimensioni aumentano: è la dilatazione termica. Per i solidi: ΔL = α·L₀·ΔT (dilatazione lineare), dove α è il coefficiente di dilatazione lineare. Per i liquidi si considera la dilatazione volumica: ΔV = β·V₀·ΔT.",
    deepen:
      "Il coefficiente di dilatazione volumica β dei solidi è circa tre volte quello lineare α (β ≈ 3α). L'acqua ha un comportamento anomalo: si contrae tra 0°C e 4°C e poi si dilata come tutti gli altri liquidi, con un massimo di densità a 4°C (fondamentale per la vita acquatica in inverno). Le dilatazioni termiche sono importantissime in ingegneria: ponti, binari ferroviari e tubi hanno giunti di dilatazione per compensarle.",
    studyTips:
      "Studia separatamente la dilatazione lineare, superficiale e volumica dei solidi, ricordando i coefficienti relativi (α, 2α, 3α). Esercitati su problemi pratici: binario ferroviario che si dilata in estate, bicchiere inceppato che si sblocca con acqua calda. Ricorda l'anomalia dell'acqua e la sua importanza biologica.",
  },
  "fis-21": {
    explain:
      "Un gas ideale è un modello in cui le molecole sono puntiformi, non interagiscono tra loro e urtano le pareti elasticamente. Le tre leggi dei gas ideali descrivono come variano pressione, volume e temperatura: legge di Boyle (P·V = costante a T fissa), legge di Charles (V/T = costante a P fissa), legge di Gay-Lussac (P/T = costante a V fisso).",
    deepen:
      "L'equazione di stato del gas ideale unifica tutte e tre le leggi: P·V = n·R·T, dove n è il numero di moli, R = 8,314 J/(mol·K) è la costante universale dei gas e T è la temperatura assoluta in Kelvin. A livello microscopico, la pressione è causata dagli urti delle molecole sulle pareti, e la temperatura è proporzionale all'energia cinetica media delle molecole (teoria cinetica dei gas). I gas reali si discostano dal comportamento ideale ad alte pressioni e basse temperature.",
    studyTips:
      "Usa sempre la temperatura in Kelvin (T[K] = T[°C] + 273,15) nelle equazioni dei gas. Memorizza le tre leggi dei gas come casi speciali di P·V/T = costante. Risolvi i problemi disegnando uno stato iniziale e uno stato finale con le variabili note e incognite.",
  },
  "fis-22": {
    explain:
      "Il primo principio della termodinamica è la legge di conservazione dell'energia applicata ai sistemi termici: l'energia interna di un sistema varia per effetto del calore assorbito e del lavoro compiuto sul sistema. In formule: ΔU = Q - W. L'energia interna U dipende solo dallo stato del sistema, mentre Q e W dipendono dal processo.",
    deepen:
      "Il lavoro compiuto da un gas in espansione è W = P·ΔV per processi isobari, e in generale è l'area sotto la curva nel diagramma P-V. I processi termodinamici principali sono: isobaro (P costante), isocoro (V costante, W=0), isotermo (T costante, ΔU=0 per gas ideale), adiabatico (Q=0). Per un gas monoatomico ideale, l'energia interna è U = (3/2)·n·R·T.",
    studyTips:
      "Disegna sempre il diagramma P-V per visualizzare i processi termodinamici e calcolare il lavoro come area. Ricorda i casi limite: in un processo isocoro W=0 quindi ΔU=Q; in uno isotermo ΔU=0 quindi Q=W. Esercitati su cicli termodinamici (processo che torna allo stato iniziale): ΔU_ciclo = 0.",
  },
  "fis-23": {
    explain:
      'Il secondo principio della termodinamica afferma che il calore fluisce spontaneamente sempre dal corpo più caldo a quello più freddo, mai il contrario. Nessuna macchina termica può avere rendimento 100%, perché parte del calore deve essere ceduta alla sorgente fredda. L\'entropia è la grandezza fisica che misura il "disordine" di un sistema e non può mai diminuire in un processo spontaneo.',
    deepen:
      "Il rendimento massimo teorico di una macchina termica è quello del ciclo di Carnot: η = 1 - T_C/T_H, dove T_C e T_H sono le temperature assolute della sorgente fredda e calda. L'entropia S aumenta in tutti i processi irreversibili (reali) e rimane costante solo nei processi reversibili (ideali). Il secondo principio ha implicazioni profonde sulla direzione del tempo e sull'impossibilità del moto perpetuo di seconda specie.",
    studyTips:
      "Memorizza le due formulazioni del secondo principio (Kelvin-Planck e Clausius) e sappi collegarle. Calcola il rendimento di Carnot per diversi valori di T_H e T_C per capire perché le macchine reali sono meno efficienti. Studia il concetto di entropia come misura del disordine usando esempi pratici (gas che si espande, ghiaccio che si scioglie).",
  },
  "fis-24": {
    explain:
      "Un'onda meccanica è una perturbazione che si propaga attraverso un mezzo trasportando energia senza trasportare materia. Le onde trasversali oscillano perpendicolarmente alla direzione di propagazione (onde su una corda), quelle longitudinali oscillano parallelamente (suono nell'aria). Le grandezze fondamentali sono: ampiezza, lunghezza d'onda λ, frequenza f e velocità v = λ·f.",
    deepen:
      "Il principio di sovrapposizione afferma che due onde che si incontrano si sommano algebricamente: interferenza costruttiva (onde in fase) o distruttiva (onde in opposizione di fase). La risonanza avviene quando la frequenza di un'onda esterna coincide con la frequenza naturale del sistema. Le onde stazionarie si formano per sovrapposizione di un'onda e del suo riflesso, creando nodi (punti fermi) e antinodi (punti di massima oscillazione).",
    studyTips:
      "Ricorda la relazione fondamentale v = λ·f e usala per passare tra lunghezza d'onda e frequenza nota la velocità. Distingui onde trasversali (corde, onde EM) da longitudinali (suono, onde sismiche P). Studia l'interferenza con disegni: due onde in fase si sommano, in opposizione si annullano.",
  },
  "fis-25": {
    explain:
      "Il suono è un'onda meccanica longitudinale che si propaga come compressioni e rarefazioni di un mezzo elastico (aria, acqua, solidi). La velocità del suono nell'aria a 20°C è circa 343 m/s, maggiore nei liquidi e ancora più nei solidi. La frequenza del suono determina l'altezza (tono), l'ampiezza l'intensità (volume).",
    deepen:
      "L'effetto Doppler è la variazione apparente della frequenza di un suono quando sorgente o osservatore sono in movimento relativo: la frequenza aumenta se si avvicinano, diminuisce se si allontanano. L'intensità sonora si misura in decibel (dB): scala logaritmica (ogni +10 dB corrisponde a un'intensità 10 volte maggiore). L'eco è la riflessione del suono su superfici lontane, mentre la riverberazione è la somma di molti echi ravvicinati.",
    studyTips:
      "Memorizza la velocità del suono nell'aria (343 m/s) e sai come varia con la temperatura e il mezzo. Esercitati sul calcolo dell'effetto Doppler per i casi sorgente in moto e osservatore in moto. Studia le applicazioni pratiche: sonar, ultrasuoni medici, livelli di decibel nella vita quotidiana.",
  },
  "fis-26": {
    explain:
      "L'ottica geometrica studia la propagazione della luce trattandola come raggi rettilinei. La luce si propaga in linea retta nei mezzi omogenei e cambia direzione alle interfacce tra mezzi diversi. I fenomeni principali sono: riflessione (rimbalzo della luce), rifrazione (cambiamento di direzione per cambio di mezzo) e assorbimento.",
    deepen:
      "La velocità della luce nel vuoto è c ≈ 3×10⁸ m/s, la velocità più alta possibile nell'universo. Nei mezzi materiali la luce rallenta: v = c/n, dove n è l'indice di rifrazione del mezzo (n > 1 per tutti i mezzi tranne il vuoto). I raggi di luce seguono sempre il percorso che minimizza il tempo di viaggio (principio di Fermat), da cui derivano le leggi di riflessione e rifrazione.",
    studyTips:
      "Inizia sempre dai principi di base: la luce viaggia in linea retta e cambia direzione solo alle interfacce. Esercitati a tracciare raggi luminosi con righello e goniometro per specchi e lenti. Ricorda che i raggi convergono verso i fuochi e usa le regole di costruzione dell'immagine sistematicamente.",
  },
  "fis-27": {
    explain:
      "La riflessione avviene quando la luce rimbalza su una superficie: l'angolo di incidenza è uguale all'angolo di riflessione (rispetto alla normale alla superficie). La rifrazione avviene quando la luce passa da un mezzo a un altro con diverso indice di rifrazione: la legge di Snell è n₁·sin(θ₁) = n₂·sin(θ₂). La riflessione totale interna avviene quando l'angolo di incidenza supera l'angolo critico.",
    deepen:
      "La dispersione della luce (come nel prisma) avviene perché l'indice di rifrazione varia con la frequenza: la luce violetta si rifratte più della rossa. Le fibre ottiche sfruttano la riflessione totale interna per trasmettere segnali luminosi senza perdite. L'arcobaleno è un fenomeno di rifrazione e riflessione interna nelle gocce d'acqua che disperde la luce solare nelle sue componenti cromatiche.",
    studyTips:
      "Memorizza la legge di Snell n₁·sinθ₁ = n₂·sinθ₂ e applicala sistematicamente. Calcola l'angolo critico per la riflessione totale: sinθ_c = n₂/n₁ (con n₁ > n₂). Esercitati con la dispersione ottica e spiega il funzionamento del prisma e dell'arcobaleno.",
  },
  "fis-28": {
    explain:
      "Le lenti convergenti (convesse) fanno convergere i raggi paralleli in un punto detto fuoco F. Le lenti divergenti (concave) fanno divergere i raggi come se provenissero da un fuoco virtuale. La formula dei costruttori di lenti lega le distanze dell'oggetto (d_o) e dell'immagine (d_i) alla lunghezza focale: 1/f = 1/d_o + 1/d_i.",
    deepen:
      "Il potere diottrico di una lente è D = 1/f in diottrie (m⁻¹): una lente con f = 0,5 m ha potere 2 diottrie. Il campo delle applicazioni è vastissimo: occhiali, microscopi, telescopi, fotocamere. Gli specchi sferici (concavi e convessi) seguono le stesse formule delle lenti, con la convenzione dei segni adeguata. L'ingrandimento laterale è m = -d_i/d_o: se negativo l'immagine è capovolta.",
    studyTips:
      "Impara le tre regole di costruzione dell'immagine per lenti: raggio parallelo → passa per il fuoco, raggio per il centro → non devia, raggio per il fuoco → esce parallelo. Esercitati su tutti i casi: oggetto oltre 2F, tra F e 2F, entro F. Ricorda il significato del segno di d_i: positivo = immagine reale, negativo = immagine virtuale.",
  },
  "fis-29": {
    explain:
      "La carica elettrica è una proprietà fondamentale della materia che può essere positiva (protoni) o negativa (elettroni). Cariche dello stesso segno si respingono, cariche di segno opposto si attraggono. La legge di Coulomb descrive la forza tra due cariche puntiformi: F = k·q₁·q₂/r², dove k ≈ 9×10⁹ N·m²/C² è la costante di Coulomb.",
    deepen:
      "La carica elettrica è quantizzata: esiste un'unità minima, la carica dell'elettrone e = 1,6×10⁻¹⁹ C. La costante di Coulomb è legata alla permettività del vuoto ε₀: k = 1/(4πε₀). La struttura matematica della legge di Coulomb è identica a quella della gravitazione universale, ma la forza elettrica può essere sia attrattiva che repulsiva. Nei conduttori le cariche libere si ridistribuiscono fino a quando il campo interno è zero.",
    studyTips:
      "Ricorda che la forza di Coulomb segue la stessa legge della gravitazione (1/r²) ma con le cariche al posto delle masse. Fai attenzione al segno: se le cariche hanno lo stesso segno la forza è repulsiva, se hanno segno opposto è attrattiva. Esercitati su sistemi con tre o più cariche usando il principio di sovrapposizione.",
  },
  "fis-30": {
    explain:
      "Il campo elettrico E è una grandezza vettoriale che descrive la forza per unità di carica positiva che agisce in ogni punto dello spazio. La forza su una carica di prova q è F = q·E. Le linee di campo mostrano graficamente la direzione e il verso del campo, partendo dalle cariche positive e arrivando alle negative.",
    deepen:
      "Il campo elettrico generato da una carica puntiforme è E = k·Q/r², diretto radialmente verso l'esterno (Q > 0) o verso l'interno (Q < 0). In un condensatore a facce piane e parallele il campo è uniforme tra le armature: E = V/d. Il flusso del campo elettrico attraverso una superficie chiusa è proporzionale alla carica totale racchiusa (teorema di Gauss): Φ = Q_enc/ε₀.",
    studyTips:
      "Disegna sempre le linee di campo per visualizzare la geometria del problema: più sono fitte, più il campo è intenso. Usa il teorema di Gauss per calcolare il campo in geometrie con alta simmetria (sfera, cilindro, piano). Ricorda che all'interno di un conduttore in equilibrio il campo è sempre zero.",
  },
  "fis-31": {
    explain:
      "Il potenziale elettrico V in un punto è l'energia potenziale per unità di carica positiva in quel punto. La differenza di potenziale (tensione) tra due punti è il lavoro per spostare una carica unitaria positiva da uno all'altro: V_AB = W_AB/q. Il potenziale di una carica puntiforme è V = k·Q/r.",
    deepen:
      "Le superfici equipotenziali sono perpendicolari alle linee di campo in ogni punto, e una carica si muove spontaneamente da potenziale alto a potenziale basso (se positiva). La relazione tra campo e potenziale è E = -dV/dx: il campo è il gradiente negativo del potenziale. L'energia potenziale di un sistema di due cariche è Ep = k·q₁·q₂/r: positiva se le cariche sono uguali (energia di repulsione), negativa se opposte (energia di legame).",
    studyTips:
      "Ricorda che il potenziale è uno scalare (più facile da sommare del campo vettoriale). Usa la conservazione dell'energia con il potenziale elettrico: q·ΔV = variazione di energia cinetica. Esercitati a costruire le superfici equipotenziali attorno a cariche puntiformi e dipoli.",
  },
  "fis-32": {
    explain:
      "La corrente elettrica è il flusso ordinato di cariche elettriche attraverso un conduttore. L'intensità di corrente I è la quantità di carica che attraversa una sezione in un secondo: I = ΔQ/Δt, misurata in ampere (A). Nei metalli le cariche in moto sono gli elettroni di conduzione, ma per convenzione la corrente è nel verso opposto.",
    deepen:
      'La corrente alternata (CA) cambia periodicamente verso e intensità (frequenza 50 Hz in Europa), mentre quella continua (CC) mantiene verso costante. La densità di corrente J = I/A descrive quanto flusso di cariche attraversa ogni unità di sezione trasversale. La velocità di deriva degli elettroni è molto bassa (mm/s) anche se la corrente "appare" istantaneamente perché è il campo elettrico a propagarsi alla velocità della luce.',
    studyTips:
      "Distingui la corrente convenzionale (verso +) dalla corrente degli elettroni (verso -): nei circuiti si usa sempre quella convenzionale. Memorizza le unità: corrente in A, carica in C, con 1 A = 1 C/s. Esercitati a calcolare la carica totale trasportata in un intervallo di tempo dato e il numero di elettroni corrispondente.",
  },
  "fis-33": {
    explain:
      "La resistenza elettrica R misura quanto un conduttore si oppone al passaggio della corrente. La legge di Ohm afferma che in un conduttore ohmico la corrente è proporzionale alla tensione applicata: V = R·I. L'unità di misura della resistenza è l'ohm (Ω = V/A).",
    deepen:
      "La resistenza di un conduttore metallico dipende dalla sua resistività ρ (proprietà del materiale), dalla lunghezza L e dalla sezione A: R = ρ·L/A. La resistività aumenta con la temperatura nei metalli (più vibrazioni ostacolano il moto degli elettroni). I superconduttori hanno resistività nulla al di sotto di una temperatura critica. Non tutti i materiali sono ohmici: diodi e transistor hanno una relazione non lineare tra V e I.",
    studyTips:
      "Memorizza la legge di Ohm V = R·I e le sue forme: I = V/R e R = V/I. Esercitati con la formula R = ρL/A per confrontare resistenze di conduttori diversi. Studia come variano le resistenze in serie (R_tot = R₁+R₂) e in parallelo (1/R_tot = 1/R₁+1/R₂): sono fondamentali per i circuiti.",
  },
  "fis-34": {
    explain:
      "Un circuito elettrico è un insieme di elementi collegati tra loro (resistori, generatori, condensatori) attraverso cui scorre corrente. Le due leggi di Kirchhoff sono fondamentali: la legge dei nodi (la somma delle correnti entranti in un nodo è uguale a quella uscenti) e la legge delle maglie (la somma delle tensioni in una maglia chiusa è zero).",
    deepen:
      "Il teorema di Thévenin dice che qualsiasi circuito lineare visto da due terminali può essere sostituito con un generatore di tensione ideale in serie con una resistenza. La potenza dissipata da un resistore è P = R·I² = V²/R = V·I. I condensatori in un circuito accumulano carica (e quindi energia) quando vengono caricati da una tensione e si scaricano quando collegati a un resistore (circuito RC).",
    studyTips:
      "Applica sistematicamente le leggi di Kirchhoff: scrivi un'equazione per ogni nodo e una per ogni maglia indipendente. Per circuiti semplici usa le formule per resistenze in serie e parallelo prima di applicare Kirchhoff. Esercitati su circuiti con ponti di Wheatstone e partitori di tensione che compaiono spesso nei problemi di esame.",
  },
  "fis-35": {
    explain:
      "L'energia elettrica è l'energia trasportata dalla corrente attraverso un circuito. La potenza elettrica è l'energia trasferita per unità di tempo: P = V·I = I²·R = V²/R, misurata in watt (W). L'energia consumata in un intervallo di tempo è E = P·t, misurata in joule (J) o in kilowattora (kWh) nelle bollette.",
    deepen:
      "Nelle linee di trasmissione elettrica si utilizza l'alta tensione per ridurre le perdite per effetto Joule (P_persa = I²·R): raddoppiando la tensione si dimezza la corrente e si riducono le perdite di un fattore 4. Il rendimento di un dispositivo elettrico è η = P_utile/P_totale × 100%. Il kilowattora (kWh) è l'unità pratica usata nelle bollette: 1 kWh = 3,6×10⁶ J.",
    studyTips:
      "Ricorda tutte le forme della potenza elettrica: P = VI = I²R = V²/R e scegli quella più comoda in base alle variabili note. Esercitati a calcolare il consumo energetico e il costo della bolletta (kWh × tariffa). Collega l'effetto Joule (calore per corrente) alle applicazioni pratiche: stufa, lampadina, fusibili.",
  },
};

export default fisica1_35;
