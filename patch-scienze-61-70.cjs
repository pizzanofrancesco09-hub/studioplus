/**
 * Patch script: adds quiz questions to scienze.json for topics sci-61 to sci-70.
 * Only updates topics whose multipleChoice array is empty.
 * Writes atomically via temp-file rename.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const FILE = path.join(__dirname, 'src/frontend/public/content/scienze.json');

// ---------------------------------------------------------------------------
// Quiz data for sci-61 to sci-70
// ---------------------------------------------------------------------------
const quizData = {
  'sci-61': {
    multipleChoice: [
      {
        question: "Qual è la principale causa del cambiamento climatico attuale?",
        options: [
          "Le eruzioni vulcaniche",
          "Le variazioni dell'orbita terrestre",
          "Le emissioni di gas serra di origine antropica",
          "I cicli solari"
        ],
        correctAnswer: 2,
        explanation: "Il cambiamento climatico attuale è principalmente causato dalle emissioni di gas serra di origine antropica, in particolare la CO₂ prodotta dalla combustione di combustibili fossili e la deforestazione."
      },
      {
        question: "Come funziona l'effetto serra naturale?",
        options: [
          "I gas atmosferici riflettono tutta la radiazione solare verso lo spazio",
          "I gas serra assorbono la radiazione infrarossa emessa dalla Terra e la riemettono verso la superficie",
          "L'ozono blocca completamente le radiazioni UV del Sole",
          "L'atmosfera raffredda la Terra assorbendo il calore solare"
        ],
        correctAnswer: 1,
        explanation: "I gas serra (CO₂, metano, vapore acqueo) assorbono la radiazione infrarossa emessa dalla superficie terrestre e la riemettono in tutte le direzioni, inclusa quella verso il basso, mantenendo la Terra più calda di quanto sarebbe senza atmosfera."
      },
      {
        question: "Qual è la soglia di aumento della temperatura globale che l'Accordo di Parigi si prefigge di non superare?",
        options: [
          "0,5°C rispetto ai livelli preindustriali",
          "1,5–2°C rispetto ai livelli preindustriali",
          "3°C rispetto ai livelli preindustriali",
          "5°C rispetto ai livelli preindustriali"
        ],
        correctAnswer: 1,
        explanation: "L'Accordo di Parigi del 2015 stabilisce l'obiettivo di limitare l'aumento della temperatura globale a 1,5°C, e in ogni caso ben al di sotto di 2°C, rispetto ai livelli preindustriali."
      },
      {
        question: "Quale gas, oltre alla CO₂, è un potente gas serra prodotto principalmente dall'allevamento bovino e dalle risaie?",
        options: [
          "Ozono (O₃)",
          "Protossido di azoto (N₂O)",
          "Metano (CH₄)",
          "Anidride solforosa (SO₂)"
        ],
        correctAnswer: 2,
        explanation: "Il metano (CH₄) è un potente gas serra con un potere climalterante circa 25 volte superiore alla CO₂ su un orizzonte di 100 anni. È prodotto principalmente dall'allevamento bovino (fermentazione enterica), dalle risaie e dalle discariche."
      },
      {
        question: "Qual è una delle conseguenze previste del cambiamento climatico sull'innalzamento del livello del mare?",
        options: [
          "Il livello del mare scenderà per evaporazione aumentata",
          "Il livello del mare rimarrà stabile grazie al ciclo dell'acqua",
          "Il livello del mare aumenterà per lo scioglimento dei ghiacciai e la dilatazione termica degli oceani",
          "Il livello del mare aumenterà solo nelle zone tropicali"
        ],
        correctAnswer: 2,
        explanation: "Il riscaldamento globale causa l'innalzamento del livello del mare per due motivi: lo scioglimento dei ghiacciai e delle calotte polari (che aggiunge acqua agli oceani) e la dilatazione termica dell'acqua degli oceani che si riscalda."
      }
    ],
    trueFalse: [
      {
        question: "L'effetto serra è un fenomeno esclusivamente negativo creato dall'uomo.",
        isTrue: false,
        explanation: "L'effetto serra naturale è indispensabile per la vita sulla Terra: senza di esso la temperatura media sarebbe circa -18°C invece di +15°C. Il problema è il potenziamento dell'effetto serra causato dalle emissioni antropiche di gas serra."
      },
      {
        question: "La CO₂ atmosferica è aumentata significativamente dall'inizio della rivoluzione industriale.",
        isTrue: true,
        explanation: "La concentrazione di CO₂ atmosferica è passata da circa 280 ppm preindustriali a oltre 420 ppm attuali, un aumento di circa il 50% in meno di 300 anni, principalmente a causa della combustione di combustibili fossili."
      },
      {
        question: "Lo scioglimento del ghiaccio marino artico contribuisce all'innalzamento del livello del mare in modo uguale allo scioglimento dei ghiacciai terrestri.",
        isTrue: false,
        explanation: "Il ghiaccio marino artico galleggia già sull'acqua, quindi il suo scioglimento non contribuisce all'innalzamento del livello del mare (come un cubetto di ghiaccio in un bicchiere). Sono invece i ghiacciai terrestri e le calotte di Groenlandia e Antartide a far innalzare il mare quando si sciolgono."
      },
      {
        question: "Le isole a bassa quota come Tuvalu e le Maldive sono minacciate dall'innalzamento del livello del mare.",
        isTrue: true,
        explanation: "Isole a bassa quota come Tuvalu, le Maldive e alcune isole Marshall sono seriamente minacciate dall'innalzamento del livello del mare. Alcune di queste nazioni potrebbero diventare inabitabili o scomparire entro la fine del secolo."
      },
      {
        question: "Piantare alberi è sufficiente da solo per risolvere il problema del cambiamento climatico.",
        isTrue: false,
        explanation: "Piantare alberi è utile perché le foreste assorbono CO₂ (sono 'pozzi di carbonio'), ma da soli non bastano a risolvere il problema. La priorità è ridurre drasticamente le emissioni alla fonte attraverso la transizione energetica, l'efficienza energetica e cambiamenti nei sistemi alimentari."
      }
    ]
  },

  'sci-62': {
    multipleChoice: [
      {
        question: "Quale tipo di energia sfrutta il calore interno della Terra?",
        options: [
          "Energia solare",
          "Energia eolica",
          "Energia geotermica",
          "Energia idroelettrica"
        ],
        correctAnswer: 2,
        explanation: "L'energia geotermica sfrutta il calore interno della Terra, che risale verso la superficie sotto forma di vapore o acqua calda. Viene utilizzata in paesi come Islanda e Italia (Larderello) per produrre elettricità e calore."
      },
      {
        question: "Qual è il principale vantaggio delle energie rinnovabili rispetto ai combustibili fossili?",
        options: [
          "Producono più energia per unità di volume",
          "Sono inesauribili e producono poche o nessuna emissione di gas serra",
          "Sono sempre disponibili indipendentemente dalle condizioni atmosferiche",
          "Hanno costi di installazione inferiori"
        ],
        correctAnswer: 1,
        explanation: "Il principale vantaggio delle energie rinnovabili è che sono inesauribili (si rigenerano naturalmente) e producono poche o nessuna emissione di gas serra durante il funzionamento, contribuendo a ridurre il cambiamento climatico."
      },
      {
        question: "Come funziona un pannello solare fotovoltaico?",
        options: [
          "Riscalda l'acqua usando la radiazione solare",
          "Converte direttamente la luce solare in elettricità tramite l'effetto fotoelettrico",
          "Produce idrogeno tramite elettrolisi alimentata dal sole",
          "Concentra la luce solare per riscaldare una turbina a vapore"
        ],
        correctAnswer: 1,
        explanation: "I pannelli fotovoltaici convertono direttamente la luce solare in corrente elettrica attraverso l'effetto fotoelettrico: i fotoni della luce colpiscono le celle in silicio e liberano elettroni, generando una corrente."
      },
      {
        question: "Quale paese produce la quota maggiore della propria elettricità da energia idroelettrica tra i seguenti?",
        options: [
          "Arabia Saudita",
          "Germania",
          "Norvegia",
          "Polonia"
        ],
        correctAnswer: 2,
        explanation: "La Norvegia produce oltre il 90% della propria elettricità da energia idroelettrica, grazie alla sua abbondanza di fiumi e cascate e al territorio montano che permette di costruire numerosi impianti idroelettrici."
      },
      {
        question: "Qual è la principale sfida delle energie rinnovabili come il solare e l'eolico?",
        options: [
          "Producono troppa elettricità rispetto alla domanda",
          "Sono intermittenti: producono energia solo quando c'è sole o vento",
          "I loro impianti durano meno di 5 anni",
          "Non possono essere collegate alla rete elettrica nazionale"
        ],
        correctAnswer: 1,
        explanation: "La principale sfida delle energie rinnovabili come solare ed eolico è la loro intermittenza: producono energia solo in presenza di sole o vento, non sempre corrispondente ai momenti di maggiore domanda. Questo rende essenziale lo sviluppo di sistemi di stoccaggio dell'energia."
      }
    ],
    trueFalse: [
      {
        question: "L'energia idroelettrica è una fonte rinnovabile perché sfrutta il ciclo naturale dell'acqua.",
        isTrue: true,
        explanation: "L'energia idroelettrica sfrutta la forza dell'acqua in movimento, alimentata dal ciclo idrologico naturale (evaporazione, precipitazioni, deflusso). È una delle fonti rinnovabili più mature e affidabili, ed è quella che produce più elettricità da rinnovabili a livello globale."
      },
      {
        question: "I pannelli solari fotovoltaici funzionano solo in piena luce solare e sono inutili nelle giornate nuvolose.",
        isTrue: false,
        explanation: "I pannelli fotovoltaici producono elettricità anche in condizioni di luce diffusa e nuvolosità, sebbene con rendimento ridotto rispetto alle giornate soleggiate. Riescono a sfruttare la radiazione solare anche quando il cielo è parzialmente coperto."
      },
      {
        question: "L'energia eolica offshore (in mare aperto) è generalmente più efficiente di quella onshore (sulla terraferma).",
        isTrue: true,
        explanation: "I parchi eolici offshore sono generalmente più efficienti perché il vento in mare aperto è più costante, più forte e meno turbolento rispetto alla terraferma. Tuttavia, i costi di installazione e manutenzione in mare sono più elevati."
      },
      {
        question: "La produzione di pannelli solari e turbine eoliche non ha alcun impatto ambientale.",
        isTrue: false,
        explanation: "La produzione di pannelli solari e turbine eoliche richiede materie prime, energia e causa emissioni durante il processo di fabbricazione. Tuttavia, durante il loro ciclo di vita completo, producono molto meno CO₂ per kWh rispetto ai combustibili fossili."
      },
      {
        question: "L'idrogeno verde è prodotto usando elettricità da fonti rinnovabili per separare l'acqua in idrogeno e ossigeno.",
        isTrue: true,
        explanation: "L'idrogeno verde si produce tramite elettrolisi dell'acqua alimentata da energia rinnovabile: una corrente elettrica spezza le molecole d'acqua (H₂O) in idrogeno (H₂) e ossigeno (O₂). È considerato un vettore energetico pulito per il futuro."
      }
    ]
  },

  'sci-63': {
    multipleChoice: [
      {
        question: "Qual è l'ordine corretto dei pianeti del Sistema Solare dal più vicino al più lontano dal Sole?",
        options: [
          "Mercurio, Venere, Terra, Marte, Giove, Saturno, Urano, Nettuno",
          "Venere, Mercurio, Terra, Marte, Saturno, Giove, Urano, Nettuno",
          "Mercurio, Terra, Venere, Marte, Giove, Saturno, Nettuno, Urano",
          "Mercurio, Venere, Terra, Marte, Saturno, Giove, Urano, Nettuno"
        ],
        correctAnswer: 0,
        explanation: "L'ordine dei pianeti dal Sole è: Mercurio, Venere, Terra, Marte (pianeti terrestri interni), poi Giove, Saturno, Urano, Nettuno (pianeti giganti esterni). Un modo per ricordarlo: 'Molto Vicino, Terra, Marte, Giove, Saturno, Urano, Nettuno'."
      },
      {
        question: "Qual è il pianeta più grande del Sistema Solare?",
        options: [
          "Saturno",
          "Nettuno",
          "Urano",
          "Giove"
        ],
        correctAnswer: 3,
        explanation: "Giove è il pianeta più grande del Sistema Solare: ha un diametro di circa 142.984 km, oltre 11 volte quello della Terra, e una massa maggiore di tutti gli altri pianeti messi insieme."
      },
      {
        question: "Cos'è la Fascia degli asteroidi e dove si trova?",
        options: [
          "Una cintura di detriti oltre l'orbita di Nettuno",
          "Una regione tra l'orbita di Marte e quella di Giove ricca di asteroidi",
          "Un anello di polveri che circonda il Sole",
          "Una zona di comete tra Urano e Nettuno"
        ],
        correctAnswer: 1,
        explanation: "La Fascia degli asteroidi è una regione del Sistema Solare posta tra le orbite di Marte e Giove, dove sono concentrati milioni di corpi rocciosi di dimensioni variabili. Si pensa che sia materia rimasta dalla formazione del Sistema Solare che non è riuscita ad aggregarsi in un pianeta a causa della forte influenza gravitazionale di Giove."
      },
      {
        question: "Come si è formato il Sistema Solare secondo la teoria nebulare?",
        options: [
          "Da un'esplosione di una supernova vicina che ha creato direttamente il Sole e i pianeti",
          "Dal collasso gravitazionale di una nube di gas e polveri (nebulosa solare)",
          "Da una collisione tra due stelle che ha prodotto i pianeti come detriti",
          "Dalla cattura gravitazionale di pianeti erranti da parte del Sole"
        ],
        correctAnswer: 1,
        explanation: "Secondo la teoria nebulare, il Sistema Solare si è formato circa 4,6 miliardi di anni fa dal collasso gravitazionale di una nube di gas e polveri chiamata nebulosa solare. La maggior parte della materia si concentrò al centro formando il Sole, mentre il materiale rimanente si aggregò gradualmente in pianeti, lune e altri corpi."
      },
      {
        question: "Qual è il pianeta caratterizzato da anelli spettacolari composti principalmente di ghiaccio e roccia?",
        options: [
          "Giove",
          "Urano",
          "Saturno",
          "Nettuno"
        ],
        correctAnswer: 2,
        explanation: "Saturno è famoso per il suo spettacolare sistema di anelli, visibili anche con un piccolo telescopio. Gli anelli sono composti principalmente di ghiaccio, roccia e polveri, e si estendono per centinaia di migliaia di chilometri, pur essendo spessi solo poche decine di metri."
      }
    ],
    trueFalse: [
      {
        question: "Plutone è considerato un pianeta del Sistema Solare.",
        isTrue: false,
        explanation: "Plutone è stato riclassificato come 'pianeta nano' dall'Unione Astronomica Internazionale nel 2006. Per essere considerato pianeta, un corpo deve orbitare il Sole, avere una forma approssimativamente sferica E aver 'sgomberato' la propria fascia orbitale da altri corpi — condizione che Plutone non soddisfa."
      },
      {
        question: "Venere è il pianeta più caldo del Sistema Solare, anche se Mercurio è più vicino al Sole.",
        isTrue: true,
        explanation: "Venere è il pianeta più caldo (circa 465°C) nonostante sia più lontano dal Sole di Mercurio. Questo è dovuto al suo intenso effetto serra: l'atmosfera densa composta principalmente di CO₂ intrappola il calore solare. Mercurio, privo di atmosfera, ha escursioni termiche enormi."
      },
      {
        question: "Il Sole è una stella di tipo media, né particolarmente grande né piccola rispetto ad altre stelle.",
        isTrue: true,
        explanation: "Il Sole è una stella di tipo G (nana gialla) di taglia media. Ci sono stelle molto più grandi (come le supergiganti rosse, grandi centinaia di volte il Sole) e molte stelle più piccole. Il Sole è però nella fascia di stelle più longeve e stabili."
      },
      {
        question: "Tutti i pianeti del Sistema Solare orbitano nel piano dell'eclittica con un'inclinazione di 0°.",
        isTrue: false,
        explanation: "I pianeti orbitano approssimativamente nello stesso piano (il piano dell'eclittica), ma con piccole inclinazioni diverse. Urano fa eccezione: la sua inclinazione assiale è di circa 98°, il che significa che ruota su un fianco e le sue stagioni sono estreme."
      },
      {
        question: "Marte ha la più alta montagna del Sistema Solare, il Monte Olimpo.",
        isTrue: true,
        explanation: "Il Monte Olimpo (Olympus Mons) su Marte è il vulcano e la montagna più alta del Sistema Solare: raggiunge circa 21 km sopra il livello di riferimento marziano, quasi il triplo dell'Everest sopra il livello del mare. Si è potuto formare così alto perché Marte non ha la tettonica a placche."
      }
    ]
  },

  'sci-64': {
    multipleChoice: [
      {
        question: "Quale forza è principalmente responsabile delle maree oceaniche sulla Terra?",
        options: [
          "La forza centrifuga della rotazione terrestre",
          "L'attrazione gravitazionale della Luna (e in misura minore del Sole)",
          "La pressione atmosferica che varia col ciclo lunare",
          "Il vento solare che spinge l'acqua degli oceani"
        ],
        correctAnswer: 1,
        explanation: "Le maree sono causate principalmente dall'attrazione gravitazionale della Luna, che è più intensa sulla parte della Terra più vicina alla Luna e più debole sul lato opposto. Questa differenza di attrazione (forza mareale) causa due rigonfiamenti d'acqua opposti, producendo due maree alte ogni ~24 ore."
      },
      {
        question: "In quale fase lunare si verificano le maree di sizigia (le maree più intense)?",
        options: [
          "Primo quarto e ultimo quarto",
          "Solo durante la luna piena",
          "Luna nuova e luna piena",
          "Solo durante la luna nuova"
        ],
        correctAnswer: 2,
        explanation: "Le maree di sizigia, le più intense, si verificano durante la luna nuova e la luna piena, quando Sole, Luna e Terra sono allineati. In queste fasi, gli effetti gravitazionali del Sole e della Luna si sommano, producendo maree alte più alte e basse più basse del normale."
      },
      {
        question: "Cosa si intende con 'faccia nascosta della Luna'?",
        options: [
          "Il lato che non viene mai illuminato dal Sole",
          "Il lato che non è mai rivolto verso la Terra a causa della rotazione sincrona",
          "Le regioni polari della Luna sempre in ombra",
          "I crateri sul lato sud della Luna"
        ],
        correctAnswer: 1,
        explanation: "La 'faccia nascosta' della Luna è il lato che non è mai rivolto verso la Terra. Questo accade perché la Luna ha una rotazione sincrona: impiega lo stesso tempo a ruotare su se stessa e a compiere un'orbita attorno alla Terra (circa 27,3 giorni). La faccia nascosta non è necessariamente buia: riceve luce solare come quella visibile."
      },
      {
        question: "Come si chiama il fenomeno per cui la Luna si allontana gradualmente dalla Terra?",
        options: [
          "Precession lunare",
          "Retrocessione orbitale",
          "Recessione lunare",
          "Deriva mareale"
        ],
        correctAnswer: 2,
        explanation: "La recessione lunare è il graduale allontanamento della Luna dalla Terra, a una velocità di circa 3,8 cm all'anno. È causata dal trasferimento di momento angolare dalla rotazione terrestre all'orbita lunare attraverso le maree. Nel passato la Luna era molto più vicina alla Terra."
      },
      {
        question: "Come si è formata la Luna secondo la teoria dell'impatto gigante?",
        options: [
          "Si è formata insieme alla Terra dalla stessa nebulosa solare",
          "È stata catturata dalla Terra dalla Fascia degli asteroidi",
          "Si è formata dalla divisione di parte della Terra primordiale",
          "Si è formata dopo l'impatto tra la Terra primordiale e un corpo grande come Marte (Theia)"
        ],
        correctAnswer: 3,
        explanation: "La teoria dell'impatto gigante (Giant Impact Hypothesis) è oggi la più accreditata: circa 4,5 miliardi di anni fa, un corpo delle dimensioni di Marte chiamato Theia colpì la Terra primitiva. I detriti proiettati in orbita si aggregarono gradualmente formando la Luna."
      }
    ],
    trueFalse: [
      {
        question: "La Luna non ha atmosfera né acqua in nessuna forma.",
        isTrue: false,
        explanation: "La Luna non ha atmosfera (o ha solo una traccia di esosfera). Tuttavia, sono stati trovati depositi di ghiaccio d'acqua nelle regioni permanentemente in ombra vicino ai poli lunari. Questa scoperta è importante per le future missioni con equipaggio sulla Luna."
      },
      {
        question: "La distanza media Luna-Terra è di circa 384.000 km.",
        isTrue: true,
        explanation: "La distanza media Terra-Luna è di circa 384.400 km. L'orbita della Luna è ellittica, quindi varia tra circa 356.500 km (perigeo) e 406.700 km (apogeo). Questa distanza è stata misurata con grande precisione usando i retroriflettori lasciati dagli astronauti dell'Apollo."
      },
      {
        question: "Le eclissi lunari totali si verificano quando la Luna entra nell'ombra della Terra.",
        isTrue: true,
        explanation: "Un'eclissi lunare totale si verifica quando la Luna entra completamente nell'ombra (umbra) della Terra. La Luna non scompare ma assume una caratteristica colorazione rossastra ('Luna di sangue') perché la luce solare viene rifratta e filtrata dall'atmosfera terrestre."
      },
      {
        question: "La gravità sulla Luna è pari a circa il 60% di quella terrestre.",
        isTrue: false,
        explanation: "La gravità sulla superficie della Luna è circa 1/6 (il 16,6%) di quella terrestre, non il 60%. Questo significa che un oggetto che pesa 60 kg sulla Terra ne pesa solo 10 sulla Luna. Questa bassa gravità è uno dei fattori che rendono difficile la permanenza umana prolungata sulla Luna."
      },
      {
        question: "Le maree oceaniche influenzano la velocità di rotazione della Terra, causando un graduale rallentamento.",
        isTrue: true,
        explanation: "L'attrito delle maree (il 'drag' mareale) trasferisce energia cinetica dalla rotazione terrestre all'orbita lunare, causando un graduale rallentamento della rotazione della Terra (di circa 1,4 millisecondi al secolo) e il corrispondente allontanamento della Luna."
      }
    ]
  },

  'sci-65': {
    multipleChoice: [
      {
        question: "In quale fase della vita si trova attualmente il Sole?",
        options: [
          "Protostella",
          "Gigante rossa",
          "Stella della sequenza principale",
          "Nana bianca"
        ],
        correctAnswer: 2,
        explanation: "Il Sole si trova attualmente nella fase della sequenza principale, dove brucia idrogeno nel nucleo tramite fusione nucleare da circa 4,6 miliardi di anni. Vi rimarrà per altri circa 5 miliardi di anni prima di espandersi in gigante rossa."
      },
      {
        question: "Cosa determina principalmente la vita di una stella?",
        options: [
          "La sua temperatura superficiale",
          "La sua massa iniziale",
          "La sua distanza da altre stelle",
          "La composizione chimica della nebulosa da cui si è formata"
        ],
        correctAnswer: 1,
        explanation: "La massa iniziale di una stella è il fattore determinante per la sua intera vita: la luminosità, la temperatura, la durata e il destino finale. Le stelle più massicce bruciano il combustibile molto più in fretta (vita di milioni di anni) mentre le stelle di piccola massa possono vivere centinaia di miliardi di anni."
      },
      {
        question: "Cosa succede a una stella come il Sole quando esaurisce l'idrogeno nel nucleo?",
        options: [
          "Esplode immediatamente come supernova",
          "Collassa in un buco nero",
          "Si gonfia diventando una gigante rossa, poi perde gli strati esterni formando una nebulosa planetaria e lascia una nana bianca",
          "Si frammenta in pianeti attorno alla stella vicina più prossima"
        ],
        correctAnswer: 2,
        explanation: "Quando una stella come il Sole esaurisce l'idrogeno nel nucleo, si gonfia in una gigante rossa. Gli strati esterni vengono poi espulsi formando una bella nebulosa planetaria, mentre il nucleo residuo si contrae diventando una nana bianca — un oggetto denso e caldo che si raffredderà lentamente per miliardi di anni."
      },
      {
        question: "Come si chiama l'esplosione catastrofica che segna la morte delle stelle più massicce?",
        options: [
          "Nova",
          "Supernova",
          "Ipernova",
          "Quasar"
        ],
        correctAnswer: 1,
        explanation: "La supernova è l'esplosione catastrofica che segna la fine delle stelle più massicce (massa >8 volte quella del Sole). In pochi secondi, il nucleo collassa mentre gli strati esterni vengono scagliati a velocità enorme. Una supernova può brillare quanto un'intera galassia per settimane."
      },
      {
        question: "Cosa è una stella di neutroni?",
        options: [
          "Una stella che produce solo neutroni invece di fotoni",
          "Il nucleo collassato di una stella massiccia dopo una supernova, composto quasi interamente di neutroni",
          "Una nana bianca che si è raffreddata fino allo zero assoluto",
          "Un buco nero di piccole dimensioni"
        ],
        correctAnswer: 1,
        explanation: "Una stella di neutroni è il residuo del nucleo di una stella massiccia dopo l'esplosione di supernova. Contiene una massa simile a quella del Sole ma compressa in una sfera di soli ~20 km di diametro. La densità è così estrema che i protoni e gli elettroni si fondono formando neutroni."
      }
    ],
    trueFalse: [
      {
        question: "Le stelle più massicce vivono più a lungo perché hanno più carburante (idrogeno) disponibile.",
        isTrue: false,
        explanation: "Paradossalmente, le stelle più massicce vivono meno a lungo. Sebbene abbiano più carburante, lo bruciano a un ritmo enormemente più elevato (la luminosità cresce con la massa elevata alla quarta potenza circa). Una stella 10 volte più massiccia del Sole vive circa 1000 volte meno."
      },
      {
        question: "Le nebulose planetarie non hanno nulla a che fare con i pianeti: il nome è storico.",
        isTrue: true,
        explanation: "Il nome 'nebulosa planetaria' è storico e fuorviante: gli astronomi del XVIII secolo le chiamarono così perché attraverso i telescopi dell'epoca sembravano simili ai dischi dei pianeti. In realtà sono gusci di gas espulsi dalle stelle morenti, che non hanno nulla a che fare con i pianeti."
      },
      {
        question: "Il Sole è destinato a diventare un buco nero al termine della sua vita.",
        isTrue: false,
        explanation: "Il Sole è troppo poco massiccio per diventare un buco nero. Al termine della sua vita diventerà una gigante rossa, poi espellerà gli strati esterni in una nebulosa planetaria e il nucleo residuo collasserà in una nana bianca. Solo stelle con massa >25 volte quella del Sole possono formare buchi neri."
      },
      {
        question: "Le supernovae sono importanti per la creazione degli elementi pesanti come ferro, oro e uranio.",
        isTrue: true,
        explanation: "La maggior parte degli elementi più pesanti del ferro vengono sintetizzati durante le esplosioni di supernova (o nelle fusioni di stelle di neutroni). Gli elementi pesanti presenti sulla Terra — tra cui oro, platino e uranio — sono stati forgiati in stelle esplose miliardi di anni fa."
      },
      {
        question: "Una nana bianca è più piccola della Terra in volume.",
        isTrue: true,
        explanation: "Una nana bianca ha dimensioni simili alla Terra (diametro di alcune migliaia di km) ma contiene una massa simile a quella del Sole. È quindi enormemente più densa: un cucchiaino di materiale di nana bianca peserebbe tonnellate. Questa densità è mantenuta dalla pressione di degenerazione degli elettroni."
      }
    ]
  },

  'sci-66': {
    multipleChoice: [
      {
        question: "Come si chiama la nostra galassia?",
        options: [
          "Andromeda",
          "La Via Lattea",
          "Il Triangolo",
          "Il Gruppo Locale"
        ],
        correctAnswer: 1,
        explanation: "La nostra galassia si chiama Via Lattea (Milky Way in inglese). È una galassia a spirale barrata con un diametro di circa 100.000 anni luce, contenente tra i 100 e i 400 miliardi di stelle. Il nostro Sistema Solare si trova in un braccio spirale periferico."
      },
      {
        question: "Cosa si trova al centro della Via Lattea?",
        options: [
          "Una nebulosa di formazione stellare",
          "Un ammasso di stelle di vecchia generazione",
          "Un buco nero supermassiccio chiamato Sagittario A*",
          "Un quasar attivo"
        ],
        correctAnswer: 2,
        explanation: "Al centro della Via Lattea si trova Sagittario A* (Sgr A*), un buco nero supermassiccio con una massa di circa 4 milioni di volte quella del Sole. La sua esistenza è stata confermata osservando le orbite di stelle molto vicine al centro galattico."
      },
      {
        question: "Come si classificano le galassie in base alla forma?",
        options: [
          "Rosse, blu e verdi a seconda della loro temperatura",
          "Spirali, ellittiche e irregolari",
          "Giovani, mature e anziane",
          "Nane, giganti e supergiganti"
        ],
        correctAnswer: 1,
        explanation: "Le galassie si classificano principalmente in base alla loro morfologia: spirali (con bracci avvolti, come la Via Lattea e Andromeda), ellittiche (da quasi sferiche a molto allungate, generalmente più vecchie) e irregolari (senza forma definita, spesso risultato di interazioni galattiche)."
      },
      {
        question: "Cosa è la materia oscura?",
        options: [
          "Materia composta di atomi di carbonio molto compresso",
          "Buchi neri al centro delle galassie",
          "Una forma di materia che non emette né assorbe luce ma ha massa e interagisce gravitazionalmente",
          "Il gas interstellare freddo tra le stelle"
        ],
        correctAnswer: 2,
        explanation: "La materia oscura è una forma di materia che non emette, assorbe o riflette luce elettromagnetica, ma ha massa e interagisce gravitazionalmente. La sua esistenza è inferita dai movimenti delle galassie e degli ammassi galattici. Costituisce circa il 27% della massa-energia totale dell'universo."
      },
      {
        question: "Qual è la galassia più vicina alla Via Lattea tra le galassie maggiori?",
        options: [
          "La galassia del Triangolo (M33)",
          "La galassia del Cigno",
          "La galassia di Andromeda (M31)",
          "La Grande Nube di Magellano"
        ],
        correctAnswer: 2,
        explanation: "La galassia di Andromeda (M31) è la galassia a spirale più vicina alla Via Lattea, a circa 2,5 milioni di anni luce. È la galassia più grande del Gruppo Locale e si sta avvicinando alla Via Lattea: tra circa 4,5 miliardi di anni le due galassie si fonderanno."
      }
    ],
    trueFalse: [
      {
        question: "L'universo osservabile contiene miliardi di galassie.",
        isTrue: true,
        explanation: "Si stima che l'universo osservabile contenga almeno 2 trilioni (2.000 miliardi) di galassie. Questa stima, basata su profondi campi ottici del telescopio Hubble, mostra che le galassie sono distribuiti in tutto l'universo osservabile."
      },
      {
        question: "Le galassie ellittiche sono generalmente ricche di gas e polveri e formano attivamente nuove stelle.",
        isTrue: false,
        explanation: "Le galassie ellittiche sono generalmente povere di gas e polveri interstellari e hanno quasi terminato la loro formazione stellare. Sono composte principalmente da stelle vecchie e appaiono giallastre o rossastre. Le galassie a spirale, al contrario, continuano a formare nuove stelle nei loro bracci."
      },
      {
        question: "La struttura a grande scala dell'universo, con filamenti di galassie e grandi vuoti, è guidata dalla materia oscura.",
        isTrue: true,
        explanation: "La struttura cosmica su grande scala — filamenti, muri e vuoti di galassie — si è formata seguendo la distribuzione della materia oscura. Le simulazioni al computer mostrano che senza materia oscura le galassie non si sarebbero aggregate nei pattern che osserviamo."
      },
      {
        question: "Le galassie si muovono isolate nell'universo e non interagiscono mai tra loro.",
        isTrue: false,
        explanation: "Le galassie interagiscono gravitazionalmente e si scontrano frequentemente su scale cosmologiche. Le fusioni galattiche sono eventi comuni nell'universo: due galassie che si avvicinano possono passare attraverso l'una e l'altra, mescolare le loro stelle e alla fine fondersi in una nuova galassia."
      },
      {
        question: "Un anno luce è la distanza che la luce percorre in un anno, pari a circa 9,46 trilioni di km.",
        isTrue: true,
        explanation: "Un anno luce è la distanza percorsa dalla luce nel vuoto in un anno: circa 9,461 × 10¹² km (circa 9,46 trilioni di km o 63.241 unità astronomiche). È l'unità di misura comunemente usata per le distanze interstellari e intergalattiche."
      }
    ]
  },

  'sci-67': {
    multipleChoice: [
      {
        question: "Quanti anni fa è avvenuto il Big Bang, secondo le stime scientifiche attuali?",
        options: [
          "Circa 4,6 miliardi di anni fa",
          "Circa 13,8 miliardi di anni fa",
          "Circa 6.000 anni fa",
          "Circa 100 miliardi di anni fa"
        ],
        correctAnswer: 1,
        explanation: "Secondo le stime scientifiche più accurate basate sulla Radiazione Cosmica di Fondo e sull'espansione dell'universo, il Big Bang è avvenuto circa 13,8 miliardi di anni fa. L'età del Sistema Solare è circa 4,6 miliardi di anni — molto più recente dell'universo stesso."
      },
      {
        question: "Qual è la principale prova osservativa del Big Bang scoperta accidentalmente nel 1965?",
        options: [
          "La presenza di buchi neri al centro delle galassie",
          "L'esistenza della materia oscura",
          "La Radiazione Cosmica di Fondo (CMB), un bagliore di microonde che permea tutto l'universo",
          "La velocità di rotazione delle galassie"
        ],
        correctAnswer: 2,
        explanation: "La Radiazione Cosmica di Fondo (CMB) è considerata la prova più forte del Big Bang. Scoperta accidentalmente nel 1965 da Penzias e Wilson, è il 'bagliore' termico rimasto dal momento in cui l'universo era caldo e denso, circa 380.000 anni dopo il Big Bang. Permea uniformemente tutto l'universo."
      },
      {
        question: "Cosa dimostrò Edwin Hubble nel 1929, fornendo una prova fondamentale dell'espansione dell'universo?",
        options: [
          "Che esistono miliardi di galassie nell'universo",
          "Che le galassie si allontanano da noi con velocità proporzionali alla loro distanza (legge di Hubble)",
          "Che il centro dell'universo è la Via Lattea",
          "Che le galassie ruotano intorno a un punto fisso"
        ],
        correctAnswer: 1,
        explanation: "Hubble scoprì che le galassie si allontanano da noi con velocità proporzionali alla loro distanza (V = H₀ × d, legge di Hubble). Questo implica che l'universo si sta espandendo: proiettando indietro nel tempo questa espansione, tutte le galassie si trovavano una volta in uno stesso punto — il Big Bang."
      },
      {
        question: "Cosa è l'energia oscura?",
        options: [
          "L'energia prodotta dai buchi neri quando assorbono materia",
          "Una forma di energia misteriosa che permea tutto l'universo e ne causa l'espansione accelerata",
          "L'energia liberata durante le esplosioni di supernova",
          "La radiazione emessa dalla materia oscura"
        ],
        correctAnswer: 1,
        explanation: "L'energia oscura è una forma di energia misteriosa, distribuita uniformemente nell'universo, che causa l'accelerazione dell'espansione cosmica scoperta nel 1998. Costituisce circa il 68% del contenuto energetico totale dell'universo. La sua natura è uno dei grandi misteri della cosmologia moderna."
      },
      {
        question: "Durante la nucleosintesi primordiale (nei primi 3 minuti dopo il Big Bang), quali elementi si sono formati?",
        options: [
          "Tutti gli elementi della tavola periodica",
          "Solo idrogeno",
          "Principalmente idrogeno ed elio, con tracce di litio",
          "Ferro, nichel e carbonio in abbondanza"
        ],
        correctAnswer: 2,
        explanation: "Nei primi 3 minuti dopo il Big Bang, quando l'universo era abbastanza caldo per la fusione nucleare, si formarono i nuclei di idrogeno (protoni), elio-4 (circa il 25% della massa barionica), elio-3, deuterio e tracce di litio. Tutti gli elementi più pesanti si sono formati successivamente nelle stelle."
      }
    ],
    trueFalse: [
      {
        question: "Il Big Bang è stato un'esplosione che è avvenuta in un punto specifico dello spazio.",
        isTrue: false,
        explanation: "Il Big Bang non è stata un'esplosione in un punto dello spazio. È stata l'espansione dello spazio stesso da uno stato di densità e temperatura estremamente elevate. Non c'era un 'prima' né un 'luogo' del Big Bang: lo spazio, il tempo, la materia e l'energia hanno avuto origine tutti insieme."
      },
      {
        question: "L'universo si sta espandendo e questa espansione è in accelerazione.",
        isTrue: true,
        explanation: "L'universo non solo si sta espandendo, ma questa espansione sta accelerando. Questo fu scoperto nel 1998 osservando supernovae lontane, una scoperta che valse il Premio Nobel nel 2011. L'accelerazione è attribuita all'energia oscura, la cui natura rimane misteriosa."
      },
      {
        question: "Il periodo di inflazione cosmica si riferisce a un periodo di espansione molto rapida dell'universo nei primissimi istanti dopo il Big Bang.",
        isTrue: true,
        explanation: "La teoria dell'inflazione cosmica propone che l'universo abbia subito un periodo di espansione esponenzialmente rapida entro i primissimi 10⁻³² secondi dopo il Big Bang. L'inflazione spiegherebbe la piattezza dell'universo, l'uniformità della CMB e l'assenza di monopoli magnetici."
      },
      {
        question: "Gli elementi pesanti come oro e ferro si sono formati durante il Big Bang.",
        isTrue: false,
        explanation: "Durante il Big Bang si formarono solo gli elementi più leggeri: idrogeno, elio e tracce di litio. Gli elementi pesanti come carbonio, ossigeno e ferro si sono formati attraverso la nucleosintesi stellare (all'interno delle stelle) e le esplosioni di supernova miliardi di anni dopo il Big Bang."
      },
      {
        question: "L'universo osservabile ha un raggio di circa 46 miliardi di anni luce, nonostante abbia solo 13,8 miliardi di anni.",
        isTrue: true,
        explanation: "Il raggio dell'universo osservabile è circa 46 miliardi di anni luce, più grande di quanto ci si aspetterebbe dall'età dell'universo (13,8 miliardi di anni luce), perché lo spazio si è espanso mentre la luce viaggiava verso di noi. Le regioni più remote che possiamo vedere ora si trovano a quella distanza a causa dell'espansione."
      }
    ]
  },

  'sci-68': {
    multipleChoice: [
      {
        question: "Chi è stato il primo essere umano a viaggiare nello spazio?",
        options: [
          "Neil Armstrong",
          "Buzz Aldrin",
          "Yuri Gagarin",
          "Alan Shepard"
        ],
        correctAnswer: 2,
        explanation: "Yuri Gagarin, cosmonauta sovietico, è stato il primo essere umano a viaggiare nello spazio il 12 aprile 1961, compiendo un'orbita completa attorno alla Terra a bordo della capsula Vostok 1. Il suo volo durò 108 minuti e lo rese un eroe internazionale."
      },
      {
        question: "In quale anno gli astronauti dell'Apollo 11 posarono per la prima volta piede sulla Luna?",
        options: [
          "1961",
          "1965",
          "1969",
          "1972"
        ],
        correctAnswer: 2,
        explanation: "Il 20 luglio 1969, Neil Armstrong e Buzz Aldrin dell'Apollo 11 posarono per la prima volta piede sulla Luna. Armstrong pronunciò la famosa frase 'Un piccolo passo per un uomo, un grande balzo per l'umanità'. Michael Collins rimase in orbita lunare ad aspettarli."
      },
      {
        question: "Qual è la funzione principale della Stazione Spaziale Internazionale (ISS)?",
        options: [
          "Difendere la Terra dai meteoriti",
          "Servire come laboratorio scientifico orbitante per esperimenti in microgravità",
          "Essere una base di lancio per missioni verso Marte",
          "Monitorare i satelliti di comunicazione commerciali"
        ],
        correctAnswer: 1,
        explanation: "La ISS serve principalmente come laboratorio scientifico orbitante, dove astronauti di diverse nazioni conducono esperimenti in microgravità su biologia, fisica, astronomia e tecnologia. Ospita astronauti in modo ininterrotto dal novembre 2000 ed è un simbolo di cooperazione internazionale."
      },
      {
        question: "Le sonde Voyager 1 e 2, lanciate nel 1977, hanno raggiunto quale regione dello spazio?",
        options: [
          "L'orbita di Plutone",
          "La Fascia di Kuiper",
          "Lo spazio interstellare, oltre l'eliosfera",
          "Il sistema stellare di Alpha Centauri"
        ],
        correctAnswer: 2,
        explanation: "Le sonde Voyager 1 e 2 hanno attraversato l'eliopausa (il confine dell'influenza del Sole) ed sono entrate nello spazio interstellare — Voyager 1 nel 2012 e Voyager 2 nel 2018. Sono gli oggetti costruiti dall'uomo che si trovano più lontano dalla Terra."
      },
      {
        question: "Qual è la principale innovazione di SpaceX che ha ridotto i costi dell'accesso allo spazio?",
        options: [
          "L'uso di carburante nucleare per i razzi",
          "Il lancio di satelliti in formazione (costellazioni)",
          "I razzi riutilizzabili: il primo stadio atterra autonomamente dopo il lancio e viene riusato",
          "L'utilizzo di motori ionici per i voli in orbita bassa"
        ],
        correctAnswer: 2,
        explanation: "SpaceX ha rivoluzionato l'industria spaziale con i razzi riutilizzabili (Falcon 9 e Falcon Heavy): il primo stadio del razzo, invece di essere abbandonato in mare, esegue una manovra controllata e atterra autonomamente su una piattaforma. Questo ha ridotto drasticamente i costi per kg di payload in orbita."
      }
    ],
    trueFalse: [
      {
        question: "Lo Sputnik 1, il primo satellite artificiale, fu lanciato dagli Stati Uniti nel 1957.",
        isTrue: false,
        explanation: "Lo Sputnik 1 fu lanciato dall'Unione Sovietica il 4 ottobre 1957, non dagli Stati Uniti. Fu il primo satellite artificiale della storia e diede il via alla corsa allo spazio tra USA e URSS. La sua riuscita sorprese il mondo e spinse gli USA a creare la NASA nel 1958."
      },
      {
        question: "Il telescopio spaziale Hubble ha rivoluzionato l'astronomia fornendo immagini dell'universo senza la distorsione dell'atmosfera terrestre.",
        isTrue: true,
        explanation: "Il telescopio spaziale Hubble, lanciato nel 1990, ha prodotto alcune delle immagini più profonde e dettagliate dell'universo. Operando sopra l'atmosfera terrestre, evita le distorsioni che questa causa alle osservazioni da terra, permettendo di osservare galassie a miliardi di anni luce."
      },
      {
        question: "I rover Curiosity e Perseverance esplorano la superficie di Venere alla ricerca di forme di vita.",
        isTrue: false,
        explanation: "I rover Curiosity (dal 2012) e Perseverance (dal 2021) esplorano la superficie di Marte, non di Venere. La ricerca si concentra su tracce di vita passata e possibili siti abitabili. Venere, con la sua superficie a 465°C e la pressione atmosferica 90 volte quella terrestre, non è attualmente esplorata da rover."
      },
      {
        question: "Il programma Artemis della NASA mira a riportare astronauti sulla Luna, incluse le prime astronaute della storia.",
        isTrue: true,
        explanation: "Il programma Artemis della NASA ha l'obiettivo di riportare astronauti sulla Luna, inclusa la prima donna e la prima persona di colore a camminare sul suolo lunare. Il nome è un riferimento alla dea greca della Luna, gemella di Apollo."
      },
      {
        question: "I veicoli spaziali con equipaggio possono raggiungere Marte in pochi giorni con la tecnologia attuale.",
        isTrue: false,
        explanation: "Con la tecnologia propulsiva attuale, un viaggio con equipaggio verso Marte richiederebbe circa 6-9 mesi, a seconda dell'allineamento orbitale tra Terra e Marte. La distanza varia da 56 a 401 milioni di km. Questa durata crea sfide significative per la salute degli astronauti (radiazioni, microgravità, isolamento)."
      }
    ]
  },

  'sci-69': {
    multipleChoice: [
      {
        question: "Cosa sono gli OGM (Organismi Geneticamente Modificati)?",
        options: [
          "Organismi prodotti da mutazioni spontanee in natura",
          "Organismi il cui patrimonio genetico è stato modificato intenzionalmente con tecniche di ingegneria genetica",
          "Organismi cresciuti in laboratorio senza modifiche genetiche",
          "Animali ottenuti tramite ibridazione tradizionale"
        ],
        correctAnswer: 1,
        explanation: "Gli OGM sono organismi il cui DNA è stato modificato intenzionalmente attraverso tecniche di ingegneria genetica, inserendo, eliminando o modificando specifici geni. Includono piante resistenti a parassiti, batteri che producono insulina e animali da laboratorio con malattie umane."
      },
      {
        question: "Cos'è la tecnica CRISPR-Cas9?",
        options: [
          "Un metodo per clonare interi organismi",
          "Una tecnica di sequenziamento del DNA",
          "Un sistema di editing genomico di precisione che usa un RNA guida e un enzima per tagliare il DNA in punti specifici",
          "Una tecnica per produrre proteine ricombinanti nei batteri"
        ],
        correctAnswer: 2,
        explanation: "CRISPR-Cas9 è una tecnica di editing genomico rivoluzionaria sviluppata intorno al 2012. Un RNA guida porta l'enzima Cas9 in un punto preciso del DNA, dove effettua un taglio. La cellula ripara il taglio, permettendo di eliminare, correggere o inserire sequenze genetiche con precisione, costi ridotti e semplicità."
      },
      {
        question: "Come si produce insulina umana tramite biotecnologia?",
        options: [
          "Estraendo l'insulina dal sangue dei maiali e purificandola",
          "Sintetizzando chimicamente l'insulina in laboratorio",
          "Inserendo il gene dell'insulina umana in batteri che la producono in grandi quantità",
          "Coltivando cellule pancreatiche umane in bioreattori"
        ],
        correctAnswer: 2,
        explanation: "L'insulina umana prodotta biotecnologicamente si ottiene inserendo il gene dell'insulina umana nel DNA di batteri (Escherichia coli) o lieviti usando la tecnica del DNA ricombinante. I batteri, seguendo le istruzioni del gene, producono insulina umana in grandi quantità, che viene poi estratta e purificata."
      },
      {
        question: "Cosa sono gli enzimi di restrizione nel contesto dell'ingegneria genetica?",
        options: [
          "Enzimi che impediscono la duplicazione del DNA",
          "Proteine che tagliano il DNA in sequenze specifiche, usate come 'forbici molecolari'",
          "Enzimi che uniscono sequenze di DNA provenienti da organismi diversi",
          "Proteine che regolano l'espressione dei geni"
        ],
        correctAnswer: 1,
        explanation: "Gli enzimi di restrizione sono proteine batteriche che tagliano il DNA in punti specifici riconoscendo sequenze particolari di basi. Nella tecnologia del DNA ricombinante, vengono usati come 'forbici molecolari' per isolare specifici frammenti di DNA da un organismo e inserirli nel DNA di un altro."
      },
      {
        question: "Quale tecnica si usa per identificare individui da tracce biologiche (capelli, sangue) nelle indagini criminali?",
        options: [
          "La spettroscopia di massa",
          "Il profilo del DNA (impronta genetica) tramite PCR e analisi di microsatelliti",
          "La cromatografia",
          "La sequenziamento del genoma intero"
        ],
        correctAnswer: 1,
        explanation: "L'impronta genetica (profilo del DNA) usa la reazione a catena della polimerasi (PCR) per amplificare specifiche regioni del DNA dette microsatelliti, che variano tra individui. Il confronto dei profili da campioni biologici con quelli di sospettati permette identificazioni con alta probabilità."
      }
    ],
    trueFalse: [
      {
        question: "La fermentazione usata per produrre pane, vino e birra è una forma di biotecnologia.",
        isTrue: true,
        explanation: "La fermentazione è una forma antichissima di biotecnologia: sfrutta microrganismi (lieviti, batteri) per trasformare substrati organici. La produzione di pane (lievitazione), vino e birra (fermentazione alcolica) e yogurt (fermentazione lattica) sono esempi di biotecnologia usata dall'uomo da millenni."
      },
      {
        question: "CRISPR-Cas9 può essere usato solo sulle piante e non sugli animali o sugli esseri umani.",
        isTrue: false,
        explanation: "CRISPR-Cas9 può essere applicato praticamente a qualsiasi organismo: batteri, piante, animali e cellule umane. In medicina, viene studiata per correggere mutazioni genetiche che causano malattie come l'anemia falciforme e alcune immunodeficienze. L'editing di embrioni umani solleva importanti questioni etiche."
      },
      {
        question: "Il DNA ricombinante si ottiene combinando frammenti di DNA di organismi diversi.",
        isTrue: true,
        explanation: "Il DNA ricombinante è DNA che contiene sequenze provenienti da più organismi. Si produce usando enzimi di restrizione per tagliare il DNA da organismi diversi e DNA ligasi per unire i frammenti. Questa tecnologia è alla base della produzione di proteine terapeutiche come insulina, ormone della crescita e vaccini."
      },
      {
        question: "Tutti i paesi del mondo permettono liberamente la coltivazione e la vendita di OGM.",
        isTrue: false,
        explanation: "La regolamentazione degli OGM varia enormemente tra i paesi. Negli USA e in molti paesi americani gli OGM sono ampiamente coltivati e venduti. In Europa, la regolamentazione è molto più restrittiva: la coltivazione è quasi completamente vietata e l'etichettatura degli OGM è obbligatoria."
      },
      {
        question: "La biotecnologia è usata anche nella bonifica ambientale, usando microrganismi per degradare inquinanti.",
        isTrue: true,
        explanation: "La biorimediazione è l'uso di microrganismi (batteri, funghi) per degradare o neutralizzare inquinanti ambientali. Batteri capaci di degradare idrocarburi (come in caso di fuoriuscite di petrolio) o metalli pesanti vengono utilizzati per bonificare suoli e acque contaminate in modo più economico e rispettoso dell'ambiente."
      }
    ]
  },

  'sci-70': {
    multipleChoice: [
      {
        question: "Come si chiama la teoria scientifica che spiega l'origine della vita da composti chimici non biologici?",
        options: [
          "Panspermia",
          "Creazionismo",
          "Abiogenesi",
          "Evoluzione convergente"
        ],
        correctAnswer: 2,
        explanation: "L'abiogenesi è la teoria scientifica secondo cui la vita si è originata da composti chimici non biologici attraverso processi chimici e fisici. È distinta dalla generazione spontanea (rifiutata da Pasteur) e suggerisce che le molecole organiche complesse si siano formate gradualmente in determinate condizioni ambientali."
      },
      {
        question: "Cosa dimostrò l'esperimento di Miller e Urey del 1953?",
        options: [
          "Che la vita può generarsi spontaneamente dall'aria",
          "Che gli aminoacidi possono formarsi spontaneamente da gas semplici con apporti di energia",
          "Che il DNA si duplica correttamente in condizioni primordiali",
          "Che i batteri possono sopravvivere in condizioni di vuoto"
        ],
        correctAnswer: 1,
        explanation: "Miller e Urey dimostrarono nel 1953 che aminoacidi possono formarsi spontaneamente: fecero passare scariche elettriche (simulate come fulmini) attraverso una miscela di gas considerati presenti nell'atmosfera primitiva (metano, ammoniaca, idrogeno, vapor acqueo) e ottennero diversi aminoacidi organici."
      },
      {
        question: "Cosa propone la 'RNA World Hypothesis' sull'origine della vita?",
        options: [
          "Che la vita si è originata dal RNA spaziale trasportato dai meteoriti",
          "Che l'RNA, capace sia di conservare informazione genetica sia di catalizzare reazioni chimiche, è stato il primo precursore della vita",
          "Che il DNA è apparso prima dell'RNA nella storia della vita",
          "Che la vita si è sviluppata in ambienti ricchi di RNA inorganico"
        ],
        correctAnswer: 1,
        explanation: "L'RNA World Hypothesis propone che l'RNA sia stato il primo 'motore molecolare della vita': a differenza del DNA, l'RNA può sia conservare informazione genetica sia catalizzare reazioni chimiche (come un enzima). Le prime molecole di RNA autoreplicanti potrebbero essere state le prime forme di vita."
      },
      {
        question: "Dove si pensa che le prime molecole organiche complesse si siano formate secondo l'ipotesi delle sorgenti idrotermali?",
        options: [
          "Nella parte superiore dell'atmosfera per effetto delle radiazioni UV",
          "Nei laghi d'acqua dolce riscaldati dalla luce solare",
          "Nelle sorgenti idrotermali sottomarine, dove il calore e i minerali favorivano le reazioni chimiche",
          "Nei deserti asciutti dove la concentrazione di sali era elevata"
        ],
        correctAnswer: 2,
        explanation: "L'ipotesi delle sorgenti idrotermali (camini neri e bianchi sul fondo oceanico) propone che l'ambiente ideale per la chimica prebiotica fosse il fondo del mare primordiale: calore, gradienti chimici, superfici minerali catalitiche e abbondanza di composti chimici avrebbero favorito la formazione di molecole organiche complesse."
      },
      {
        question: "Qual è l'età approssimativa delle prime tracce di vita trovate nelle rocce fossili?",
        options: [
          "Circa 100 milioni di anni fa",
          "Circa 600 milioni di anni fa",
          "Circa 1 miliardo di anni fa",
          "Circa 3,5-3,8 miliardi di anni fa"
        ],
        correctAnswer: 3,
        explanation: "Le tracce fossili più antiche di vita risalgono a circa 3,5-3,8 miliardi di anni fa: microfossili di batteri primitivi trovati in rocce della Pilbara (Australia) e strutture stromatoliti. La Terra si è formata circa 4,5 miliardi di anni fa, quindi la vita è apparsa relativamente presto nella sua storia."
      }
    ],
    trueFalse: [
      {
        question: "La teoria della panspermia afferma che la vita si è originata sulla Terra da zero.",
        isTrue: false,
        explanation: "La panspermia è la teoria opposta: ipotizza che la vita (o i suoi precursori chimici) possa essere arrivata sulla Terra dallo spazio, trasportata da meteoriti, comete o polveri interstellari. Non esclude l'abiogenesi ma sposta il problema dell'origine della vita su altri corpi celesti."
      },
      {
        question: "I cianobatteri, tra i primi organismi fotosintetici, hanno contribuito a trasformare l'atmosfera terrestre primitiva introducendo ossigeno.",
        isTrue: true,
        explanation: "I cianobatteri (circa 2,7 miliardi di anni fa) sono stati i primi organismi a compiere la fotosintesi ossigenica, rilasciando ossigeno come prodotto di scarto. L'accumulo di ossigeno in atmosfera — il 'Grande Evento di Ossidazione' circa 2,4 miliardi di anni fa — trasformò radicalmente l'atmosfera terrestre e aprì la strada alla vita aerobica."
      },
      {
        question: "L'esperimento di Pasteur nel XIX secolo dimostrò che la generazione spontanea di organismi complessi avviene continuamente.",
        isTrue: false,
        explanation: "Louis Pasteur, con i suoi esperimenti con matracci a collo di cigno (1859-1861), dimostrò l'esatto contrario: la generazione spontanea non avviene. I brodi sterili non si contaminano finché non sono esposti all'aria (e quindi ai microrganismi presenti nell'aria), confutando definitivamente la teoria della generazione spontanea."
      },
      {
        question: "Gli stromatoliti sono strutture create da comunità di cianobatteri e rappresentano alcune delle prove più antiche di vita sulla Terra.",
        isTrue: true,
        explanation: "Gli stromatoliti sono strutture rocciose create dall'attività di comunità microbiche (principalmente cianobatteri) che intrappolano sedimenti. I fossili di stromatoliti più antichi risalgono a circa 3,5 miliardi di anni fa in Australia, e alcuni stromatoliti viventi esistono ancora oggi in luoghi come la baia di Shark Bay in Australia."
      },
      {
        question: "La comparsa della fotosintesi sulla Terra è avvenuta dopo la formazione del nucleo cellulare (cellule eucariotiche).",
        isTrue: false,
        explanation: "La fotosintesi è avvenuta molto prima della comparsa delle cellule eucariotiche. I cianobatteri (cellule procariotiche, senza nucleo) sono stati i primi organismi fotosintetici, circa 2,7 miliardi di anni fa. Le cellule eucariotiche si sono evolute molto dopo, circa 1,5-2 miliardi di anni fa, probabilmente inglobando simbioticamente cianobatteri (che divennero i cloroplasti)."
      }
    ]
  }
};

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
const raw = fs.readFileSync(FILE, 'utf8');
const data = JSON.parse(raw);

let updated = 0;

for (const topic of data.topics) {
  if (!quizData[topic.id]) continue;

  // Skip if already has data
  if (
    Array.isArray(topic.quiz?.multipleChoice) &&
    topic.quiz.multipleChoice.length > 0
  ) {
    console.log(`Skipping ${topic.id} — already has quiz data`);
    continue;
  }

  topic.quiz = quizData[topic.id];
  console.log(`Updated ${topic.id}: ${topic.title}`);
  updated++;
}

console.log(`\nTotal topics updated: ${updated}`);

// Atomic write via temp file
const tmp = FILE + '.tmp';
fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
fs.renameSync(tmp, FILE);

console.log('File written successfully.');
