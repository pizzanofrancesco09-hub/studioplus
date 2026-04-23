import Map "mo:core/Map";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";



actor {
  module Difficulty {
    public type Difficulty = {
      #facile;
      #media;
      #difficile;
    };

    public func compare(level1 : Difficulty, level2 : Difficulty) : Order.Order {
      switch (level1, level2) {
        case (#facile, #facile) { #equal };
        case (#facile, _) { #less };
        case (#media, #facile) { #greater };
        case (#media, #media) { #equal };
        case (#media, #difficile) { #less };
        case (#difficile, #difficile) { #equal };
        case (#difficile, _) { #greater };
      };
    };
  };

  type Difficulty = Difficulty.Difficulty;

  public type Topic = {
    id : Text;
    title : Text;
    difficulty : Difficulty;
  };

  public type Subject = {
    name : Text;
    topics : [Topic];
  };

  module Topic {
    public func compare(t1 : Topic, t2 : Topic) : Order.Order {
      Text.compare(t1.id, t2.id);
    };
  };

  module Subject {
    public func compare(s1 : Subject, s2 : Subject) : Order.Order {
      Text.compare(s1.name, s2.name);
    };
  };

  // Migration compatibility: preserve old stable variables so M0169/M0170 is not triggered.
  // 'openAiApiKey' was a Text stable var in previous version.
  // 'seedSubjects' was a [Text] stable var in previous version.
  // 'ic' was the IC management canister let-binding (implicitly stable) in previous version.
  stable var openAiApiKey : Text = "";
  stable var seedSubjects : [Text] = [];
  type HttpHeader = { name : Text; value : Text };
  type TransformFn = shared query {
    context : Blob;
    response : { body : Blob; headers : [HttpHeader]; status : Nat };
  } -> async { body : Blob; headers : [HttpHeader]; status : Nat };
  type IcActor = actor {
    http_request : shared {
      url : Text;
      method : { #get; #head; #post };
      headers : [HttpHeader];
      body : ?Blob;
      max_response_bytes : ?Nat64;
      transform : ?{ function : TransformFn; context : Blob };
    } -> async { status : Nat; headers : [HttpHeader]; body : Blob };
  };
  let ic : IcActor = actor "aaaaa-aa";
  // Reference all migration vars to suppress M0194 unused warnings
  ignore openAiApiKey;
  ignore seedSubjects;
  ignore ic;

  let subjects = Map.empty<Text, Subject>();

  // usersReadTopics: userId → Set of composite keys "subjectName#topicId"
  let usersReadTopics = Map.empty<Text, Set.Set<Text>>();

  // Best scores: "subjectName#topicId" → (score, total, percentage, elapsedSeconds)
  let bestScores = Map.empty<Text, (Nat, Nat, Nat, Nat)>();

  // Object storage URLs: subjectName → URL of the JSON content file
  let contentUrls = Map.empty<Text, Text>();

  // ── Initialize subjects on fresh install ───────────────────────────────────
  do {
    let italianoTopics : [Topic] = [
      { id = "it-01"; title = "Le parti del discorso"; difficulty = #facile },
      { id = "it-02"; title = "Il verbo: modi e tempi"; difficulty = #media },
      { id = "it-03"; title = "La sintassi della frase semplice"; difficulty = #media },
      { id = "it-04"; title = "La sintassi del periodo"; difficulty = #difficile },
      { id = "it-05"; title = "Ortografia e punteggiatura"; difficulty = #facile },
      { id = "it-06"; title = "Il testo narrativo"; difficulty = #facile },
      { id = "it-07"; title = "Il testo descrittivo"; difficulty = #facile },
      { id = "it-08"; title = "Il testo argomentativo"; difficulty = #media },
      { id = "it-09"; title = "Il testo espositivo"; difficulty = #facile },
      { id = "it-10"; title = "Le figure retoriche"; difficulty = #media },
      { id = "it-11"; title = "La poesia: metrica e figure"; difficulty = #media },
      { id = "it-12"; title = "Dante Alighieri e la Divina Commedia"; difficulty = #difficile },
      { id = "it-13"; title = "Francesco Petrarca e il Canzoniere"; difficulty = #difficile },
      { id = "it-14"; title = "Giovanni Boccaccio e il Decameron"; difficulty = #media },
      { id = "it-15"; title = "Il Rinascimento letterario"; difficulty = #media },
      { id = "it-16"; title = "Alessandro Manzoni e I Promessi Sposi"; difficulty = #difficile },
      { id = "it-17"; title = "Giacomo Leopardi e la poesia"; difficulty = #difficile },
      { id = "it-18"; title = "Giovanni Verga e il Verismo"; difficulty = #media },
      { id = "it-19"; title = "Il Decadentismo e Gabriele D'Annunzio"; difficulty = #media },
      { id = "it-20"; title = "Giovanni Pascoli e il Simbolismo"; difficulty = #media },
      { id = "it-21"; title = "Luigi Pirandello: vita e opere"; difficulty = #media },
      { id = "it-22"; title = "Italo Svevo e il romanzo moderno"; difficulty = #difficile },
      { id = "it-23"; title = "Eugenio Montale e la poesia del Novecento"; difficulty = #difficile },
      { id = "it-24"; title = "La lettura e l'analisi del testo letterario"; difficulty = #media },
      { id = "it-25"; title = "La scrittura del tema"; difficulty = #facile },
      { id = "it-26"; title = "Epica classica: Iliade e Odissea"; difficulty = #media },
      { id = "it-27"; title = "Il Romanticismo italiano"; difficulty = #media },
      { id = "it-28"; title = "Ugo Foscolo e i Sepolcri"; difficulty = #media },
      { id = "it-29"; title = "Pier Paolo Pasolini e il Novecento"; difficulty = #difficile },
      { id = "it-30"; title = "Italo Calvino e la narrativa contemporanea"; difficulty = #media },
      { id = "it-31"; title = "Dante Alighieri e la Divina Commedia"; difficulty = #difficile },
      { id = "it-32"; title = "Francesco Petrarca e il Canzoniere"; difficulty = #difficile },
      { id = "it-33"; title = "Giovanni Boccaccio e il Decameron"; difficulty = #media },
      { id = "it-34"; title = "Ludovico Ariosto e l'Orlando Furioso"; difficulty = #difficile },
      { id = "it-35"; title = "Torquato Tasso e la Gerusalemme Liberata"; difficulty = #difficile },
      { id = "it-36"; title = "Niccolo Machiavelli e Il Principe"; difficulty = #difficile },
      { id = "it-37"; title = "Galileo Galilei e la prosa scientifica"; difficulty = #media },
      { id = "it-38"; title = "Carlo Goldoni e la riforma del teatro"; difficulty = #media },
      { id = "it-39"; title = "Vittorio Alfieri e la tragedia"; difficulty = #difficile },
      { id = "it-40"; title = "Ugo Foscolo e i Sepolcri"; difficulty = #difficile },
      { id = "it-41"; title = "Alessandro Manzoni e I Promessi Sposi"; difficulty = #difficile },
      { id = "it-42"; title = "Giacomo Leopardi e i Canti"; difficulty = #difficile },
      { id = "it-43"; title = "Il Risorgimento nella letteratura italiana"; difficulty = #media },
      { id = "it-44"; title = "Giovanni Verga e il Verismo"; difficulty = #difficile },
      { id = "it-45"; title = "Giosue Carducci e la poesia civile"; difficulty = #media },
      { id = "it-46"; title = "Giovanni Pascoli e il Fanciullino"; difficulty = #media },
      { id = "it-47"; title = "Gabriele D'Annunzio e il Decadentismo"; difficulty = #difficile },
      { id = "it-48"; title = "Luigi Pirandello e il teatro dell'assurdo"; difficulty = #difficile },
      { id = "it-49"; title = "Italo Svevo e la coscienza moderna"; difficulty = #difficile },
      { id = "it-50"; title = "Il Futurismo e Marinetti"; difficulty = #media },
      { id = "it-51"; title = "Giuseppe Ungaretti e la poesia della guerra"; difficulty = #media },
      { id = "it-52"; title = "Eugenio Montale e il correlativo oggettivo"; difficulty = #difficile },
      { id = "it-53"; title = "Umberto Saba e il Canzoniere"; difficulty = #media },
      { id = "it-54"; title = "Ugo Foscolo"; difficulty = #media },
      { id = "it-55"; title = "Giacomo Leopardi"; difficulty = #difficile },
      { id = "it-56"; title = "Alessandro Manzoni e il Romanticismo"; difficulty = #difficile },
      { id = "it-57"; title = "Il romanzo italiano dell'Ottocento"; difficulty = #media },
      { id = "it-58"; title = "Il giornalismo e la critica letteraria"; difficulty = #media },
      { id = "it-59"; title = "La letteratura italiana contemporanea"; difficulty = #facile },
      { id = "it-60"; title = "Il racconto breve e il genere noir"; difficulty = #facile },
      { id = "it-61"; title = "La narrativa di fantascienza italiana"; difficulty = #facile },
      { id = "it-62"; title = "La letteratura femminile italiana"; difficulty = #media },
      { id = "it-63"; title = "Il cinema e la letteratura italiana"; difficulty = #facile },
      { id = "it-64"; title = "La canzone d'autore e la poesia"; difficulty = #facile },
      { id = "it-65"; title = "I premi letterari italiani"; difficulty = #facile },
      { id = "it-66"; title = "La lingua italiana nel mondo"; difficulty = #facile },
      { id = "it-67"; title = "I dialetti italiani e le varieta regionali"; difficulty = #facile },
      { id = "it-68"; title = "La lingua italiana: storia e evoluzione"; difficulty = #media },
      { id = "it-69"; title = "La retorica e le figure stilistiche"; difficulty = #media },
      { id = "it-70"; title = "La scrittura creativa e le tecniche narrative"; difficulty = #facile },
    ];

    let matematicaTopics : [Topic] = [
      { id = "mat-01"; title = "I numeri naturali e le operazioni"; difficulty = #facile },
      { id = "mat-02"; title = "I numeri interi relativi"; difficulty = #facile },
      { id = "mat-03"; title = "Le frazioni e i numeri razionali"; difficulty = #facile },
      { id = "mat-04"; title = "Proporzioni e percentuali"; difficulty = #facile },
      { id = "mat-05"; title = "Le espressioni algebriche e i monomi"; difficulty = #media },
      { id = "mat-06"; title = "I polinomi e le operazioni"; difficulty = #media },
      { id = "mat-07"; title = "Le equazioni di primo grado"; difficulty = #facile },
      { id = "mat-08"; title = "I sistemi di equazioni"; difficulty = #media },
      { id = "mat-09"; title = "Le equazioni di secondo grado"; difficulty = #media },
      { id = "mat-10"; title = "Le disequazioni"; difficulty = #media },
      { id = "mat-11"; title = "Il piano cartesiano e le funzioni"; difficulty = #media },
      { id = "mat-12"; title = "La retta nel piano cartesiano"; difficulty = #media },
      { id = "mat-13"; title = "Le radici e i radicali"; difficulty = #media },
      { id = "mat-14"; title = "I logaritmi e le esponenziali"; difficulty = #difficile },
      { id = "mat-15"; title = "La geometria euclidea: punti, rette e angoli"; difficulty = #facile },
      { id = "mat-16"; title = "I triangoli: proprieta e criteri di congruenza"; difficulty = #facile },
      { id = "mat-17"; title = "Il teorema di Pitagora"; difficulty = #facile },
      { id = "mat-18"; title = "I poligoni e le loro aree"; difficulty = #facile },
      { id = "mat-19"; title = "Il cerchio e la circonferenza"; difficulty = #facile },
      { id = "mat-20"; title = "Similitudine e teorema di Talete"; difficulty = #media },
      { id = "mat-21"; title = "La trigonometria"; difficulty = #difficile },
      { id = "mat-22"; title = "I solidi geometrici e i volumi"; difficulty = #media },
      { id = "mat-23"; title = "Le successioni e le progressioni"; difficulty = #media },
      { id = "mat-24"; title = "La statistica descrittiva"; difficulty = #facile },
      { id = "mat-25"; title = "Il calcolo delle probabilita"; difficulty = #media },
      { id = "mat-26"; title = "Le funzioni reali e i limiti"; difficulty = #difficile },
      { id = "mat-27"; title = "Le derivate e il calcolo differenziale"; difficulty = #difficile },
      { id = "mat-28"; title = "Gli integrali e il calcolo integrale"; difficulty = #difficile },
      { id = "mat-29"; title = "I numeri complessi"; difficulty = #difficile },
      { id = "mat-30"; title = "La geometria analitica: coniche"; difficulty = #difficile },
      { id = "mat-31"; title = "Le equazioni di secondo grado"; difficulty = #media },
      { id = "mat-32"; title = "Le disequazioni di secondo grado"; difficulty = #media },
      { id = "mat-33"; title = "I sistemi di equazioni"; difficulty = #media },
      { id = "mat-34"; title = "Le equazioni parametriche"; difficulty = #difficile },
      { id = "mat-35"; title = "La geometria analitica: retta e piano"; difficulty = #media },
      { id = "mat-36"; title = "La parabola e la sua equazione"; difficulty = #media },
      { id = "mat-37"; title = "La circonferenza e la sua equazione"; difficulty = #media },
      { id = "mat-38"; title = "L'ellisse e l'iperbole"; difficulty = #difficile },
      { id = "mat-39"; title = "Le funzioni esponenziali"; difficulty = #media },
      { id = "mat-40"; title = "Le funzioni logaritmiche"; difficulty = #media },
      { id = "mat-41"; title = "Le equazioni esponenziali e logaritmiche"; difficulty = #difficile },
      { id = "mat-42"; title = "La trigonometria: seno, coseno, tangente"; difficulty = #media },
      { id = "mat-43"; title = "Le equazioni trigonometriche"; difficulty = #difficile },
      { id = "mat-44"; title = "I numeri complessi"; difficulty = #difficile },
      { id = "mat-45"; title = "Le successioni numeriche"; difficulty = #media },
      { id = "mat-46"; title = "Le progressioni aritmetiche e geometriche"; difficulty = #media },
      { id = "mat-47"; title = "Il calcolo combinatorio"; difficulty = #media },
      { id = "mat-48"; title = "La probabilita classica"; difficulty = #media },
      { id = "mat-49"; title = "La probabilita condizionata e il teorema di Bayes"; difficulty = #difficile },
      { id = "mat-50"; title = "Le variabili aleatorie e le distribuzioni"; difficulty = #difficile },
      { id = "mat-51"; title = "La distribuzione normale (gaussiana)"; difficulty = #difficile },
      { id = "mat-52"; title = "I limiti di funzione"; difficulty = #difficile },
      { id = "mat-53"; title = "La continuita delle funzioni"; difficulty = #difficile },
      { id = "mat-54"; title = "Le derivate: definizione e calcolo"; difficulty = #difficile },
      { id = "mat-55"; title = "Le regole di derivazione"; difficulty = #media },
      { id = "mat-56"; title = "Le applicazioni delle derivate"; difficulty = #difficile },
      { id = "mat-57"; title = "Lo studio di funzione"; difficulty = #difficile },
      { id = "mat-58"; title = "Gli integrali indefiniti"; difficulty = #difficile },
      { id = "mat-59"; title = "Gli integrali definiti e il teorema fondamentale"; difficulty = #difficile },
      { id = "mat-60"; title = "Le equazioni differenziali"; difficulty = #difficile },
      { id = "mat-61"; title = "Le matrici e i determinanti"; difficulty = #difficile },
      { id = "mat-62"; title = "I sistemi lineari e l'algebra lineare"; difficulty = #difficile },
      { id = "mat-63"; title = "I vettori nel piano e nello spazio"; difficulty = #media },
      { id = "mat-64"; title = "La geometria solida: prismi e piramidi"; difficulty = #media },
      { id = "mat-65"; title = "La geometria solida: cilindri, coni e sfere"; difficulty = #media },
      { id = "mat-66"; title = "I poliedri regolari"; difficulty = #media },
      { id = "mat-67"; title = "La topologia elementare"; difficulty = #difficile },
      { id = "mat-68"; title = "La logica matematica e i connettivi"; difficulty = #media },
      { id = "mat-69"; title = "La teoria degli insiemi avanzata"; difficulty = #media },
      { id = "mat-70"; title = "La matematica finanziaria"; difficulty = #facile },
    ];

    let storiaTopics : [Topic] = [
      { id = "st-01"; title = "La preistoria e le prime civilta"; difficulty = #facile },
      { id = "st-02"; title = "L'antico Egitto"; difficulty = #facile },
      { id = "st-03"; title = "La Grecia antica"; difficulty = #facile },
      { id = "st-04"; title = "La civilta romana: dalle origini alla Repubblica"; difficulty = #media },
      { id = "st-05"; title = "L'Impero Romano"; difficulty = #media },
      { id = "st-06"; title = "La caduta di Roma e il Medioevo"; difficulty = #media },
      { id = "st-07"; title = "Il feudalesimo e la societa medievale"; difficulty = #media },
      { id = "st-08"; title = "Le Crociate"; difficulty = #media },
      { id = "st-09"; title = "L'Umanesimo e il Rinascimento"; difficulty = #media },
      { id = "st-10"; title = "La Riforma Protestante"; difficulty = #media },
      { id = "st-11"; title = "Le grandi scoperte geografiche"; difficulty = #facile },
      { id = "st-12"; title = "Il Seicento: crisi e trasformazioni"; difficulty = #media },
      { id = "st-13"; title = "L'Illuminismo e le rivoluzioni scientifiche"; difficulty = #media },
      { id = "st-14"; title = "La Rivoluzione Americana"; difficulty = #media },
      { id = "st-15"; title = "La Rivoluzione Francese"; difficulty = #media },
      { id = "st-16"; title = "Napoleone Bonaparte"; difficulty = #media },
      { id = "st-17"; title = "Il Risorgimento italiano"; difficulty = #media },
      { id = "st-18"; title = "La Rivoluzione Industriale"; difficulty = #media },
      { id = "st-19"; title = "L'imperialismo e la colonizzazione"; difficulty = #difficile },
      { id = "st-20"; title = "La Prima Guerra Mondiale"; difficulty = #media },
      { id = "st-21"; title = "La Rivoluzione Russa"; difficulty = #difficile },
      { id = "st-22"; title = "Il fascismo in Italia"; difficulty = #media },
      { id = "st-23"; title = "Il nazismo in Germania"; difficulty = #media },
      { id = "st-24"; title = "La Seconda Guerra Mondiale"; difficulty = #media },
      { id = "st-25"; title = "La Shoah"; difficulty = #difficile },
      { id = "st-26"; title = "Il dopoguerra e la Guerra Fredda"; difficulty = #media },
      { id = "st-27"; title = "La decolonizzazione"; difficulty = #difficile },
      { id = "st-28"; title = "L'Italia repubblicana"; difficulty = #media },
      { id = "st-29"; title = "Gli anni di piombo e il terrorismo"; difficulty = #difficile },
      { id = "st-30"; title = "Il crollo del muro di Berlino e la globalizzazione"; difficulty = #media },
      { id = "st-31"; title = "La Rivoluzione Francese"; difficulty = #media },
      { id = "st-32"; title = "Napoleone Bonaparte e l'Impero"; difficulty = #media },
      { id = "st-33"; title = "Il Congresso di Vienna e la Restaurazione"; difficulty = #media },
      { id = "st-34"; title = "I moti rivoluzionari del 1820 e 1830"; difficulty = #media },
      { id = "st-35"; title = "Il Risorgimento italiano"; difficulty = #media },
      { id = "st-36"; title = "Cavour, Garibaldi e l'Unita d'Italia"; difficulty = #media },
      { id = "st-37"; title = "La Seconda Rivoluzione Industriale"; difficulty = #media },
      { id = "st-38"; title = "L'imperialismo e la colonizzazione"; difficulty = #difficile },
      { id = "st-39"; title = "La Belle Epoque"; difficulty = #facile },
      { id = "st-40"; title = "La Prima Guerra Mondiale"; difficulty = #media },
      { id = "st-41"; title = "La Rivoluzione Russa e il comunismo"; difficulty = #difficile },
      { id = "st-42"; title = "Il dopoguerra e la crisi del 1929"; difficulty = #media },
      { id = "st-43"; title = "Il Fascismo in Italia"; difficulty = #media },
      { id = "st-44"; title = "Il Nazismo in Germania"; difficulty = #media },
      { id = "st-45"; title = "La Seconda Guerra Mondiale"; difficulty = #media },
      { id = "st-46"; title = "La Shoah e i crimini contro l'umanita"; difficulty = #difficile },
      { id = "st-47"; title = "La Resistenza italiana"; difficulty = #media },
      { id = "st-48"; title = "La Guerra Fredda"; difficulty = #media },
      { id = "st-49"; title = "La decolonizzazione e i nuovi stati"; difficulty = #difficile },
      { id = "st-50"; title = "Il Piano Marshall e la ricostruzione europea"; difficulty = #facile },
      { id = "st-51"; title = "La nascita della Repubblica Italiana"; difficulty = #media },
      { id = "st-52"; title = "Il boom economico italiano degli anni '60"; difficulty = #facile },
      { id = "st-53"; title = "La guerra del Vietnam"; difficulty = #media },
      { id = "st-54"; title = "La crisi di Cuba"; difficulty = #media },
      { id = "st-55"; title = "Il '68 e i movimenti sociali"; difficulty = #media },
      { id = "st-56"; title = "La crisi dei missili cubani"; difficulty = #media },
      { id = "st-57"; title = "Il Sessantotto e i movimenti studenteschi"; difficulty = #media },
      { id = "st-58"; title = "Gli anni di piombo in Italia"; difficulty = #media },
      { id = "st-59"; title = "La caduta del muro di Berlino e la fine dell'URSS"; difficulty = #media },
      { id = "st-60"; title = "Le guerre nel Golfo Persico"; difficulty = #media },
      { id = "st-61"; title = "L'Unione Europea: storia e sviluppo"; difficulty = #media },
      { id = "st-62"; title = "La guerra nei Balcani degli anni '90"; difficulty = #media },
      { id = "st-63"; title = "Gli attentati dell'11 settembre 2001"; difficulty = #facile },
      { id = "st-64"; title = "La guerra in Afghanistan e Iraq"; difficulty = #media },
      { id = "st-65"; title = "Le primavere arabe"; difficulty = #media },
      { id = "st-66"; title = "La globalizzazione e i suoi effetti"; difficulty = #media },
      { id = "st-67"; title = "La crisi finanziaria del 2008"; difficulty = #media },
      { id = "st-68"; title = "L'emergere della Cina come potenza mondiale"; difficulty = #media },
      { id = "st-69"; title = "I conflitti contemporanei e le crisi globali"; difficulty = #media },
      { id = "st-70"; title = "Il mondo oggi: sfide e prospettive future"; difficulty = #facile },
    ];

    let ingleseTopics : [Topic] = [
      { id = "en-01"; title = "Present Simple e Present Continuous"; difficulty = #facile },
      { id = "en-02"; title = "Past Simple e Past Continuous"; difficulty = #facile },
      { id = "en-03"; title = "Present Perfect"; difficulty = #media },
      { id = "en-04"; title = "Past Perfect"; difficulty = #media },
      { id = "en-05"; title = "Future: will e going to"; difficulty = #facile },
      { id = "en-06"; title = "I verbi modali"; difficulty = #media },
      { id = "en-07"; title = "Il condizionale"; difficulty = #media },
      { id = "en-08"; title = "Le frasi ipotetiche (if clauses)"; difficulty = #difficile },
      { id = "en-09"; title = "Il passivo"; difficulty = #media },
      { id = "en-10"; title = "Il discorso indiretto"; difficulty = #difficile },
      { id = "en-11"; title = "I sostantivi e gli articoli"; difficulty = #facile },
      { id = "en-12"; title = "Gli aggettivi e gli avverbi"; difficulty = #facile },
      { id = "en-13"; title = "I pronomi"; difficulty = #facile },
      { id = "en-14"; title = "Le preposizioni"; difficulty = #media },
      { id = "en-15"; title = "Le congiunzioni e i connettivi"; difficulty = #media },
      { id = "en-16"; title = "Il lessico: famiglia e relazioni"; difficulty = #facile },
      { id = "en-17"; title = "Il lessico: lavoro e professioni"; difficulty = #facile },
      { id = "en-18"; title = "Il lessico: tecnologia e internet"; difficulty = #facile },
      { id = "en-19"; title = "Il lessico: ambiente e natura"; difficulty = #media },
      { id = "en-20"; title = "Il lessico: salute e corpo umano"; difficulty = #facile },
      { id = "en-21"; title = "Reading comprehension: tecniche"; difficulty = #media },
      { id = "en-22"; title = "Writing: la lettera formale"; difficulty = #media },
      { id = "en-23"; title = "Writing: l'email informale"; difficulty = #facile },
      { id = "en-24"; title = "La civilta britannica"; difficulty = #media },
      { id = "en-25"; title = "La civilta americana"; difficulty = #media },
      { id = "en-26"; title = "Shakespeare e il teatro elisabettiano"; difficulty = #difficile },
      { id = "en-27"; title = "La letteratura moderna in inglese"; difficulty = #difficile },
      { id = "en-28"; title = "Inglese tecnico e professionale"; difficulty = #media },
      { id = "en-29"; title = "Listening e speaking: strategie"; difficulty = #facile },
      { id = "en-30"; title = "Preparazione agli esami (IELTS, Cambridge)"; difficulty = #difficile },
      { id = "en-31"; title = "Il Present Perfect Simple"; difficulty = #media },
      { id = "en-32"; title = "Il Present Perfect Continuous"; difficulty = #media },
      { id = "en-33"; title = "Oscar Wilde e il dandy"; difficulty = #media },
      { id = "en-34"; title = "Thomas Hardy e il romanzo rurale"; difficulty = #media },
      { id = "en-35"; title = "R.L. Stevenson e il romanzo d'avventura"; difficulty = #facile },
      { id = "en-36"; title = "Il romanzo gotico inglese"; difficulty = #media },
      { id = "en-37"; title = "Arthur Conan Doyle e Sherlock Holmes"; difficulty = #facile },
      { id = "en-38"; title = "H.G. Wells e la fantascienza vittoriana"; difficulty = #facile },
      { id = "en-39"; title = "Il Modernismo inglese"; difficulty = #difficile },
      { id = "en-40"; title = "James Joyce e il flusso di coscienza"; difficulty = #difficile },
      { id = "en-41"; title = "Virginia Woolf e il romanzo psicologico"; difficulty = #difficile },
      { id = "en-42"; title = "T.S. Eliot e la poesia moderna"; difficulty = #difficile },
      { id = "en-43"; title = "D.H. Lawrence e il romanzo del desiderio"; difficulty = #difficile },
      { id = "en-44"; title = "George Orwell: 1984 e la distopia"; difficulty = #media },
      { id = "en-45"; title = "Aldous Huxley e il Mondo Nuovo"; difficulty = #media },
      { id = "en-46"; title = "W.B. Yeats e la poesia irlandese"; difficulty = #media },
      { id = "en-47"; title = "Samuel Beckett e il teatro dell'assurdo"; difficulty = #difficile },
      { id = "en-48"; title = "Il teatro di Harold Pinter"; difficulty = #difficile },
      { id = "en-49"; title = "La letteratura postcoloniale in inglese"; difficulty = #difficile },
      { id = "en-50"; title = "La letteratura americana del Novecento"; difficulty = #media },
      { id = "en-51"; title = "Ernest Hemingway e lo stile minimalista"; difficulty = #media },
      { id = "en-52"; title = "F. Scott Fitzgerald e il Grande Gatsby"; difficulty = #media },
      { id = "en-53"; title = "William Faulkner e il Sud americano"; difficulty = #difficile },
      { id = "en-54"; title = "Il Beat Generation: Kerouac e Ginsberg"; difficulty = #media },
      { id = "en-55"; title = "La grammatica inglese: i tempi verbali"; difficulty = #media },
      { id = "en-56"; title = "I verbi modali in inglese"; difficulty = #media },
      { id = "en-57"; title = "Il periodo ipotetico in inglese"; difficulty = #difficile },
      { id = "en-58"; title = "Il discorso indiretto in inglese"; difficulty = #media },
      { id = "en-59"; title = "I connettivi e la coesione testuale"; difficulty = #media },
      { id = "en-60"; title = "La scrittura formale in inglese (lettere e email)"; difficulty = #media },
      { id = "en-61"; title = "Il curriculum vitae e la lettera di presentazione"; difficulty = #facile },
      { id = "en-62"; title = "La comprensione del testo in inglese"; difficulty = #facile },
      { id = "en-63"; title = "Il lessico inglese: false friends e falsi amici"; difficulty = #facile },
      { id = "en-64"; title = "I phrasal verbs piu comuni"; difficulty = #media },
      { id = "en-65"; title = "Le espressioni idiomatiche inglesi"; difficulty = #media },
      { id = "en-66"; title = "L'inglese per il lavoro e il business"; difficulty = #facile },
      { id = "en-67"; title = "L'inglese scientifico e tecnico"; difficulty = #media },
      { id = "en-68"; title = "I generi testuali in inglese: news, essay, report"; difficulty = #media },
      { id = "en-69"; title = "L'inglese americano vs l'inglese britannico"; difficulty = #facile },
      { id = "en-70"; title = "La pronuncia e la fonetica inglese"; difficulty = #facile },
    ];

    let religioneTopics : [Topic] = [
      { id = "rel-01"; title = "Le grandi religioni del mondo"; difficulty = #facile },
      { id = "rel-02"; title = "L'Ebraismo"; difficulty = #media },
      { id = "rel-03"; title = "Il Cristianesimo: origini e storia"; difficulty = #media },
      { id = "rel-04"; title = "L'Islam"; difficulty = #media },
      { id = "rel-05"; title = "L'Induismo"; difficulty = #media },
      { id = "rel-06"; title = "Il Buddhismo"; difficulty = #media },
      { id = "rel-07"; title = "La Bibbia: struttura e contenuto"; difficulty = #facile },
      { id = "rel-08"; title = "Gesu di Nazaret: vita e messaggio"; difficulty = #facile },
      { id = "rel-09"; title = "La Chiesa cattolica: storia e struttura"; difficulty = #media },
      { id = "rel-10"; title = "I Sacramenti"; difficulty = #facile },
      { id = "rel-11"; title = "La morale cristiana"; difficulty = #media },
      { id = "rel-12"; title = "I Dieci Comandamenti"; difficulty = #facile },
      { id = "rel-13"; title = "Il Concilio Vaticano II"; difficulty = #difficile },
      { id = "rel-14"; title = "L'ecumenismo e il dialogo interreligioso"; difficulty = #difficile },
      { id = "rel-15"; title = "Arte e religione"; difficulty = #media },
      { id = "rel-16"; title = "Le feste religiose cristiane"; difficulty = #facile },
      { id = "rel-17"; title = "I luoghi sacri nel mondo"; difficulty = #facile },
      { id = "rel-18"; title = "Il monachesimo e la vita consacrata"; difficulty = #media },
      { id = "rel-19"; title = "I Santi e la santita"; difficulty = #facile },
      { id = "rel-20"; title = "La preghiera nelle religioni"; difficulty = #facile },
      { id = "rel-21"; title = "Bioetica e religione"; difficulty = #difficile },
      { id = "rel-22"; title = "Religione e scienza: il dialogo"; difficulty = #difficile },
      { id = "rel-23"; title = "La dottrina sociale della Chiesa"; difficulty = #difficile },
      { id = "rel-24"; title = "Il male e la teodicea"; difficulty = #difficile },
      { id = "rel-25"; title = "L'escatologia: vita dopo la morte"; difficulty = #media },
      { id = "rel-26"; title = "Il Protestantesimo e la Riforma"; difficulty = #media },
      { id = "rel-27"; title = "L'Ortodossia cristiana"; difficulty = #media },
      { id = "rel-28"; title = "Religioni primitive e animismo"; difficulty = #media },
      { id = "rel-29"; title = "La mistica e l'esperienza religiosa"; difficulty = #difficile },
      { id = "rel-30"; title = "Laicita e religione nella societa moderna"; difficulty = #difficile },
      { id = "rel-31"; title = "La Bibbia: struttura e composizione"; difficulty = #facile },
      { id = "rel-32"; title = "Il Vecchio Testamento: i libri storici"; difficulty = #media },
      { id = "rel-33"; title = "La liturgia cattolica e l'anno liturgico"; difficulty = #facile },
      { id = "rel-34"; title = "Il Papa e la struttura della Chiesa"; difficulty = #facile },
      { id = "rel-35"; title = "I Padri della Chiesa"; difficulty = #media },
      { id = "rel-36"; title = "Il monachesimo cristiano: origini e sviluppo"; difficulty = #media },
      { id = "rel-37"; title = "San Francesco d'Assisi"; difficulty = #facile },
      { id = "rel-38"; title = "Santa Teresa d'Avila e la mistica cristiana"; difficulty = #media },
      { id = "rel-39"; title = "La Riforma protestante e Lutero"; difficulty = #difficile },
      { id = "rel-40"; title = "Calvino e il calvinismo"; difficulty = #media },
      { id = "rel-41"; title = "Il Concilio di Trento e la Controriforma"; difficulty = #difficile },
      { id = "rel-42"; title = "La nascita della Chiesa anglicana"; difficulty = #media },
      { id = "rel-43"; title = "Le chiese ortodosse orientali"; difficulty = #media },
      { id = "rel-44"; title = "Il Giudaismo: storia, credenze e pratiche"; difficulty = #media },
      { id = "rel-45"; title = "La Torah e i testi sacri ebraici"; difficulty = #media },
      { id = "rel-46"; title = "Le festivita ebraiche"; difficulty = #facile },
      { id = "rel-47"; title = "L'Islam: storia e diffusione"; difficulty = #media },
      { id = "rel-48"; title = "Il Corano e i pilastri dell'Islam"; difficulty = #media },
      { id = "rel-49"; title = "Le correnti dell'Islam: sunniti e sciiti"; difficulty = #media },
      { id = "rel-50"; title = "Le festivita islamiche: Ramadan e Eid"; difficulty = #facile },
      { id = "rel-51"; title = "L'Induismo: credenze e pratiche"; difficulty = #media },
      { id = "rel-52"; title = "Il Buddhismo: vita di Buddha e insegnamenti"; difficulty = #media },
      { id = "rel-53"; title = "Il Buddhismo tibetano"; difficulty = #media },
      { id = "rel-54"; title = "Il Taoismo e il Confucianesimo"; difficulty = #media },
      { id = "rel-55"; title = "Lo Shintoismo giapponese"; difficulty = #facile },
      { id = "rel-56"; title = "Le religioni africane tradizionali"; difficulty = #media },
      { id = "rel-57"; title = "Le religioni dei nativi americani"; difficulty = #media },
      { id = "rel-58"; title = "La New Age e i nuovi movimenti religiosi"; difficulty = #media },
      { id = "rel-59"; title = "Il dialogo interreligioso"; difficulty = #media },
      { id = "rel-60"; title = "Religione e scienza: un rapporto complesso"; difficulty = #difficile },
      { id = "rel-61"; title = "La bioetica e la religione"; difficulty = #difficile },
      { id = "rel-62"; title = "Religione e diritti umani"; difficulty = #media },
      { id = "rel-63"; title = "Il fondamentalismo religioso"; difficulty = #difficile },
      { id = "rel-64"; title = "L'ateismo e l'agnosticismo"; difficulty = #media },
      { id = "rel-65"; title = "La laicita dello Stato e la liberta religiosa"; difficulty = #media },
      { id = "rel-66"; title = "Arte e religione: i luoghi sacri nel mondo"; difficulty = #facile },
      { id = "rel-67"; title = "La musica sacra: dal Gregoriano al Gospel"; difficulty = #facile },
      { id = "rel-68"; title = "I pellegrinaggi religiosi nel mondo"; difficulty = #facile },
      { id = "rel-69"; title = "Le grandi domande della vita: senso e trascendenza"; difficulty = #media },
      { id = "rel-70"; title = "Il futuro delle religioni nel mondo contemporaneo"; difficulty = #media },
    ];

    let educazioneFisicaTopics : [Topic] = [
      { id = "ef-01"; title = "Le capacita motorie: forza, velocita, resistenza"; difficulty = #facile },
      { id = "ef-02"; title = "La flessibilita e la mobilita articolare"; difficulty = #facile },
      { id = "ef-03"; title = "La coordinazione motoria"; difficulty = #facile },
      { id = "ef-04"; title = "Il riscaldamento e il defaticamento"; difficulty = #facile },
      { id = "ef-05"; title = "L'atletica leggera: corsa"; difficulty = #facile },
      { id = "ef-06"; title = "L'atletica leggera: salti e lanci"; difficulty = #media },
      { id = "ef-07"; title = "La pallavolo: regole e fondamentali"; difficulty = #facile },
      { id = "ef-08"; title = "Il basket: regole e fondamentali"; difficulty = #facile },
      { id = "ef-09"; title = "Il calcio: regole e fondamentali"; difficulty = #facile },
      { id = "ef-10"; title = "Il nuoto: stili e tecnica"; difficulty = #media },
      { id = "ef-11"; title = "La ginnastica artistica"; difficulty = #media },
      { id = "ef-12"; title = "Il tennis e i giochi di racchetta"; difficulty = #media },
      { id = "ef-13"; title = "Gli sport di squadra: tattiche"; difficulty = #media },
      { id = "ef-14"; title = "Lo sport individuale vs di squadra"; difficulty = #facile },
      { id = "ef-15"; title = "La preparazione atletica e l'allenamento"; difficulty = #media },
      { id = "ef-16"; title = "L'anatomia del corpo umano per lo sport"; difficulty = #media },
      { id = "ef-17"; title = "Il sistema muscolare"; difficulty = #media },
      { id = "ef-18"; title = "Il sistema scheletrico"; difficulty = #facile },
      { id = "ef-19"; title = "Il sistema cardiovascolare e lo sport"; difficulty = #media },
      { id = "ef-20"; title = "La respirazione e il VO2 max"; difficulty = #difficile },
      { id = "ef-21"; title = "Infortuni sportivi: prevenzione e primo soccorso"; difficulty = #media },
      { id = "ef-22"; title = "L'alimentazione dello sportivo"; difficulty = #media },
      { id = "ef-23"; title = "Il doping: rischi e regole"; difficulty = #media },
      { id = "ef-24"; title = "Lo sport paraolimpico"; difficulty = #facile },
      { id = "ef-25"; title = "I Giochi Olimpici: storia e valori"; difficulty = #facile },
      { id = "ef-26"; title = "Lo sport nella societa moderna"; difficulty = #facile },
      { id = "ef-27"; title = "Le arti marziali e i sport da combattimento"; difficulty = #media },
      { id = "ef-28"; title = "Gli sport invernali"; difficulty = #facile },
      { id = "ef-29"; title = "Yoga e discipline orientali"; difficulty = #facile },
      { id = "ef-30"; title = "Fair play ed etica sportiva"; difficulty = #facile },
      { id = "ef-31"; title = "L'anatomia del cuore e la frequenza cardiaca"; difficulty = #media },
      { id = "ef-32"; title = "La respirazione e lo scambio gassoso"; difficulty = #media },
      { id = "ef-33"; title = "La forza muscolare e i metodi di allenamento"; difficulty = #media },
      { id = "ef-34"; title = "La resistenza aerobica e anaerobica"; difficulty = #media },
      { id = "ef-35"; title = "La velocita e la reattivita"; difficulty = #media },
      { id = "ef-36"; title = "La coordinazione motoria"; difficulty = #facile },
      { id = "ef-37"; title = "L'equilibrio e la propriocezione"; difficulty = #media },
      { id = "ef-38"; title = "La pallacanestro: regole e tecnica"; difficulty = #facile },
      { id = "ef-39"; title = "Il calcio: regole e tecnica di base"; difficulty = #facile },
      { id = "ef-40"; title = "La pallavolo: regole e fondamentali"; difficulty = #facile },
      { id = "ef-41"; title = "Il nuoto: stili e tecniche"; difficulty = #media },
      { id = "ef-42"; title = "L'atletica leggera: corsa"; difficulty = #facile },
      { id = "ef-43"; title = "L'atletica leggera: salti e lanci"; difficulty = #media },
      { id = "ef-44"; title = "La ginnastica artistica"; difficulty = #media },
      { id = "ef-45"; title = "La danza e il ritmo nel movimento"; difficulty = #facile },
      { id = "ef-46"; title = "Il tennis e il badminton"; difficulty = #facile },
      { id = "ef-47"; title = "Le arti marziali e la difesa personale"; difficulty = #media },
      { id = "ef-48"; title = "Il rugby: regole di base"; difficulty = #facile },
      { id = "ef-49"; title = "L'hockey su campo e su ghiaccio"; difficulty = #facile },
      { id = "ef-50"; title = "Il ciclismo come sport e attivita fisica"; difficulty = #facile },
      { id = "ef-51"; title = "L'arrampicata sportiva"; difficulty = #media },
      { id = "ef-52"; title = "Lo sci e gli sport invernali"; difficulty = #facile },
      { id = "ef-53"; title = "Il triathlon e le discipline multiple"; difficulty = #media },
      { id = "ef-54"; title = "Il fitness e il bodybuilding"; difficulty = #media },
      { id = "ef-55"; title = "La nutrizione sportiva"; difficulty = #media },
      { id = "ef-56"; title = "Gli integratori alimentari nello sport"; difficulty = #media },
      { id = "ef-57"; title = "Il doping nello sport"; difficulty = #difficile },
      { id = "ef-58"; title = "La medicina sportiva e le lesioni"; difficulty = #media },
      { id = "ef-59"; title = "Il recupero fisico dopo l'infortunio"; difficulty = #media },
      { id = "ef-60"; title = "La psicologia dello sport"; difficulty = #media },
      { id = "ef-61"; title = "Il fair play e i valori dello sport"; difficulty = #facile },
      { id = "ef-62"; title = "Sport e disabilita: il paraolimpismo"; difficulty = #facile },
      { id = "ef-63"; title = "Sport nella scuola: storia e importanza"; difficulty = #facile },
      { id = "ef-64"; title = "L'educazione motoria nella prima infanzia"; difficulty = #facile },
      { id = "ef-65"; title = "I giochi tradizionali italiani"; difficulty = #facile },
      { id = "ef-66"; title = "La storia delle Olimpiadi moderne"; difficulty = #media },
      { id = "ef-67"; title = "Sport e societa: lo sport come fatto culturale"; difficulty = #media },
      { id = "ef-68"; title = "L'attivita fisica e la salute cardiovascolare"; difficulty = #media },
      { id = "ef-69"; title = "Postura e ergonomia nella vita quotidiana"; difficulty = #facile },
      { id = "ef-70"; title = "Il benessere psicofisico: corpo e mente in equilibrio"; difficulty = #facile },
    ];

    let meccanicaTopics : [Topic] = [
      { id = "mec-01"; title = "Le forze e il moto"; difficulty = #facile },
      { id = "mec-02"; title = "Il moto rettilineo uniforme e uniformemente accelerato"; difficulty = #media },
      { id = "mec-03"; title = "Le leggi di Newton"; difficulty = #media },
      { id = "mec-04"; title = "Il lavoro e l'energia"; difficulty = #media },
      { id = "mec-05"; title = "La potenza e il rendimento"; difficulty = #media },
      { id = "mec-06"; title = "L'attrito e le sue applicazioni"; difficulty = #facile },
      { id = "mec-07"; title = "Le leve e i meccanismi semplici"; difficulty = #facile },
      { id = "mec-08"; title = "Gli ingranaggi e le trasmissioni"; difficulty = #media },
      { id = "mec-09"; title = "Le cinghie e le catene di trasmissione"; difficulty = #media },
      { id = "mec-10"; title = "Gli alberi e i cuscinetti"; difficulty = #media },
      { id = "mec-11"; title = "I materiali: proprieta meccaniche"; difficulty = #media },
      { id = "mec-12"; title = "I metalli e le loro leghe"; difficulty = #media },
      { id = "mec-13"; title = "I trattamenti termici dei metalli"; difficulty = #difficile },
      { id = "mec-14"; title = "Le lavorazioni meccaniche: tornitura e fresatura"; difficulty = #media },
      { id = "mec-15"; title = "La saldatura"; difficulty = #media },
      { id = "mec-16"; title = "Il disegno tecnico e le tolleranze"; difficulty = #media },
      { id = "mec-17"; title = "Il motore a combustione interna"; difficulty = #media },
      { id = "mec-18"; title = "Il ciclo termodinamico Otto e Diesel"; difficulty = #difficile },
      { id = "mec-19"; title = "Il sistema di distribuzione del motore"; difficulty = #media },
      { id = "mec-20"; title = "Il sistema di lubrificazione"; difficulty = #facile },
      { id = "mec-21"; title = "Il sistema di raffreddamento"; difficulty = #facile },
      { id = "mec-22"; title = "Il sistema di alimentazione"; difficulty = #media },
      { id = "mec-23"; title = "Il cambio e la frizione"; difficulty = #media },
      { id = "mec-24"; title = "Il differenziale e gli assali"; difficulty = #difficile },
      { id = "mec-25"; title = "Il sistema frenante"; difficulty = #media },
      { id = "mec-26"; title = "Lo sterzo e le sospensioni"; difficulty = #media },
      { id = "mec-27"; title = "La fluidodinamica: idraulica e pneumatica"; difficulty = #difficile },
      { id = "mec-28"; title = "La resistenza dei materiali"; difficulty = #difficile },
      { id = "mec-29"; title = "La manutenzione preventiva e correttiva"; difficulty = #media },
      { id = "mec-30"; title = "La sicurezza in officina meccanica"; difficulty = #facile },
      { id = "mec-31"; title = "Le trasmissioni meccaniche: ingranaggi e catene"; difficulty = #media },
      { id = "mec-32"; title = "Le trasmissioni a cinghia"; difficulty = #media },
      { id = "mec-33"; title = "Il freno: tipologie e funzionamento"; difficulty = #media },
      { id = "mec-34"; title = "Il sistema di sterzatura"; difficulty = #media },
      { id = "mec-35"; title = "Le sospensioni del veicolo"; difficulty = #media },
      { id = "mec-36"; title = "Il telaio e la carrozzeria"; difficulty = #media },
      { id = "mec-37"; title = "Il motore a 2 tempi"; difficulty = #media },
      { id = "mec-38"; title = "I motori Diesel: principio di funzionamento"; difficulty = #difficile },
      { id = "mec-39"; title = "Il sistema di iniezione diretta Diesel"; difficulty = #difficile },
      { id = "mec-40"; title = "Il turbocompressore e il compressore volumetrico"; difficulty = #difficile },
      { id = "mec-41"; title = "Il sistema di raffreddamento a liquido"; difficulty = #media },
      { id = "mec-42"; title = "Il sistema di lubrificazione del motore"; difficulty = #media },
      { id = "mec-43"; title = "Il filtro dell'aria e il sistema di aspirazione"; difficulty = #facile },
      { id = "mec-44"; title = "Lo scarico e il sistema antiinquinamento"; difficulty = #media },
      { id = "mec-45"; title = "Il catalizzatore e il filtro antiparticolato"; difficulty = #media },
      { id = "mec-46"; title = "Le emissioni e le normative Euro"; difficulty = #media },
      { id = "mec-47"; title = "Il cambio automatico e CVT"; difficulty = #difficile },
      { id = "mec-48"; title = "Il cambio doppia frizione (DCT)"; difficulty = #difficile },
      { id = "mec-49"; title = "La frizione idraulica e il convertitore di coppia"; difficulty = #difficile },
      { id = "mec-50"; title = "Il differenziale e la trazione integrale"; difficulty = #difficile },
      { id = "mec-51"; title = "Gli pneumatici: tipologie e usura"; difficulty = #facile },
      { id = "mec-52"; title = "La geometria delle ruote: convergenza e campanatura"; difficulty = #media },
      { id = "mec-53"; title = "L'equilibratura e il bilanciamento delle ruote"; difficulty = #media },
      { id = "mec-54"; title = "I sistemi di sicurezza attiva: ABS, ESP, TCS"; difficulty = #media },
      { id = "mec-55"; title = "I sistemi di sicurezza passiva: airbag e cinture"; difficulty = #facile },
      { id = "mec-56"; title = "I sistemi ADAS: guida assistita"; difficulty = #difficile },
      { id = "mec-57"; title = "Il motore elettrico nei veicoli ibridi"; difficulty = #difficile },
      { id = "mec-58"; title = "I veicoli completamente elettrici (BEV)"; difficulty = #difficile },
      { id = "mec-59"; title = "La batteria agli ioni di litio nei veicoli"; difficulty = #difficile },
      { id = "mec-60"; title = "La manutenzione preventiva del veicolo"; difficulty = #facile },
      { id = "mec-61"; title = "La diagnosi dei rumori anomali nel motore"; difficulty = #media },
      { id = "mec-62"; title = "La lettura del manuale di officina"; difficulty = #facile },
      { id = "mec-63"; title = "L'officina meccanica: attrezzature e sicurezza"; difficulty = #facile },
      { id = "mec-64"; title = "Il ciclo di Carnot e il rendimento termodinamico"; difficulty = #difficile },
      { id = "mec-65"; title = "I materiali metallici: acciaio e leghe"; difficulty = #media },
      { id = "mec-66"; title = "I materiali non metallici nella meccanica"; difficulty = #media },
      { id = "mec-67"; title = "La saldatura MIG/MAG e TIG"; difficulty = #media },
      { id = "mec-68"; title = "Il tornio e la fresatrice"; difficulty = #media },
      { id = "mec-69"; title = "Il controllo di qualita in produzione"; difficulty = #media },
      { id = "mec-70"; title = "La manutenzione predittiva e l'Industria 4.0"; difficulty = #difficile },
    ];

    let elettricaElettronicaTopics : [Topic] = [
      { id = "el-01"; title = "La corrente elettrica e la tensione"; difficulty = #facile },
      { id = "el-02"; title = "La resistenza e la legge di Ohm"; difficulty = #facile },
      { id = "el-03"; title = "I circuiti in serie e in parallelo"; difficulty = #facile },
      { id = "el-04"; title = "La potenza elettrica e l'energia"; difficulty = #media },
      { id = "el-05"; title = "Il campo elettrico e il condensatore"; difficulty = #media },
      { id = "el-06"; title = "Il campo magnetico e l'induzione"; difficulty = #media },
      { id = "el-07"; title = "La corrente alternata e il trasformatore"; difficulty = #media },
      { id = "el-08"; title = "I diodi e le loro applicazioni"; difficulty = #media },
      { id = "el-09"; title = "I transistor BJT"; difficulty = #difficile },
      { id = "el-10"; title = "I transistor MOSFET"; difficulty = #difficile },
      { id = "el-11"; title = "Gli amplificatori operazionali"; difficulty = #difficile },
      { id = "el-12"; title = "La logica digitale: porte logiche"; difficulty = #media },
      { id = "el-13"; title = "I sistemi numerici: binario ed esadecimale"; difficulty = #media },
      { id = "el-14"; title = "I flip-flop e i registri"; difficulty = #difficile },
      { id = "el-15"; title = "I microcontrollori e i microprocessori"; difficulty = #difficile },
      { id = "el-16"; title = "I sensori e gli attuatori"; difficulty = #media },
      { id = "el-17"; title = "I segnali analogici e digitali"; difficulty = #media },
      { id = "el-18"; title = "Il convertitore A/D e D/A"; difficulty = #difficile },
      { id = "el-19"; title = "Le reti di comunicazione industriale"; difficulty = #difficile },
      { id = "el-20"; title = "Il PLC: programmazione ladder"; difficulty = #difficile },
      { id = "el-21"; title = "I motori elettrici DC"; difficulty = #media },
      { id = "el-22"; title = "I motori asincroni trifase"; difficulty = #difficile },
      { id = "el-23"; title = "Gli inverter e il controllo della velocita"; difficulty = #difficile },
      { id = "el-24"; title = "L'impianto elettrico dell'autoveicolo"; difficulty = #media },
      { id = "el-25"; title = "La batteria e l'alternatore"; difficulty = #facile },
      { id = "el-26"; title = "I veicoli elettrici e ibridi"; difficulty = #media },
      { id = "el-27"; title = "La sicurezza elettrica e le norme CEI"; difficulty = #media },
      { id = "el-28"; title = "Le fonti rinnovabili: fotovoltaico ed eolico"; difficulty = #media },
      { id = "el-29"; title = "Gli impianti fotovoltaici"; difficulty = #media },
      { id = "el-30"; title = "La diagnostica elettronica dei veicoli"; difficulty = #media },
      { id = "el-31"; title = "Il circuito RC e il circuito RL"; difficulty = #difficile },
      { id = "el-32"; title = "I filtri passivi: passa-basso e passa-alto"; difficulty = #difficile },
      { id = "el-33"; title = "Il filtro passa-banda e il filtro notch"; difficulty = #difficile },
      { id = "el-34"; title = "Il transistor bipolare (BJT)"; difficulty = #difficile },
      { id = "el-35"; title = "Il transistor ad effetto di campo (FET e MOSFET)"; difficulty = #difficile },
      { id = "el-36"; title = "L'amplificatore operazionale (op-amp)"; difficulty = #difficile },
      { id = "el-37"; title = "Le configurazioni dell'amplificatore operazionale"; difficulty = #difficile },
      { id = "el-38"; title = "Il comparatore e lo Schmidt trigger"; difficulty = #difficile },
      { id = "el-39"; title = "Il timer 555 e le sue applicazioni"; difficulty = #media },
      { id = "el-40"; title = "Il raddrizzatore e il filtro di alimentazione"; difficulty = #media },
      { id = "el-41"; title = "Il regolatore di tensione lineare"; difficulty = #media },
      { id = "el-42"; title = "L'alimentatore switching"; difficulty = #difficile },
      { id = "el-43"; title = "I sistemi digitali: algebra booleana avanzata"; difficulty = #difficile },
      { id = "el-44"; title = "Le porte logiche universali: NAND e NOR"; difficulty = #media },
      { id = "el-45"; title = "I flip-flop: SR, D, JK e T"; difficulty = #difficile },
      { id = "el-46"; title = "I registri a scorrimento"; difficulty = #difficile },
      { id = "el-47"; title = "I contatori digitali"; difficulty = #difficile },
      { id = "el-48"; title = "Il convertitore digitale-analogico (DAC)"; difficulty = #difficile },
      { id = "el-49"; title = "Il convertitore analogico-digitale (ADC)"; difficulty = #difficile },
      { id = "el-50"; title = "Il microcontrollore: architettura e funzionamento"; difficulty = #difficile },
      { id = "el-51"; title = "Arduino e la programmazione dei microcontrollori"; difficulty = #media },
      { id = "el-52"; title = "Il protocollo I2C e SPI"; difficulty = #difficile },
      { id = "el-53"; title = "Il protocollo UART e RS232"; difficulty = #difficile },
      { id = "el-54"; title = "Il protocollo CAN in ambito elettronico"; difficulty = #difficile },
      { id = "el-55"; title = "La rete Ethernet e le reti industriali"; difficulty = #media },
      { id = "el-56"; title = "Il wireless industriale: WiFi e Bluetooth"; difficulty = #media },
      { id = "el-57"; title = "I sensori di temperatura industriali"; difficulty = #media },
      { id = "el-58"; title = "I sensori di prossimita e di distanza"; difficulty = #media },
      { id = "el-59"; title = "I sensori di pressione industriali"; difficulty = #media },
      { id = "el-60"; title = "Gli attuatori elettrici e pneumatici"; difficulty = #media },
      { id = "el-61"; title = "Il motore in corrente continua e il suo controllo"; difficulty = #difficile },
      { id = "el-62"; title = "Il motore passo-passo e il servo-motore"; difficulty = #difficile },
      { id = "el-63"; title = "Il motore asincrono trifase"; difficulty = #difficile },
      { id = "el-64"; title = "L'inverter e il variatore di frequenza"; difficulty = #difficile },
      { id = "el-65"; title = "I sistemi PLC: programmazione ladder e FBD"; difficulty = #difficile },
      { id = "el-66"; title = "I sistemi SCADA e HMI"; difficulty = #difficile },
      { id = "el-67"; title = "La robotica industriale: sensori e attuatori"; difficulty = #difficile },
      { id = "el-68"; title = "La sicurezza nei sistemi elettrici industriali"; difficulty = #media },
      { id = "el-69"; title = "La messa a terra e la protezione dalle sovratensioni"; difficulty = #media },
      { id = "el-70"; title = "Il futuro dell'elettronica: IoT e sistemi embedded"; difficulty = #media },
    ];

    let diagnosticaTopics : [Topic] = [
      { id = "dm-01"; title = "Introduzione alla diagnostica veicolare"; difficulty = #facile },
      { id = "dm-02"; title = "Il protocollo OBD-II"; difficulty = #media },
      { id = "dm-03"; title = "I codici DTC: lettura e interpretazione"; difficulty = #media },
      { id = "dm-04"; title = "Lo scanner diagnostico"; difficulty = #media },
      { id = "dm-05"; title = "Il multimetro digitale in officina"; difficulty = #facile },
      { id = "dm-06"; title = "L'oscilloscopio in diagnostica"; difficulty = #difficile },
      { id = "dm-07"; title = "La centralina ECU: funzioni e diagnosi"; difficulty = #difficile },
      { id = "dm-08"; title = "Il sistema di iniezione benzina"; difficulty = #media },
      { id = "dm-09"; title = "Il sistema di iniezione diesel (Common Rail)"; difficulty = #difficile },
      { id = "dm-10"; title = "Il sistema di accensione"; difficulty = #media },
      { id = "dm-11"; title = "Il sistema EGR e la riduzione emissioni"; difficulty = #difficile },
      { id = "dm-12"; title = "Il catalizzatore e la sonda lambda"; difficulty = #media },
      { id = "dm-13"; title = "Il filtro antiparticolato (DPF/FAP)"; difficulty = #difficile },
      { id = "dm-14"; title = "Il sistema ABS"; difficulty = #media },
      { id = "dm-15"; title = "Il sistema ESP/ESC"; difficulty = #difficile },
      { id = "dm-16"; title = "Il sistema di climatizzazione"; difficulty = #media },
      { id = "dm-17"; title = "I sistemi ADAS: assistenza alla guida"; difficulty = #difficile },
      { id = "dm-18"; title = "La diagnosi del cambio automatico"; difficulty = #difficile },
      { id = "dm-19"; title = "La diagnosi del sistema di sterzo"; difficulty = #media },
      { id = "dm-20"; title = "La diagnosi delle sospensioni"; difficulty = #media },
      { id = "dm-21"; title = "La diagnosi del sistema frenante"; difficulty = #media },
      { id = "dm-22"; title = "La verifica geometria ruote (assetto)"; difficulty = #media },
      { id = "dm-23"; title = "La diagnosi elettrica: cavi e connettori"; difficulty = #media },
      { id = "dm-24"; title = "La diagnosi dei sistemi ibridi ed elettrici"; difficulty = #difficile },
      { id = "dm-25"; title = "La manutenzione programmata"; difficulty = #facile },
      { id = "dm-26"; title = "Il service: tagliandi e revisioni"; difficulty = #facile },
      { id = "dm-27"; title = "Manutenzione e Diagnosi dei Pneumatici"; difficulty = #facile },
      { id = "dm-28"; title = "Diagnosi dei Sistemi di Avviamento"; difficulty = #media },
      { id = "dm-29"; title = "Sicurezza in Officina e Normativa D.Lgs 81/08"; difficulty = #facile },
      { id = "dm-30"; title = "Diagnosi dei Guasti Intermittenti"; difficulty = #difficile },
      { id = "dm-31"; title = "La diagnosi del sistema di raffreddamento"; difficulty = #media },
      { id = "dm-32"; title = "La diagnosi del sistema di lubrificazione"; difficulty = #media },
      { id = "dm-33"; title = "La diagnosi del sistema di alimentazione benzina"; difficulty = #media },
      { id = "dm-34"; title = "La diagnosi del sistema di alimentazione Diesel"; difficulty = #difficile },
      { id = "dm-35"; title = "La diagnosi del sistema di accensione"; difficulty = #media },
      { id = "dm-36"; title = "La diagnosi del sistema di scarico"; difficulty = #media },
      { id = "dm-37"; title = "La diagnosi del sistema frenante"; difficulty = #media },
      { id = "dm-38"; title = "La diagnosi del sistema di sterzatura"; difficulty = #media },
      { id = "dm-39"; title = "La diagnosi delle sospensioni"; difficulty = #media },
      { id = "dm-40"; title = "La diagnosi del cambio automatico"; difficulty = #difficile },
      { id = "dm-41"; title = "I sensori di temperatura: NTC e PTC"; difficulty = #media },
      { id = "dm-42"; title = "I sensori di pressione: MAP e MAF"; difficulty = #media },
      { id = "dm-43"; title = "I sensori di ossigeno (lambda)"; difficulty = #media },
      { id = "dm-44"; title = "I sensori di posizione: albero a camme e manovella"; difficulty = #difficile },
      { id = "dm-45"; title = "Il sensore di detonazione (knock sensor)"; difficulty = #media },
      { id = "dm-46"; title = "I sensori di velocita: ABS e ruota"; difficulty = #media },
      { id = "dm-47"; title = "Il sensore di pioggia e di luminosita"; difficulty = #facile },
      { id = "dm-48"; title = "La comunicazione CAN Bus"; difficulty = #difficile },
      { id = "dm-49"; title = "La comunicazione LIN Bus"; difficulty = #difficile },
      { id = "dm-50"; title = "Il protocollo OBD-II e i codici DTC avanzati"; difficulty = #difficile },
      { id = "dm-51"; title = "Le modalita di freeze frame e i dati in tempo reale"; difficulty = #difficile },
      { id = "dm-52"; title = "La diagnosi remota e la telematica"; difficulty = #difficile },
      { id = "dm-53"; title = "L'oscilloscopio nella diagnosi automotive"; difficulty = #difficile },
      { id = "dm-54"; title = "Il multimetro digitale avanzato"; difficulty = #media },
      { id = "dm-55"; title = "La diagnosi con il fumogeno"; difficulty = #media },
      { id = "dm-56"; title = "Il test della pressione di compressione"; difficulty = #media },
      { id = "dm-57"; title = "Il test della pressione del carburante"; difficulty = #media },
      { id = "dm-58"; title = "Il controllo della geometria delle ruote"; difficulty = #media },
      { id = "dm-59"; title = "Il bilanciamento dinamico avanzato"; difficulty = #media },
      { id = "dm-60"; title = "La diagnosi del sistema di climatizzazione"; difficulty = #media },
      { id = "dm-61"; title = "La manutenzione del sistema di climatizzazione"; difficulty = #facile },
      { id = "dm-62"; title = "Il recupero e la ricarica del gas refrigerante"; difficulty = #difficile },
      { id = "dm-63"; title = "La diagnosi dei veicoli ibridi"; difficulty = #difficile },
      { id = "dm-64"; title = "La diagnosi dei veicoli elettrici"; difficulty = #difficile },
      { id = "dm-65"; title = "La sicurezza nella diagnosi dei veicoli elettrici"; difficulty = #difficile },
      { id = "dm-66"; title = "L'aggiornamento del firmware della centralina"; difficulty = #difficile },
      { id = "dm-67"; title = "La codifica e la parametrizzazione ECU"; difficulty = #difficile },
      { id = "dm-68"; title = "La gestione dei ricambi e la supply chain"; difficulty = #facile },
      { id = "dm-69"; title = "La documentazione tecnica e i bollettini tecnici"; difficulty = #facile },
      { id = "dm-70"; title = "Il futuro della diagnostica: IA e connettivita"; difficulty = #difficile },
    ];

    let fisicaTopics : [Topic] = [
      { id = "fis-01"; title = "Le grandezze fisiche e le unita di misura"; difficulty = #facile },
      { id = "fis-02"; title = "La notazione scientifica e l'ordine di grandezza"; difficulty = #facile },
      { id = "fis-03"; title = "Gli errori di misura e la significativita"; difficulty = #media },
      { id = "fis-04"; title = "I vettori e le operazioni vettoriali"; difficulty = #media },
      { id = "fis-05"; title = "Il moto rettilineo uniforme"; difficulty = #facile },
      { id = "fis-06"; title = "Il moto uniformemente accelerato"; difficulty = #facile },
      { id = "fis-07"; title = "Il moto dei proiettili"; difficulty = #media },
      { id = "fis-08"; title = "Il moto circolare uniforme"; difficulty = #media },
      { id = "fis-09"; title = "Il moto armonico"; difficulty = #media },
      { id = "fis-10"; title = "I principi della dinamica di Newton"; difficulty = #facile },
      { id = "fis-11"; title = "Le forze di attrito"; difficulty = #facile },
      { id = "fis-12"; title = "La forza centripeta"; difficulty = #media },
      { id = "fis-13"; title = "La gravitazione universale di Newton"; difficulty = #media },
      { id = "fis-14"; title = "Il lavoro e l'energia cinetica"; difficulty = #media },
      { id = "fis-15"; title = "L'energia potenziale gravitazionale ed elastica"; difficulty = #media },
      { id = "fis-16"; title = "La conservazione dell'energia meccanica"; difficulty = #media },
      { id = "fis-17"; title = "La potenza meccanica"; difficulty = #facile },
      { id = "fis-18"; title = "La quantita di moto e gli urti"; difficulty = #media },
      { id = "fis-19"; title = "Il momento angolare"; difficulty = #difficile },
      { id = "fis-20"; title = "La statica: equilibrio dei corpi rigidi"; difficulty = #media },
      { id = "fis-21"; title = "Le macchine semplici: leve, carrucole, piani inclinati"; difficulty = #facile },
      { id = "fis-22"; title = "La fluidostatica: pressione e principio di Archimede"; difficulty = #media },
      { id = "fis-23"; title = "La fluidodinamica: equazione di continuita e Bernoulli"; difficulty = #difficile },
      { id = "fis-24"; title = "La viscosita dei fluidi"; difficulty = #difficile },
      { id = "fis-25"; title = "La temperatura e la scala termometrica"; difficulty = #facile },
      { id = "fis-26"; title = "La dilatazione termica"; difficulty = #facile },
      { id = "fis-27"; title = "Il calore e la calorimetria"; difficulty = #media },
      { id = "fis-28"; title = "I cambiamenti di stato della materia"; difficulty = #media },
      { id = "fis-29"; title = "La propagazione del calore: conduzione, convezione, irraggiamento"; difficulty = #media },
      { id = "fis-30"; title = "I gas ideali e la legge dei gas"; difficulty = #media },
      { id = "fis-31"; title = "Il primo principio della termodinamica"; difficulty = #media },
      { id = "fis-32"; title = "Il secondo principio della termodinamica"; difficulty = #difficile },
      { id = "fis-33"; title = "Il ciclo di Carnot e il rendimento"; difficulty = #difficile },
      { id = "fis-34"; title = "L'entropia"; difficulty = #difficile },
      { id = "fis-35"; title = "Le onde meccaniche: tipologie e caratteristiche"; difficulty = #media },
      { id = "fis-36"; title = "Il suono: produzione e propagazione"; difficulty = #facile },
      { id = "fis-37"; title = "L'effetto Doppler"; difficulty = #media },
      { id = "fis-38"; title = "La risonanza e le onde stazionarie"; difficulty = #media },
      { id = "fis-39"; title = "La riflessione e la rifrazione della luce"; difficulty = #facile },
      { id = "fis-40"; title = "La diffrazione e l'interferenza della luce"; difficulty = #difficile },
      { id = "fis-41"; title = "La polarizzazione della luce"; difficulty = #difficile },
      { id = "fis-42"; title = "Le lenti e la formazione delle immagini"; difficulty = #media },
      { id = "fis-43"; title = "Gli specchi e la catottrica"; difficulty = #media },
      { id = "fis-44"; title = "Il modello atomico di Bohr"; difficulty = #media },
      { id = "fis-45"; title = "La carica elettrica e la legge di Coulomb"; difficulty = #media },
      { id = "fis-46"; title = "Il campo elettrico"; difficulty = #media },
      { id = "fis-47"; title = "Il potenziale elettrico"; difficulty = #difficile },
      { id = "fis-48"; title = "I condensatori e la capacita"; difficulty = #media },
      { id = "fis-49"; title = "La corrente elettrica e la resistenza"; difficulty = #facile },
      { id = "fis-50"; title = "Le leggi di Ohm"; difficulty = #facile },
      { id = "fis-51"; title = "I circuiti in serie e in parallelo"; difficulty = #media },
      { id = "fis-52"; title = "L'effetto Joule e la potenza elettrica"; difficulty = #media },
      { id = "fis-53"; title = "Il campo magnetico"; difficulty = #media },
      { id = "fis-54"; title = "La forza di Lorentz"; difficulty = #difficile },
      { id = "fis-55"; title = "L'induzione elettromagnetica e la legge di Faraday"; difficulty = #difficile },
      { id = "fis-56"; title = "Il trasformatore"; difficulty = #media },
      { id = "fis-57"; title = "Le equazioni di Maxwell"; difficulty = #difficile },
      { id = "fis-58"; title = "Le onde elettromagnetiche e lo spettro"; difficulty = #media },
      { id = "fis-59"; title = "La fisica atomica: il modello quantistico"; difficulty = #difficile },
      { id = "fis-60"; title = "La dualita onda-particella"; difficulty = #difficile },
      { id = "fis-61"; title = "Il principio di indeterminazione di Heisenberg"; difficulty = #difficile },
      { id = "fis-62"; title = "La radioattivita e le particelle nucleari"; difficulty = #media },
      { id = "fis-63"; title = "La fissione e la fusione nucleare"; difficulty = #difficile },
      { id = "fis-64"; title = "La relativita ristretta di Einstein"; difficulty = #difficile },
      { id = "fis-65"; title = "La relativita generale e la gravita"; difficulty = #difficile },
      { id = "fis-66"; title = "La materia oscura e l'energia oscura"; difficulty = #difficile },
      { id = "fis-67"; title = "Il modello standard delle particelle"; difficulty = #difficile },
      { id = "fis-68"; title = "La fisica dei superconduttori"; difficulty = #difficile },
      { id = "fis-69"; title = "La fisica dei semiconduttori"; difficulty = #difficile },
      { id = "fis-70"; title = "Le frontiere della fisica moderna"; difficulty = #media },
    ];

    let filosofiaTopics : [Topic] = [
      { id = "fil-01"; title = "Che cos'e la filosofia: definizione e origini"; difficulty = #facile },
      { id = "fil-02"; title = "I presocratici: Talete e gli Ionici"; difficulty = #media },
      { id = "fil-03"; title = "Eraclito e il divenire"; difficulty = #media },
      { id = "fil-04"; title = "Parmenide e l'essere"; difficulty = #media },
      { id = "fil-05"; title = "I pitagorici e il numero come principio"; difficulty = #media },
      { id = "fil-06"; title = "Gli atomisti: Democrito e Leucippo"; difficulty = #media },
      { id = "fil-07"; title = "I Sofisti: Protagora e Gorgia"; difficulty = #media },
      { id = "fil-08"; title = "Socrate e il metodo maieutico"; difficulty = #media },
      { id = "fil-09"; title = "Platone: la teoria delle idee"; difficulty = #media },
      { id = "fil-10"; title = "Platone: la Repubblica e la politica"; difficulty = #media },
      { id = "fil-11"; title = "Aristotele: la logica e l'organon"; difficulty = #difficile },
      { id = "fil-12"; title = "Aristotele: la metafisica"; difficulty = #difficile },
      { id = "fil-13"; title = "Aristotele: l'etica nicomachea"; difficulty = #media },
      { id = "fil-14"; title = "Aristotele: la politica"; difficulty = #media },
      { id = "fil-15"; title = "L'Epicureismo e la ricerca della felicita"; difficulty = #facile },
      { id = "fil-16"; title = "Lo Stoicismo: Marco Aurelio e Seneca"; difficulty = #facile },
      { id = "fil-17"; title = "Lo Scetticismo antico"; difficulty = #media },
      { id = "fil-18"; title = "Il Neoplatonismo: Plotino"; difficulty = #difficile },
      { id = "fil-19"; title = "La filosofia medievale: Agostino d'Ippona"; difficulty = #media },
      { id = "fil-20"; title = "Scolastica e Anselmo d'Aosta"; difficulty = #media },
      { id = "fil-21"; title = "Tommaso d'Aquino e la Summa Teologica"; difficulty = #difficile },
      { id = "fil-22"; title = "Guglielmo di Ockham e il nominalismo"; difficulty = #difficile },
      { id = "fil-23"; title = "Umanesimo e Rinascimento: nuove visioni del mondo"; difficulty = #media },
      { id = "fil-24"; title = "Niccolo Machiavelli: il principe"; difficulty = #media },
      { id = "fil-25"; title = "Giordano Bruno e la filosofia della natura"; difficulty = #difficile },
      { id = "fil-26"; title = "Francesco Bacone e il metodo empirico"; difficulty = #media },
      { id = "fil-27"; title = "Rene Descartes e il cogito ergo sum"; difficulty = #media },
      { id = "fil-28"; title = "Il razionalismo di Spinoza"; difficulty = #difficile },
      { id = "fil-29"; title = "Leibniz e la monadologia"; difficulty = #difficile },
      { id = "fil-30"; title = "John Locke e l'empirismo"; difficulty = #media },
      { id = "fil-31"; title = "George Berkeley e l'idealismo empirista"; difficulty = #difficile },
      { id = "fil-32"; title = "David Hume e lo scetticismo moderno"; difficulty = #difficile },
      { id = "fil-33"; title = "Immanuel Kant: la Critica della Ragion Pura"; difficulty = #difficile },
      { id = "fil-34"; title = "Immanuel Kant: la Critica della Ragion Pratica"; difficulty = #difficile },
      { id = "fil-35"; title = "Kant: la Critica del Giudizio"; difficulty = #difficile },
      { id = "fil-36"; title = "L'idealismo tedesco: Fichte e Schelling"; difficulty = #difficile },
      { id = "fil-37"; title = "Hegel: la dialettica e la Fenomenologia"; difficulty = #difficile },
      { id = "fil-38"; title = "Hegel: la filosofia della storia"; difficulty = #difficile },
      { id = "fil-39"; title = "Schopenhauer: il mondo come volonta"; difficulty = #media },
      { id = "fil-40"; title = "Kierkegaard e l'esistenzialismo"; difficulty = #media },
      { id = "fil-41"; title = "Marx e la filosofia della praxis"; difficulty = #media },
      { id = "fil-42"; title = "Il materialismo storico e il Capitale"; difficulty = #difficile },
      { id = "fil-43"; title = "Il positivismo: Comte e Spencer"; difficulty = #media },
      { id = "fil-44"; title = "Friedrich Nietzsche: la morte di Dio"; difficulty = #media },
      { id = "fil-45"; title = "Nietzsche: il superuomo e la volonta di potenza"; difficulty = #difficile },
      { id = "fil-46"; title = "Il pragmatismo: James e Dewey"; difficulty = #media },
      { id = "fil-47"; title = "Freud e la filosofia della psicanalisi"; difficulty = #media },
      { id = "fil-48"; title = "Bergson e l'intuizione"; difficulty = #media },
      { id = "fil-49"; title = "Edmund Husserl e la fenomenologia"; difficulty = #difficile },
      { id = "fil-50"; title = "Martin Heidegger: essere e tempo"; difficulty = #difficile },
      { id = "fil-51"; title = "Jean-Paul Sartre e l'esistenzialismo ateo"; difficulty = #media },
      { id = "fil-52"; title = "Simone de Beauvoir e il femminismo filosofico"; difficulty = #media },
      { id = "fil-53"; title = "Albert Camus e l'assurdo"; difficulty = #media },
      { id = "fil-54"; title = "La filosofia analitica: Russell e Wittgenstein"; difficulty = #difficile },
      { id = "fil-55"; title = "Il neopositivismo logico del Circolo di Vienna"; difficulty = #difficile },
      { id = "fil-56"; title = "Karl Popper e il falsificazionismo"; difficulty = #media },
      { id = "fil-57"; title = "Thomas Kuhn e le rivoluzioni scientifiche"; difficulty = #media },
      { id = "fil-58"; title = "Hannah Arendt: la banalita del male"; difficulty = #media },
      { id = "fil-59"; title = "Michel Foucault: potere e sapere"; difficulty = #difficile },
      { id = "fil-60"; title = "Jacques Derrida e la decostruzione"; difficulty = #difficile },
      { id = "fil-61"; title = "Jurgen Habermas e l'etica comunicativa"; difficulty = #media },
      { id = "fil-62"; title = "La filosofia della mente e il problema mente-corpo"; difficulty = #difficile },
      { id = "fil-63"; title = "La filosofia del linguaggio"; difficulty = #media },
      { id = "fil-64"; title = "L'etica: teorie morali a confronto"; difficulty = #media },
      { id = "fil-65"; title = "La bioetica e le questioni di fine vita"; difficulty = #difficile },
      { id = "fil-66"; title = "La filosofia politica contemporanea"; difficulty = #media },
      { id = "fil-67"; title = "La filosofia dell'ambiente e l'etica ecologica"; difficulty = #media },
      { id = "fil-68"; title = "La filosofia della tecnologia"; difficulty = #media },
      { id = "fil-69"; title = "La filosofia dell'intelligenza artificiale"; difficulty = #difficile },
      { id = "fil-70"; title = "Le grandi domande filosofiche ancora aperte"; difficulty = #media },
    ];

    let educazioneCivicaTopics : [Topic] = [
      { id = "ec-01"; title = "La Costituzione italiana: origini e struttura"; difficulty = #facile },
      { id = "ec-02"; title = "I principi fondamentali della Costituzione (artt. 1-12)"; difficulty = #facile },
      { id = "ec-03"; title = "I diritti e i doveri dei cittadini"; difficulty = #facile },
      { id = "ec-04"; title = "La liberta personale e i diritti fondamentali"; difficulty = #media },
      { id = "ec-05"; title = "Il diritto al lavoro e i diritti sociali"; difficulty = #media },
      { id = "ec-06"; title = "Il diritto all'istruzione e alla cultura"; difficulty = #facile },
      { id = "ec-07"; title = "La liberta di espressione e di stampa"; difficulty = #media },
      { id = "ec-08"; title = "Il diritto di voto e la partecipazione politica"; difficulty = #facile },
      { id = "ec-09"; title = "La famiglia nella Costituzione"; difficulty = #facile },
      { id = "ec-10"; title = "Il sistema parlamentare italiano"; difficulty = #media },
      { id = "ec-11"; title = "Il Presidente della Repubblica"; difficulty = #media },
      { id = "ec-12"; title = "Il Governo italiano: composizione e funzioni"; difficulty = #media },
      { id = "ec-13"; title = "Il Parlamento: Camera e Senato"; difficulty = #media },
      { id = "ec-14"; title = "Il processo legislativo in Italia"; difficulty = #media },
      { id = "ec-15"; title = "La Corte Costituzionale"; difficulty = #media },
      { id = "ec-16"; title = "La magistratura e il sistema giudiziario"; difficulty = #media },
      { id = "ec-17"; title = "Il sistema delle Regioni italiane"; difficulty = #media },
      { id = "ec-18"; title = "I Comuni e le Province"; difficulty = #facile },
      { id = "ec-19"; title = "Le elezioni e i sistemi elettorali"; difficulty = #media },
      { id = "ec-20"; title = "I partiti politici e la democrazia"; difficulty = #media },
      { id = "ec-21"; title = "I referendum: abrogativi e costituzionali"; difficulty = #media },
      { id = "ec-22"; title = "La Pubblica Amministrazione"; difficulty = #media },
      { id = "ec-23"; title = "La fiscalita e il sistema tributario italiano"; difficulty = #media },
      { id = "ec-24"; title = "Il servizio sanitario nazionale"; difficulty = #facile },
      { id = "ec-25"; title = "Il sistema previdenziale e pensionistico"; difficulty = #media },
      { id = "ec-26"; title = "Il lavoro: contratti e tutele"; difficulty = #media },
      { id = "ec-27"; title = "I sindacati e i diritti dei lavoratori"; difficulty = #media },
      { id = "ec-28"; title = "L'Unione Europea: storia e istituzioni"; difficulty = #media },
      { id = "ec-29"; title = "Il Parlamento Europeo e la Commissione"; difficulty = #media },
      { id = "ec-30"; title = "La moneta unica e la BCE"; difficulty = #media },
      { id = "ec-31"; title = "Il diritto internazionale e l'ONU"; difficulty = #media },
      { id = "ec-32"; title = "La NATO e le alleanze internazionali"; difficulty = #media },
      { id = "ec-33"; title = "I diritti umani: la Dichiarazione Universale"; difficulty = #facile },
      { id = "ec-34"; title = "Il diritto d'asilo e i rifugiati"; difficulty = #media },
      { id = "ec-35"; title = "La Convenzione sui diritti dell'infanzia"; difficulty = #facile },
      { id = "ec-36"; title = "Le organizzazioni internazionali umanitarie"; difficulty = #facile },
      { id = "ec-37"; title = "La protezione civile e la gestione delle emergenze"; difficulty = #facile },
      { id = "ec-38"; title = "L'ambiente nella Costituzione e nel diritto"; difficulty = #media },
      { id = "ec-39"; title = "Lo sviluppo sostenibile e gli obiettivi ONU (SDGs)"; difficulty = #media },
      { id = "ec-40"; title = "Il cambiamento climatico e le politiche ambientali"; difficulty = #media },
      { id = "ec-41"; title = "La gestione dei rifiuti e l'economia circolare"; difficulty = #facile },
      { id = "ec-42"; title = "L'acqua come bene comune"; difficulty = #facile },
      { id = "ec-43"; title = "La biodiversita e la sua protezione"; difficulty = #media },
      { id = "ec-44"; title = "L'energia rinnovabile e la transizione energetica"; difficulty = #media },
      { id = "ec-45"; title = "Il digitale e i diritti nell'era di Internet"; difficulty = #media },
      { id = "ec-46"; title = "La privacy e il GDPR"; difficulty = #media },
      { id = "ec-47"; title = "La cybersicurezza e i crimini informatici"; difficulty = #media },
      { id = "ec-48"; title = "Le fake news e l'educazione ai media"; difficulty = #facile },
      { id = "ec-49"; title = "Il cyberbullismo e la sicurezza online"; difficulty = #facile },
      { id = "ec-50"; title = "L'intelligenza artificiale e l'etica digitale"; difficulty = #difficile },
      { id = "ec-51"; title = "La legalita e la lotta alla corruzione"; difficulty = #media },
      { id = "ec-52"; title = "La criminalita organizzata e l'antimafia"; difficulty = #media },
      { id = "ec-53"; title = "Il volontariato e la solidarieta sociale"; difficulty = #facile },
      { id = "ec-54"; title = "L'integrazione e la multiculturalita"; difficulty = #media },
      { id = "ec-55"; title = "L'uguaglianza di genere e le pari opportunita"; difficulty = #media },
      { id = "ec-56"; title = "Il razzismo e la discriminazione: lotta e prevenzione"; difficulty = #media },
      { id = "ec-57"; title = "I diritti LGBTQ+ nel contesto italiano ed europeo"; difficulty = #media },
      { id = "ec-58"; title = "L'inclusione delle persone con disabilita"; difficulty = #facile },
      { id = "ec-59"; title = "La Giornata della Memoria e l'antifascismo"; difficulty = #facile },
      { id = "ec-60"; title = "La resistenza e la liberazione: valori democratici"; difficulty = #media },
      { id = "ec-61"; title = "Il lavoro minorile e lo sfruttamento"; difficulty = #media },
      { id = "ec-62"; title = "La poverta e le disuguaglianze sociali"; difficulty = #media },
      { id = "ec-63"; title = "L'educazione alla pace"; difficulty = #facile },
      { id = "ec-64"; title = "Il commercio equo e solidale"; difficulty = #facile },
      { id = "ec-65"; title = "La cooperazione internazionale allo sviluppo"; difficulty = #media },
      { id = "ec-66"; title = "L'Agenda 2030 e i suoi obiettivi"; difficulty = #media },
      { id = "ec-67"; title = "La salute come diritto: accesso universale"; difficulty = #media },
      { id = "ec-68"; title = "Il Sistema Sanitario Mondiale e l'OMS"; difficulty = #media },
      { id = "ec-69"; title = "L'educazione come strumento di cambiamento"; difficulty = #facile },
      { id = "ec-70"; title = "Cittadinanza attiva: partecipare e fare la differenza"; difficulty = #facile },
    ];

    let informaticaTopics : [Topic] = [
      { id = "inf-01"; title = "Introduzione all'informatica: storia e definizione"; difficulty = #facile },
      { id = "inf-02"; title = "Il sistema binario e la rappresentazione dei dati"; difficulty = #media },
      { id = "inf-03"; title = "L'hardware del computer: CPU, RAM, disco"; difficulty = #facile },
      { id = "inf-04"; title = "La memoria: RAM, ROM, cache e storage"; difficulty = #media },
      { id = "inf-05"; title = "I dispositivi di input e output"; difficulty = #facile },
      { id = "inf-06"; title = "Il sistema operativo: funzioni e tipi"; difficulty = #media },
      { id = "inf-07"; title = "Windows: interfaccia e funzionalita principali"; difficulty = #facile },
      { id = "inf-08"; title = "Linux: il sistema open source"; difficulty = #media },
      { id = "inf-09"; title = "macOS: caratteristiche principali"; difficulty = #facile },
      { id = "inf-10"; title = "La gestione dei file e delle cartelle"; difficulty = #facile },
      { id = "inf-11"; title = "I formati di file: testo, immagine, audio, video"; difficulty = #facile },
      { id = "inf-12"; title = "La compressione dei file: ZIP, RAR e altri formati"; difficulty = #facile },
      { id = "inf-13"; title = "Le reti informatiche: LAN, WAN e Internet"; difficulty = #media },
      { id = "inf-14"; title = "Il modello OSI e il protocollo TCP/IP"; difficulty = #difficile },
      { id = "inf-15"; title = "Il DNS e gli indirizzi IP"; difficulty = #media },
      { id = "inf-16"; title = "Il World Wide Web e il protocollo HTTP"; difficulty = #media },
      { id = "inf-17"; title = "I browser web: funzionamento e sicurezza"; difficulty = #facile },
      { id = "inf-18"; title = "I motori di ricerca e gli algoritmi di ricerca"; difficulty = #media },
      { id = "inf-19"; title = "La posta elettronica: protocolli e sicurezza"; difficulty = #media },
      { id = "inf-20"; title = "Le reti social e i social media"; difficulty = #facile },
      { id = "inf-21"; title = "La sicurezza informatica: minacce e difese"; difficulty = #media },
      { id = "inf-22"; title = "I virus, i malware e gli antivirus"; difficulty = #media },
      { id = "inf-23"; title = "Il phishing e l'ingegneria sociale"; difficulty = #media },
      { id = "inf-24"; title = "La crittografia: principi base"; difficulty = #difficile },
      { id = "inf-25"; title = "Le password sicure e l'autenticazione a due fattori"; difficulty = #facile },
      { id = "inf-26"; title = "Il cloud computing: IaaS, PaaS, SaaS"; difficulty = #media },
      { id = "inf-27"; title = "I servizi cloud: Google Drive, OneDrive, Dropbox"; difficulty = #facile },
      { id = "inf-28"; title = "Il database: modello relazionale"; difficulty = #media },
      { id = "inf-29"; title = "SQL: interrogazioni di base"; difficulty = #media },
      { id = "inf-30"; title = "Il database non relazionale (NoSQL)"; difficulty = #media },
      { id = "inf-31"; title = "La programmazione: concetti fondamentali"; difficulty = #facile },
      { id = "inf-32"; title = "Gli algoritmi e i diagrammi di flusso"; difficulty = #media },
      { id = "inf-33"; title = "Le strutture dati: array, liste, stack, queue"; difficulty = #media },
      { id = "inf-34"; title = "La programmazione orientata agli oggetti (OOP)"; difficulty = #difficile },
      { id = "inf-35"; title = "Python: sintassi di base"; difficulty = #facile },
      { id = "inf-36"; title = "Python: funzioni e moduli"; difficulty = #media },
      { id = "inf-37"; title = "HTML: la struttura delle pagine web"; difficulty = #facile },
      { id = "inf-38"; title = "CSS: lo stile delle pagine web"; difficulty = #facile },
      { id = "inf-39"; title = "JavaScript: le basi della programmazione web"; difficulty = #media },
      { id = "inf-40"; title = "Lo sviluppo web frontend e backend"; difficulty = #media },
      { id = "inf-41"; title = "I framework web: React, Vue, Angular"; difficulty = #difficile },
      { id = "inf-42"; title = "Le API REST: comunicazione tra applicazioni"; difficulty = #difficile },
      { id = "inf-43"; title = "Il versionamento del codice con Git"; difficulty = #media },
      { id = "inf-44"; title = "GitHub e il lavoro collaborativo"; difficulty = #media },
      { id = "inf-45"; title = "Il testing del software"; difficulty = #media },
      { id = "inf-46"; title = "La metodologia Agile e Scrum"; difficulty = #media },
      { id = "inf-47"; title = "Il DevOps e l'integrazione continua"; difficulty = #difficile },
      { id = "inf-48"; title = "L'intelligenza artificiale: basi e applicazioni"; difficulty = #media },
      { id = "inf-49"; title = "Il machine learning: algoritmi di base"; difficulty = #difficile },
      { id = "inf-50"; title = "Il deep learning e le reti neurali"; difficulty = #difficile },
      { id = "inf-51"; title = "L'elaborazione del linguaggio naturale (NLP)"; difficulty = #difficile },
      { id = "inf-52"; title = "La computer vision e il riconoscimento immagini"; difficulty = #difficile },
      { id = "inf-53"; title = "I chatbot e gli assistenti virtuali"; difficulty = #media },
      { id = "inf-54"; title = "La realta virtuale e aumentata (VR/AR)"; difficulty = #media },
      { id = "inf-55"; title = "Il metaverso e l'evoluzione di Internet"; difficulty = #media },
      { id = "inf-56"; title = "La blockchain e le criptovalute"; difficulty = #difficile },
      { id = "inf-57"; title = "L'Internet of Things (IoT)"; difficulty = #media },
      { id = "inf-58"; title = "I sistemi embedded e i microcontrollori"; difficulty = #difficile },
      { id = "inf-59"; title = "I sistemi operativi in tempo reale (RTOS)"; difficulty = #difficile },
      { id = "inf-60"; title = "La grafica digitale: pixel e vettori"; difficulty = #facile },
      { id = "inf-61"; title = "La fotografia digitale e il fotoritocco"; difficulty = #facile },
      { id = "inf-62"; title = "Il video digitale: formati e compressione"; difficulty = #media },
      { id = "inf-63"; title = "Il suono digitale: MIDI e audio digitale"; difficulty = #media },
      { id = "inf-64"; title = "I videogiochi: sviluppo e tecnologie"; difficulty = #media },
      { id = "inf-65"; title = "L'accessibilita digitale"; difficulty = #facile },
      { id = "inf-66"; title = "L'etica nell'informatica e nella tecnologia"; difficulty = #media },
      { id = "inf-67"; title = "La privacy digitale e la protezione dei dati"; difficulty = #media },
      { id = "inf-68"; title = "Il copyright e le licenze software"; difficulty = #media },
      { id = "inf-69"; title = "Il lavoro nel settore informatico"; difficulty = #facile },
      { id = "inf-70"; title = "Il futuro dell'informatica: tendenze emergenti"; difficulty = #media },
    ];

    let arteTopics : [Topic] = [
      { id = "art-01"; title = "Che cos'e l'arte: definizione e funzione"; difficulty = #facile },
      { id = "art-02"; title = "I principi della composizione artistica"; difficulty = #facile },
      { id = "art-03"; title = "Il colore: teoria e applicazioni"; difficulty = #facile },
      { id = "art-04"; title = "La prospettiva: storia e tecniche"; difficulty = #media },
      { id = "art-05"; title = "La preistoria: arte rupestre"; difficulty = #facile },
      { id = "art-06"; title = "L'arte dell'antico Egitto"; difficulty = #facile },
      { id = "art-07"; title = "L'arte della Grecia antica"; difficulty = #facile },
      { id = "art-08"; title = "L'arte dell'antica Roma"; difficulty = #facile },
      { id = "art-09"; title = "L'arte paleocristiana e bizantina"; difficulty = #media },
      { id = "art-10"; title = "L'arte romanica"; difficulty = #media },
      { id = "art-11"; title = "Il gotico: architettura e pittura"; difficulty = #media },
      { id = "art-12"; title = "Giotto e la rivoluzione pittorica medievale"; difficulty = #media },
      { id = "art-13"; title = "L'Umanesimo e il Rinascimento fiorentino"; difficulty = #media },
      { id = "art-14"; title = "Brunelleschi e l'architettura rinascimentale"; difficulty = #media },
      { id = "art-15"; title = "Donatello e la scultura rinascimentale"; difficulty = #media },
      { id = "art-16"; title = "Botticelli: la Primavera e la Venere"; difficulty = #media },
      { id = "art-17"; title = "Leonardo da Vinci: pittore, scienziato, inventore"; difficulty = #media },
      { id = "art-18"; title = "Michelangelo: la Cappella Sistina e il David"; difficulty = #media },
      { id = "art-19"; title = "Raffaello e le Stanze Vaticane"; difficulty = #media },
      { id = "art-20"; title = "Il Rinascimento veneziano: Tiziano e Giorgione"; difficulty = #media },
      { id = "art-21"; title = "Il Manierismo: caratteristiche e artisti"; difficulty = #difficile },
      { id = "art-22"; title = "Il Barocco: Caravaggio e la pittura di luce"; difficulty = #media },
      { id = "art-23"; title = "Bernini e l'architettura barocca"; difficulty = #media },
      { id = "art-24"; title = "Rembrandt e il Barocco nordico"; difficulty = #media },
      { id = "art-25"; title = "Vermeer e la pittura olandese del Seicento"; difficulty = #media },
      { id = "art-26"; title = "Velazquez e il Barocco spagnolo"; difficulty = #media },
      { id = "art-27"; title = "Il Rococo: Watteau e Fragonard"; difficulty = #media },
      { id = "art-28"; title = "Il Neoclassicismo: David e Canova"; difficulty = #media },
      { id = "art-29"; title = "Il Romanticismo: Delacroix e Gericault"; difficulty = #media },
      { id = "art-30"; title = "Francisco Goya e l'arte romantica spagnola"; difficulty = #media },
      { id = "art-31"; title = "Il Realismo: Courbet e Millet"; difficulty = #media },
      { id = "art-32"; title = "Gli Impressionisti: Monet, Renoir, Degas"; difficulty = #facile },
      { id = "art-33"; title = "Edouard Manet e la nascita dell'Impressionismo"; difficulty = #media },
      { id = "art-34"; title = "Claude Monet e le Ninfee"; difficulty = #facile },
      { id = "art-35"; title = "Edgar Degas e le ballerine"; difficulty = #facile },
      { id = "art-36"; title = "Paul Cezanne e il post-impressionismo"; difficulty = #media },
      { id = "art-37"; title = "Vincent van Gogh: vita e opere"; difficulty = #facile },
      { id = "art-38"; title = "Paul Gauguin e la pittura primitiva"; difficulty = #media },
      { id = "art-39"; title = "Georges Seurat e il Pointillismo"; difficulty = #media },
      { id = "art-40"; title = "L'Art Nouveau: Klimt e Mucha"; difficulty = #media },
      { id = "art-41"; title = "Il Simbolismo: Bocklin e Moreau"; difficulty = #media },
      { id = "art-42"; title = "Gustav Klimt e la Secessione viennese"; difficulty = #media },
      { id = "art-43"; title = "L'Espressionismo tedesco: Kirchner e Nolde"; difficulty = #media },
      { id = "art-44"; title = "Edvard Munch: L'Urlo"; difficulty = #facile },
      { id = "art-45"; title = "Il Cubismo: Picasso e Braque"; difficulty = #media },
      { id = "art-46"; title = "Pablo Picasso: la Guernica"; difficulty = #media },
      { id = "art-47"; title = "Il Futurismo italiano: Boccioni e Balla"; difficulty = #media },
      { id = "art-48"; title = "Il Dadaismo: Duchamp e l'arte concettuale"; difficulty = #media },
      { id = "art-49"; title = "Il Surrealismo: Dali e Magritte"; difficulty = #media },
      { id = "art-50"; title = "Salvador Dali: simboli e sogni nell'arte"; difficulty = #media },
      { id = "art-51"; title = "Il costruttivismo russo"; difficulty = #difficile },
      { id = "art-52"; title = "Il Bauhaus: design e arte"; difficulty = #media },
      { id = "art-53"; title = "Mondrian e il neoplasticismo"; difficulty = #media },
      { id = "art-54"; title = "Paul Klee e l'astrattismo lirico"; difficulty = #media },
      { id = "art-55"; title = "Vassily Kandinsky: musica e pittura astratta"; difficulty = #difficile },
      { id = "art-56"; title = "L'Espressionismo astratto: Pollock e Rothko"; difficulty = #difficile },
      { id = "art-57"; title = "Jackson Pollock e l'action painting"; difficulty = #media },
      { id = "art-58"; title = "La Pop Art: Warhol e Lichtenstein"; difficulty = #facile },
      { id = "art-59"; title = "Andy Warhol e la cultura di massa"; difficulty = #facile },
      { id = "art-60"; title = "Il Minimalismo e l'arte concettuale"; difficulty = #difficile },
      { id = "art-61"; title = "La Land Art e l'arte ambientale"; difficulty = #media },
      { id = "art-62"; title = "L'arte performativa e la body art"; difficulty = #media },
      { id = "art-63"; title = "La street art: Banksy e il writing"; difficulty = #facile },
      { id = "art-64"; title = "La fotografia come forma d'arte"; difficulty = #facile },
      { id = "art-65"; title = "Il cinema come settima arte"; difficulty = #facile },
      { id = "art-66"; title = "Il design industriale e grafico"; difficulty = #media },
      { id = "art-67"; title = "L'architettura moderna: Le Corbusier e Mies van der Rohe"; difficulty = #difficile },
      { id = "art-68"; title = "L'architettura contemporanea: Hadid e Piano"; difficulty = #media },
      { id = "art-69"; title = "L'arte digitale e la NFT art"; difficulty = #media },
      { id = "art-70"; title = "Il mercato dell'arte e le grandi aste internazionali"; difficulty = #media },
    ];

    let dirittoTopics : [Topic] = [
      { id = "dir-01"; title = "Che cos'e il diritto: definizione e funzioni"; difficulty = #facile },
      { id = "dir-02"; title = "Le fonti del diritto nell'ordinamento italiano"; difficulty = #media },
      { id = "dir-03"; title = "La Costituzione come fonte suprema"; difficulty = #media },
      { id = "dir-04"; title = "La legge ordinaria e i decreti legislativi"; difficulty = #media },
      { id = "dir-05"; title = "I regolamenti e le fonti secondarie"; difficulty = #media },
      { id = "dir-06"; title = "Il diritto pubblico e il diritto privato"; difficulty = #facile },
      { id = "dir-07"; title = "Il diritto soggettivo e il rapporto giuridico"; difficulty = #media },
      { id = "dir-08"; title = "La capacita giuridica e la capacita di agire"; difficulty = #media },
      { id = "dir-09"; title = "Le persone fisiche e le persone giuridiche"; difficulty = #media },
      { id = "dir-10"; title = "Il negozio giuridico e il contratto"; difficulty = #media },
      { id = "dir-11"; title = "Gli elementi essenziali del contratto"; difficulty = #media },
      { id = "dir-12"; title = "I contratti tipici: compravendita e locazione"; difficulty = #facile },
      { id = "dir-13"; title = "Il contratto di lavoro subordinato"; difficulty = #media },
      { id = "dir-14"; title = "Il contratto di appalto e di mandato"; difficulty = #media },
      { id = "dir-15"; title = "La responsabilita contrattuale"; difficulty = #media },
      { id = "dir-16"; title = "La responsabilita extracontrattuale"; difficulty = #media },
      { id = "dir-17"; title = "La proprieta e i diritti reali"; difficulty = #media },
      { id = "dir-18"; title = "Il possesso e la detenzione"; difficulty = #media },
      { id = "dir-19"; title = "I diritti reali di godimento"; difficulty = #difficile },
      { id = "dir-20"; title = "Le obbligazioni: fonti e tipi"; difficulty = #media },
      { id = "dir-21"; title = "L'adempimento e l'inadempimento"; difficulty = #media },
      { id = "dir-22"; title = "La prescrizione e la decadenza"; difficulty = #media },
      { id = "dir-23"; title = "Il diritto di famiglia: matrimonio e convivenza"; difficulty = #media },
      { id = "dir-24"; title = "La filiazione e l'adozione"; difficulty = #media },
      { id = "dir-25"; title = "La separazione e il divorzio"; difficulty = #media },
      { id = "dir-26"; title = "Il diritto ereditario: successione legittima e testamentaria"; difficulty = #media },
      { id = "dir-27"; title = "Le imprese e le societa commerciali"; difficulty = #media },
      { id = "dir-28"; title = "Le societa di persone: SNC e SAS"; difficulty = #media },
      { id = "dir-29"; title = "Le societa di capitali: SRL e SPA"; difficulty = #media },
      { id = "dir-30"; title = "Il fallimento e le procedure concorsuali"; difficulty = #difficile },
      { id = "dir-31"; title = "Il diritto commerciale internazionale"; difficulty = #difficile },
      { id = "dir-32"; title = "Il diritto del lavoro: fonti e principi"; difficulty = #media },
      { id = "dir-33"; title = "Lo Statuto dei lavoratori"; difficulty = #media },
      { id = "dir-34"; title = "Il licenziamento individuale e collettivo"; difficulty = #media },
      { id = "dir-35"; title = "La tutela della maternita e la parita di genere"; difficulty = #media },
      { id = "dir-36"; title = "Il mobbing e le molestie sul lavoro"; difficulty = #media },
      { id = "dir-37"; title = "Il diritto penale: principi fondamentali"; difficulty = #media },
      { id = "dir-38"; title = "La legge penale: struttura e interpretazione"; difficulty = #difficile },
      { id = "dir-39"; title = "Il reato: elementi costitutivi"; difficulty = #media },
      { id = "dir-40"; title = "Il dolo, la colpa e la preterintenzione"; difficulty = #difficile },
      { id = "dir-41"; title = "Le cause di giustificazione"; difficulty = #difficile },
      { id = "dir-42"; title = "Il concorso di persone nel reato"; difficulty = #difficile },
      { id = "dir-43"; title = "Le pene principali e accessorie"; difficulty = #media },
      { id = "dir-44"; title = "Le misure cautelari e la custodia cautelare"; difficulty = #difficile },
      { id = "dir-45"; title = "Il processo penale italiano"; difficulty = #media },
      { id = "dir-46"; title = "Il diritto processuale civile"; difficulty = #media },
      { id = "dir-47"; title = "Il giudice di pace e il tribunale"; difficulty = #facile },
      { id = "dir-48"; title = "L'appello e la Cassazione"; difficulty = #media },
      { id = "dir-49"; title = "L'arbitrato e la mediazione"; difficulty = #media },
      { id = "dir-50"; title = "Il diritto amministrativo: principi generali"; difficulty = #media },
      { id = "dir-51"; title = "La Pubblica Amministrazione e i suoi atti"; difficulty = #media },
      { id = "dir-52"; title = "Il TAR e il Consiglio di Stato"; difficulty = #media },
      { id = "dir-53"; title = "Il diritto tributario: IRPEF, IVA, IRES"; difficulty = #difficile },
      { id = "dir-54"; title = "Il catasto e l'imposta sugli immobili"; difficulty = #media },
      { id = "dir-55"; title = "Il diritto internazionale pubblico"; difficulty = #difficile },
      { id = "dir-56"; title = "I trattati internazionali"; difficulty = #difficile },
      { id = "dir-57"; title = "La Corte Internazionale di Giustizia"; difficulty = #media },
      { id = "dir-58"; title = "Il diritto dell'Unione Europea"; difficulty = #difficile },
      { id = "dir-59"; title = "Le istituzioni europee e il diritto comunitario"; difficulty = #difficile },
      { id = "dir-60"; title = "La Corte Europea dei Diritti dell'Uomo"; difficulty = #media },
      { id = "dir-61"; title = "Il diritto della concorrenza"; difficulty = #difficile },
      { id = "dir-62"; title = "Il diritto dei consumatori"; difficulty = #media },
      { id = "dir-63"; title = "La tutela della privacy e il GDPR"; difficulty = #media },
      { id = "dir-64"; title = "Il diritto d'autore e la proprieta intellettuale"; difficulty = #media },
      { id = "dir-65"; title = "Il diritto ambientale"; difficulty = #media },
      { id = "dir-66"; title = "Il diritto urbanistico e edilizio"; difficulty = #media },
      { id = "dir-67"; title = "Il diritto sanitario"; difficulty = #media },
      { id = "dir-68"; title = "Il diritto scolastico e dell'istruzione"; difficulty = #facile },
      { id = "dir-69"; title = "La mediazione familiare e civile"; difficulty = #media },
      { id = "dir-70"; title = "Il futuro del diritto: sfide e innovazioni"; difficulty = #media },
    ];

    let initData : [(Text, [Topic])] = [
      ("Italiano", italianoTopics),
      ("Storia", storiaTopics),
      ("Educazione Fisica", educazioneFisicaTopics),
      ("Religione", religioneTopics),
      ("Matematica", matematicaTopics),
      ("Inglese", ingleseTopics),
      ("Meccanica", meccanicaTopics),
      ("Elettrica/Elettronica", elettricaElettronicaTopics),
      ("Diagnostica", diagnosticaTopics),
      ("Fisica", fisicaTopics),
      ("Scienze", [
        { id = "sci-01"; title = "La cellula: struttura e funzioni"; difficulty = #facile },
        { id = "sci-02"; title = "La membrana cellulare e il trasporto"; difficulty = #media },
        { id = "sci-03"; title = "Il nucleo cellulare e il DNA"; difficulty = #media },
        { id = "sci-04"; title = "La mitosi e la divisione cellulare"; difficulty = #media },
        { id = "sci-05"; title = "La meiosi e la riproduzione sessuale"; difficulty = #media },
        { id = "sci-06"; title = "La fotosintesi clorofilliana"; difficulty = #media },
        { id = "sci-07"; title = "La respirazione cellulare"; difficulty = #media },
        { id = "sci-08"; title = "I tessuti vegetali"; difficulty = #facile },
        { id = "sci-09"; title = "I tessuti animali"; difficulty = #facile },
        { id = "sci-10"; title = "Le proteine: struttura e funzioni"; difficulty = #media },
        { id = "sci-11"; title = "Gli enzimi e il metabolismo"; difficulty = #difficile },
        { id = "sci-12"; title = "I carboidrati e i lipidi"; difficulty = #facile },
        { id = "sci-13"; title = "Gli acidi nucleici: DNA e RNA"; difficulty = #media },
        { id = "sci-14"; title = "La sintesi proteica: trascrizione e traduzione"; difficulty = #difficile },
        { id = "sci-15"; title = "Le mutazioni genetiche"; difficulty = #media },
        { id = "sci-16"; title = "La genetica mendeliana"; difficulty = #media },
        { id = "sci-17"; title = "La genetica non mendeliana"; difficulty = #difficile },
        { id = "sci-18"; title = "L'evoluzione: teoria darwiniana"; difficulty = #media },
        { id = "sci-19"; title = "La selezione naturale e l'adattamento"; difficulty = #media },
        { id = "sci-20"; title = "La classificazione degli esseri viventi"; difficulty = #facile },
        { id = "sci-21"; title = "I batteri e i virus"; difficulty = #facile },
        { id = "sci-22"; title = "I funghi"; difficulty = #facile },
        { id = "sci-23"; title = "Le piante: struttura e riproduzione"; difficulty = #media },
        { id = "sci-24"; title = "Gli animali invertebrati"; difficulty = #facile },
        { id = "sci-25"; title = "Gli animali vertebrati"; difficulty = #facile },
        { id = "sci-26"; title = "Gli ecosistemi e le catene alimentari"; difficulty = #facile },
        { id = "sci-27"; title = "I biomi terrestri"; difficulty = #media },
        { id = "sci-28"; title = "I biomi acquatici"; difficulty = #media },
        { id = "sci-29"; title = "I cicli biogeochimici"; difficulty = #difficile },
        { id = "sci-30"; title = "La biodiversità e la sua conservazione"; difficulty = #facile },
        { id = "sci-31"; title = "Il corpo umano: organizzazione generale"; difficulty = #facile },
        { id = "sci-32"; title = "Il sistema scheletrico e muscolare"; difficulty = #media },
        { id = "sci-33"; title = "Il sistema nervoso centrale e periferico"; difficulty = #media },
        { id = "sci-34"; title = "Il sistema endocrino e gli ormoni"; difficulty = #media },
        { id = "sci-35"; title = "Il sistema cardiovascolare"; difficulty = #media },
        { id = "sci-36"; title = "Il sangue e il sistema linfatico"; difficulty = #media },
        { id = "sci-37"; title = "Il sistema respiratorio"; difficulty = #facile },
        { id = "sci-38"; title = "Il sistema digerente"; difficulty = #facile },
        { id = "sci-39"; title = "Il sistema escretore e renale"; difficulty = #media },
        { id = "sci-40"; title = "Il sistema immunitario"; difficulty = #difficile },
        { id = "sci-41"; title = "La struttura dell'atomo"; difficulty = #media },
        { id = "sci-42"; title = "La tavola periodica degli elementi"; difficulty = #media },
        { id = "sci-43"; title = "I legami chimici"; difficulty = #difficile },
        { id = "sci-44"; title = "Le reazioni chimiche e le equazioni"; difficulty = #media },
        { id = "sci-45"; title = "Le soluzioni e la concentrazione"; difficulty = #media },
        { id = "sci-46"; title = "Acidi e basi: il pH"; difficulty = #media },
        { id = "sci-47"; title = "Le reazioni di ossido-riduzione"; difficulty = #difficile },
        { id = "sci-48"; title = "La chimica organica: i composti del carbonio"; difficulty = #difficile },
        { id = "sci-49"; title = "Gli idrocarburi"; difficulty = #media },
        { id = "sci-50"; title = "I polimeri e le materie plastiche"; difficulty = #media },
        { id = "sci-51"; title = "La struttura interna della Terra"; difficulty = #facile },
        { id = "sci-52"; title = "I minerali e le rocce"; difficulty = #facile },
        { id = "sci-53"; title = "Il ciclo delle rocce"; difficulty = #media },
        { id = "sci-54"; title = "I vulcani"; difficulty = #facile },
        { id = "sci-55"; title = "I terremoti e le onde sismiche"; difficulty = #media },
        { id = "sci-56"; title = "La tettonica delle placche"; difficulty = #media },
        { id = "sci-57"; title = "L'atmosfera terrestre"; difficulty = #facile },
        { id = "sci-58"; title = "Il tempo meteorologico e il clima"; difficulty = #media },
        { id = "sci-59"; title = "L'idrosfera: oceani e acque dolci"; difficulty = #facile },
        { id = "sci-60"; title = "L'inquinamento ambientale"; difficulty = #facile },
        { id = "sci-61"; title = "Il cambiamento climatico e l'effetto serra"; difficulty = #media },
        { id = "sci-62"; title = "Le energie rinnovabili"; difficulty = #facile },
        { id = "sci-63"; title = "Il Sistema Solare"; difficulty = #facile },
        { id = "sci-64"; title = "La Luna e le maree"; difficulty = #facile },
        { id = "sci-65"; title = "Le stelle: nascita, vita e morte"; difficulty = #media },
        { id = "sci-66"; title = "Le galassie e la struttura dell'universo"; difficulty = #media },
        { id = "sci-67"; title = "Il Big Bang e l'origine dell'universo"; difficulty = #difficile },
        { id = "sci-68"; title = "L'esplorazione spaziale"; difficulty = #facile },
        { id = "sci-69"; title = "La biotecnologia e l'ingegneria genetica"; difficulty = #difficile },
        { id = "sci-70"; title = "L'origine della vita sulla Terra"; difficulty = #difficile },
      ]),
      ("Filosofia", filosofiaTopics),
      ("Educazione Civica", educazioneCivicaTopics),
      ("Informatica", informaticaTopics),
      ("Arte", arteTopics),
      ("Diritto", dirittoTopics),
    ];

    for ((name, topics) in initData.values()) {
      subjects.add(name, { name = name; topics = topics });
    };
  };

  func getSubjectInternal(subjectName : Text) : Subject {
    switch (subjects.get(subjectName)) {
      case (null) { Runtime.trap("Subject not found") };
      case (?subject) { subject };
    };
  };

  // ── USER PROGRESS ──────────────────────────────────────────────────────────

  public shared ({ caller = _ }) func markTopic(userId : Text, subjectName : Text, topicId : Text) : async () {
    let subject = getSubjectInternal(subjectName);
    switch (subject.topics.values().find(func(t : Topic) : Bool { t.id == topicId })) {
      case (null) { Runtime.trap("Topic not found") };
      case (?_) {};
    };
    let userTopics = switch (usersReadTopics.get(userId)) {
      case (null) { Set.empty<Text>() };
      case (?s) { s };
    };
    userTopics.add(subjectName # "#" # topicId);
    usersReadTopics.add(userId, userTopics);
  };

  public shared ({ caller = _ }) func unmarkTopic(userId : Text, subjectName : Text, topicId : Text) : async () {
    let userTopics = switch (usersReadTopics.get(userId)) {
      case (null) { Runtime.trap("No topics marked as read by this user.") };
      case (?s) { s };
    };
    let key = subjectName # "#" # topicId;
    if (not userTopics.contains(key)) {
      Runtime.trap("Topic not marked as read.");
    };
    userTopics.remove(key);
    if (userTopics.isEmpty()) {
      usersReadTopics.remove(userId);
    };
  };

  public query ({ caller = _ }) func getUserProgress(userId : Text) : async [(Text, Nat)] {
    let allSubjectNames = subjects.keys().toArray().sort();
    allSubjectNames.map<Text, (Text, Nat)>(
      func(subjectName) {
        let prefix = subjectName # "#";
        let count = switch (usersReadTopics.get(userId)) {
          case (null) { 0 };
          case (?topicSet) {
            topicSet.toArray().foldLeft(
              0,
              func(acc, key) {
                if (key.startsWith(#text prefix)) { acc + 1 } else { acc };
              },
            );
          };
        };
        (subjectName, count);
      }
    );
  };

  public query ({ caller = _ }) func hasReadTopic(userId : Text, subjectName : Text, topicId : Text) : async Bool {
    switch (usersReadTopics.get(userId)) {
      case (null) { false };
      case (?topicSet) { topicSet.contains(subjectName # "#" # topicId) };
    };
  };

  // ── SUBJECTS & TOPICS ──────────────────────────────────────────────────────

  public query ({ caller = _ }) func getAllSubjects() : async [Subject] {
    subjects.values().toArray().sort();
  };

  public query ({ caller = _ }) func getSubject(subjectName : Text) : async Subject {
    getSubjectInternal(subjectName);
  };

  public query ({ caller = _ }) func getTopics(subjectName : Text) : async [Topic] {
    getSubjectInternal(subjectName).topics.sort();
  };

  public query ({ caller = _ }) func getTopicsBySubject(subjectName : Text) : async [Topic] {
    getSubjectInternal(subjectName).topics.sort();
  };

  public query ({ caller = _ }) func getTopic(subjectName : Text, topicId : Text) : async Topic {
    switch (getSubjectInternal(subjectName).topics.values().find(func(t : Topic) : Bool { t.id == topicId })) {
      case (null) { Runtime.trap("Topic not found") };
      case (?topic) { topic };
    };
  };

  public query ({ caller = _ }) func filterTopicsByDifficulty(subjectName : Text, difficulty : Difficulty) : async [Topic] {
    getSubjectInternal(subjectName).topics.values().filter(func(t : Topic) : Bool { t.difficulty == difficulty }).toArray().sort();
  };

  public query ({ caller = _ }) func getSubjectNames() : async [Text] {
    subjects.keys().toArray().sort();
  };

  // ── BEST SCORES ────────────────────────────────────────────────────────────

  public func saveBestScore(subjectName : Text, topicId : Text, score : Nat, total : Nat, elapsedSeconds : Nat) : async () {
    let percentage = if (total == 0) { 0 } else { (score * 100) / total };
    let key = subjectName # "#" # topicId;
    let shouldUpdate = switch (bestScores.get(key)) {
      case (null) { true };
      case (?(_, _, prevPct, _)) { percentage > prevPct };
    };
    if (shouldUpdate) {
      bestScores.add(key, (score, total, percentage, elapsedSeconds));
    };
  };

  public query func getBestScore(subjectName : Text, topicId : Text) : async ?{ score : Nat; total : Nat; percentage : Nat; bestTime : Nat } {
    let key = subjectName # "#" # topicId;
    switch (bestScores.get(key)) {
      case (null) { null };
      case (?(s, t, p, elapsed)) { ?{ score = s; total = t; percentage = p; bestTime = elapsed } };
    };
  };

  // ── CONTENT URLS (object storage) ──────────────────────────────────────────

  /// Register the object storage URL for a subject's content JSON file.
  public func setSubjectContentUrl(subjectName : Text, url : Text) : async () {
    contentUrls.add(subjectName, url);
  };

  /// Returns the object storage URL for the full content JSON of a subject.
  /// The frontend calls this and then fetches the JSON directly from the URL.
  public query func getSubjectContentUrl(subjectName : Text) : async ?Text {
    contentUrls.get(subjectName);
  };

  /// Returns all registered content URLs as (subjectName, url) pairs.
  public query func getAllContentUrls() : async [(Text, Text)] {
    contentUrls.entries().toArray();
  };

  // ── USER PROFILES ──────────────────────────────────────────────────────────

  public type UserProfile = {
    name : Text;
    surname : Text;
    nickname : Text;
    photoId : Text;
  };

  let userProfiles = Map.empty<Text, UserProfile>();

  public query func getUserProfile(userId : Text) : async UserProfile {
    switch (userProfiles.get(userId)) {
      case (?profile) { profile };
      case (null) { { name = ""; surname = ""; nickname = ""; photoId = "" } };
    };
  };

  public func updateUserProfile(userId : Text, name : Text, surname : Text, nickname : Text, photoId : Text) : async () {
    userProfiles.add(userId, { name; surname; nickname; photoId });
  };

  public query func getUserStats(userId : Text) : async { topicsRead : Nat; quizzesDone : Nat } {
    let topicsRead = switch (usersReadTopics.get(userId)) {
      case (null) { 0 };
      case (?topicSet) { topicSet.size() };
    };
    let quizzesDone = bestScores.size();
    { topicsRead; quizzesDone };
  };
};
