#!/usr/bin/env python3
import json

QUIZZES = {
    "sci-31": {
        "multipleChoice": [
            {
                "question": "Qual è il livello di organizzazione più elementare del corpo umano?",
                "options": ["Tessuto", "Cellula", "Organo", "Molecola"],
                "correctAnswer": 3,
                "explanation": "Il livello più elementare è quello chimico, composto da atomi e molecole come proteine, lipidi e acidi nucleici."
            },
            {
                "question": "Quante cellule compone circa il corpo umano adulto?",
                "options": ["37 milioni", "37 miliardi", "37 trilioni", "370 miliardi"],
                "correctAnswer": 2,
                "explanation": "Il corpo umano è composto da circa 37 trilioni di cellule, ciascuna con struttura e funzione specifiche."
            },
            {
                "question": "Quale tipo di tessuto trasmette i segnali elettrici nel corpo?",
                "options": ["Tessuto epiteliale", "Tessuto connettivo", "Tessuto muscolare", "Tessuto nervoso"],
                "correctAnswer": 3,
                "explanation": "Il tessuto nervoso è specializzato nella trasmissione di segnali elettrici all'interno del corpo."
            },
            {
                "question": "Come si chiama l'insieme di organi che cooperano per svolgere funzioni fisiologiche più ampie?",
                "options": ["Tessuto", "Organo", "Sistema o apparato", "Cellula specializzata"],
                "correctAnswer": 2,
                "explanation": "Gli organi si coordinano nei sistemi (o apparati), insiemi di organi che cooperano per funzioni fisiologiche più ampie."
            },
            {
                "question": "Quale tessuto riveste le superfici del corpo e degli organi?",
                "options": ["Tessuto connettivo", "Tessuto muscolare", "Tessuto nervoso", "Tessuto epiteliale"],
                "correctAnswer": 3,
                "explanation": "Il tessuto epiteliale riveste le superfici esterne e interne del corpo, formando la pelle e il rivestimento degli organi."
            }
        ],
        "trueFalse": [
            {
                "question": "Le cellule sono l'unità fondamentale della vita nel corpo umano.",
                "isTrue": True,
                "explanation": "Corretto: le cellule rappresentano le unità fondamentali della vita; tutti gli esseri viventi sono composti da cellule."
            },
            {
                "question": "Il tessuto connettivo è responsabile del movimento del corpo.",
                "isTrue": False,
                "explanation": "Falso: il tessuto muscolare è responsabile del movimento. Il tessuto connettivo supporta e collega le strutture."
            },
            {
                "question": "I sistemi del corpo umano lavorano in modo completamente indipendente l'uno dall'altro.",
                "isTrue": False,
                "explanation": "Falso: tutti i sistemi sono costantemente in comunicazione e interdipendenti, garantendo l'omeostasi dell'organismo."
            },
            {
                "question": "Il cuore, i polmoni e il cervello sono esempi di organi.",
                "isTrue": True,
                "explanation": "Corretto: questi sono tutti esempi di organi, strutture con forme e funzioni ben definite composte da più tipi di tessuto."
            },
            {
                "question": "Il tessuto connettivo è il tipo di tessuto che trasmette impulsi nervosi.",
                "isTrue": False,
                "explanation": "Falso: gli impulsi nervosi sono trasmessi dal tessuto nervoso. Il tessuto connettivo ha funzioni di sostegno e collegamento."
            }
        ]
    },
    "sci-32": {
        "multipleChoice": [
            {
                "question": "Da quante ossa è composto lo scheletro adulto?",
                "options": ["180", "200", "206", "212"],
                "correctAnswer": 2,
                "explanation": "Lo scheletro adulto è composto da 206 ossa, suddivise in ossa lunghe, corte, piatte e irregolari."
            },
            {
                "question": "Quale proteina, insieme alla miosina, è responsabile della contrazione muscolare?",
                "options": ["Collagene", "Actina", "Cheratina", "Elastina"],
                "correctAnswer": 1,
                "explanation": "Le proteine actina e miosina scorrono l'una sull'altra durante la contrazione, accorciando la fibra muscolare."
            },
            {
                "question": "Come si chiamano le strutture che collegano i muscoli alle ossa?",
                "options": ["Legamenti", "Cartilagini", "Tendini", "Fascie"],
                "correctAnswer": 2,
                "explanation": "I tendini sono strutture fibrose resistenti e poco elastiche che collegano i muscoli alle ossa."
            },
            {
                "question": "Quale tipo di muscolo forma il cuore e lavora in modo involontario?",
                "options": ["Muscolo liscio", "Muscolo striato scheletrico", "Muscolo cardiaco", "Muscolo fascicolato"],
                "correctAnswer": 2,
                "explanation": "Il muscolo cardiaco è un tipo speciale di muscolo striato che forma il cuore e lavora in modo automatico e involontario."
            },
            {
                "question": "Dove si trova il midollo osseo e qual è la sua funzione principale?",
                "options": [
                    "Nella cartilagine articolare; riduce l'attrito",
                    "All'interno delle ossa; produce le cellule del sangue",
                    "Nei tendini; trasmette la forza muscolare",
                    "Nei legamenti; stabilizza le articolazioni"
                ],
                "correctAnswer": 1,
                "explanation": "Il midollo osseo si trova all'interno delle ossa ed è responsabile della produzione delle cellule del sangue."
            }
        ],
        "trueFalse": [
            {
                "question": "I muscoli scheletrici rappresentano circa il 40% del peso corporeo.",
                "isTrue": True,
                "explanation": "Corretto: il sistema muscolare è composto da circa 600 muscoli che rappresentano circa il 40% del peso corporeo."
            },
            {
                "question": "Le ossa sono strutture inerti e non contengono vasi sanguigni.",
                "isTrue": False,
                "explanation": "Falso: le ossa sono tessuti vivi, continuamente rimodellati e attraversati da vasi sanguigni e nervi."
            },
            {
                "question": "I legamenti collegano le ossa tra loro nelle articolazioni.",
                "isTrue": True,
                "explanation": "Corretto: i legamenti collegano le ossa tra loro nelle articolazioni mobili, garantendo stabilità."
            },
            {
                "question": "I muscoli lisci sono controllati volontariamente dal sistema nervoso.",
                "isTrue": False,
                "explanation": "Falso: i muscoli lisci sono a controllo involontario; si trovano nelle pareti degli organi interni come stomaco e intestino."
            },
            {
                "question": "La contrazione muscolare richiede energia sotto forma di ATP.",
                "isTrue": True,
                "explanation": "Corretto: il meccanismo di scorrimento dei filamenti di actina e miosina richiede energia sotto forma di ATP."
            }
        ]
    },
    "sci-33": {
        "multipleChoice": [
            {
                "question": "Qual è l'unità funzionale del sistema nervoso?",
                "options": ["Sinapsi", "Neurone", "Assone", "Dendrite"],
                "correctAnswer": 1,
                "explanation": "Il neurone è l'unità funzionale del sistema nervoso, specializzato nella trasmissione di segnali elettrici."
            },
            {
                "question": "Quale parte del cervello coordina i movimenti e l'equilibrio?",
                "options": ["Corteccia cerebrale", "Tronco encefalico", "Cervelletto", "Ipotalamo"],
                "correctAnswer": 2,
                "explanation": "Il cervelletto coordina i movimenti e l'equilibrio, ricevendo informazioni dai muscoli e dai sensi."
            },
            {
                "question": "Come si chiama la zona di comunicazione tra due neuroni?",
                "options": ["Assone", "Sinapsi", "Dendrite", "Guaina mielinica"],
                "correctAnswer": 1,
                "explanation": "La sinapsi è la zona di comunicazione tra neuroni: il neurone presinaptico rilascia neurotrasmettitori che si legano al neurone postsinaptico."
            },
            {
                "question": "Quale sistema nervoso controlla volontariamente i muscoli scheletrici?",
                "options": ["Sistema nervoso autonomo", "Sistema nervoso simpatico", "Sistema nervoso parasimpatico", "Sistema nervoso somatico"],
                "correctAnswer": 3,
                "explanation": "Il sistema nervoso somatico, parte del sistema nervoso periferico, controlla volontariamente i muscoli scheletrici e trasmette le sensazioni."
            },
            {
                "question": "Quale risposta attiva il sistema nervoso simpatico?",
                "options": [
                    "Riposa e digerisci",
                    "Combatti o fuggi",
                    "Sonno profondo",
                    "Rallentamento cardiaco"
                ],
                "correctAnswer": 1,
                "explanation": "Il sistema nervoso simpatico attiva l'organismo in situazioni di stress o pericolo, detto risposta 'combatti o fuggi'."
            }
        ],
        "trueFalse": [
            {
                "question": "Il midollo spinale è responsabile dei riflessi spinali.",
                "isTrue": True,
                "explanation": "Corretto: il midollo spinale non solo trasmette segnali tra cervello e corpo, ma è anche responsabile dei riflessi spinali."
            },
            {
                "question": "I dendriti di un neurone trasmettono il segnale verso le altre cellule.",
                "isTrue": False,
                "explanation": "Falso: i dendriti ricevono segnali da altri neuroni; è l'assone che trasmette il segnale verso altre cellule."
            },
            {
                "question": "Il sistema nervoso centrale comprende l'encefalo e il midollo spinale.",
                "isTrue": True,
                "explanation": "Corretto: il sistema nervoso centrale (SNC) è composto dall'encefalo (cervello, cervelletto e tronco encefalico) e dal midollo spinale."
            },
            {
                "question": "Il sistema nervoso parasimpatico è responsabile della risposta 'combatti o fuggi'.",
                "isTrue": False,
                "explanation": "Falso: il sistema parasimpatico favorisce il riposo e la digestione. È il sistema simpatico quello che attiva la risposta 'combatti o fuggi'."
            },
            {
                "question": "La guaina mielinica accelera la trasmissione degli impulsi nervosi.",
                "isTrue": True,
                "explanation": "Corretto: la guaina mielinica isola l'assone e permette la conduzione saltatoria del segnale, aumentandone notevolmente la velocità."
            }
        ]
    },
    "sci-34": {
        "multipleChoice": [
            {
                "question": "Quale ghiandola è considerata la 'ghiandola maestra' perché regola molte altre ghiandole?",
                "options": ["Tiroide", "Pancreas", "Ipofisi", "Ghiandola surrenale"],
                "correctAnswer": 2,
                "explanation": "L'ipofisi (ghiandola pituitaria), situata alla base del cervello, è la 'ghiandola maestra' perché regola molte altre ghiandole attraverso i suoi ormoni."
            },
            {
                "question": "Quale ormone viene prodotto dal pancreas per abbassare la glicemia dopo un pasto?",
                "options": ["Glucagone", "Adrenalina", "Cortisolo", "Insulina"],
                "correctAnswer": 3,
                "explanation": "L'insulina, prodotta dal pancreas, favorisce l'assorbimento del glucosio nelle cellule, abbassando la glicemia dopo un pasto."
            },
            {
                "question": "Quale meccanismo garantisce il mantenimento di livelli ormonali stabili nel sangue?",
                "options": ["Feedback positivo", "Feedback negativo", "Cascata ormonale", "Amplificazione enzimatica"],
                "correctAnswer": 1,
                "explanation": "Il feedback negativo è il meccanismo che inibisce la produzione di un ormone quando la sua concentrazione nel sangue supera un certo livello."
            },
            {
                "question": "Quale ghiandola produce l'adrenalina in risposta allo stress?",
                "options": ["Tiroide", "Ipotalamo", "Pancreas", "Ghiandola surrenale"],
                "correctAnswer": 3,
                "explanation": "Le ghiandole surrenali, poste sopra i reni, producono adrenalina in risposta allo stress, preparando il corpo a reagire rapidamente."
            },
            {
                "question": "Gli ormoni tiroidei (T3 e T4) regolano principalmente quale funzione?",
                "options": ["La glicemia", "Il metabolismo", "La pressione arteriosa", "La produzione di globuli rossi"],
                "correctAnswer": 1,
                "explanation": "Gli ormoni tiroidei T3 e T4, prodotti dalla tiroide, regolano il metabolismo basale dell'organismo."
            }
        ],
        "trueFalse": [
            {
                "question": "Gli ormoni sono trasportati direttamente nel sangue fino alle cellule bersaglio.",
                "isTrue": True,
                "explanation": "Corretto: le ghiandole endocrine rilasciano gli ormoni direttamente nel sangue, che li trasporta alle cellule bersaglio dotate di recettori specifici."
            },
            {
                "question": "Ogni ormone agisce su tutte le cellule del corpo senza distinzione.",
                "isTrue": False,
                "explanation": "Falso: ogni ormone agisce solo sulle cellule dotate di recettori specifici, garantendo una comunicazione selettiva e precisa."
            },
            {
                "question": "Il glucagone stimola la liberazione di glucosio dal fegato quando la glicemia scende.",
                "isTrue": True,
                "explanation": "Corretto: quando la glicemia si abbassa, il pancreas rilascia glucagone, che stimola il fegato a liberare glucosio nel sangue."
            },
            {
                "question": "Il sistema endocrino agisce più rapidamente del sistema nervoso.",
                "isTrue": False,
                "explanation": "Falso: il sistema endocrino agisce in modo più lento e duraturo rispetto al sistema nervoso, che trasmette segnali quasi istantaneamente."
            },
            {
                "question": "Le gonadi producono ormoni sessuali come estrogeni e testosterone.",
                "isTrue": True,
                "explanation": "Corretto: le gonadi (ovaie e testicoli) producono gli ormoni sessuali: estrogeni, progesterone (ovaie) e testosterone (testicoli)."
            }
        ]
    },
    "sci-35": {
        "multipleChoice": [
            {
                "question": "Quante camere ha il cuore umano?",
                "options": ["Due", "Tre", "Quattro", "Sei"],
                "correctAnswer": 2,
                "explanation": "Il cuore è diviso in quattro camere: atrio destro e sinistro (in alto) e ventricolo destro e sinistro (in basso)."
            },
            {
                "question": "Come si chiama la circolazione che porta il sangue dai polmoni al cuore e da lì a tutto il corpo?",
                "options": [
                    "Piccola circolazione",
                    "Circolazione portale",
                    "Grande circolazione",
                    "Circolazione linfatica"
                ],
                "correctAnswer": 2,
                "explanation": "La circolazione sistemica (o grande circolazione) trasporta il sangue ossigenato dal cuore sinistro a tutto il corpo e ritorna al cuore destro."
            },
            {
                "question": "Qual è il valore normale della pressione arteriosa in un adulto sano?",
                "options": ["80/40 mmHg", "100/60 mmHg", "120/80 mmHg", "160/100 mmHg"],
                "correctAnswer": 2,
                "explanation": "Il valore normale della pressione arteriosa è circa 120/80 mmHg, dove 120 è la pressione sistolica e 80 quella diastolica."
            },
            {
                "question": "Attraverso quali vasi sanguigni avvengono gli scambi di ossigeno e nutrienti con i tessuti?",
                "options": ["Arterie", "Vene", "Capillari", "Vasi linfatici"],
                "correctAnswer": 2,
                "explanation": "I capillari sono vasi microscopici con pareti sottilissime attraverso cui avvengono gli scambi di ossigeno, nutrienti e rifiuti tra sangue e cellule."
            },
            {
                "question": "Cosa indica la sistole nel ciclo cardiaco?",
                "options": [
                    "Il rilassamento del cuore",
                    "Il riempimento del cuore con il sangue",
                    "La contrazione del muscolo cardiaco che espelle il sangue",
                    "L'apertura delle valvole venose"
                ],
                "correctAnswer": 2,
                "explanation": "La sistole è la fase di contrazione del muscolo cardiaco che espelle il sangue verso i polmoni e il corpo."
            }
        ],
        "trueFalse": [
            {
                "question": "Le arterie trasportano sempre sangue ricco di ossigeno.",
                "isTrue": False,
                "explanation": "Falso: le arterie polmonari trasportano sangue povero di ossigeno dal cuore destro ai polmoni. Per convenzione, arterie = sangue in uscita dal cuore."
            },
            {
                "question": "Le vene sono dotate di valvole per impedire il reflusso del sangue.",
                "isTrue": True,
                "explanation": "Corretto: le vene hanno valvole che impediscono il sangue di scorrere all'indietro, essenziale per il ritorno venoso contro la forza di gravità."
            },
            {
                "question": "Il cuore è situato esclusivamente nella parte destra del torace.",
                "isTrue": False,
                "explanation": "Falso: il cuore è situato nel mediastino (cavità centrale del torace) ed è leggermente spostato a sinistra."
            },
            {
                "question": "Durante l'attività fisica, il cuore può superare i 180 battiti al minuto.",
                "isTrue": True,
                "explanation": "Corretto: mentre a riposo il cuore batte 60-80 volte al minuto, durante l'attività fisica intensa può superare i 180 battiti al minuto."
            },
            {
                "question": "Il lato sinistro del cuore riceve sangue dai polmoni e lo pompa in tutto il corpo.",
                "isTrue": True,
                "explanation": "Corretto: il lato sinistro riceve il sangue ossigenato dai polmoni e lo pompa in tutto il corpo attraverso la grande circolazione."
            }
        ]
    },
    "sci-36": {
        "multipleChoice": [
            {
                "question": "Quale componente del sangue trasporta l'ossigeno dai polmoni ai tessuti?",
                "options": ["Plasma", "Piastrine", "Globuli bianchi", "Globuli rossi (eritrociti)"],
                "correctAnswer": 3,
                "explanation": "I globuli rossi (eritrociti) contengono l'emoglobina, una proteina che trasporta l'ossigeno dai polmoni ai tessuti."
            },
            {
                "question": "Qual è il volume totale di sangue in un adulto?",
                "options": ["1-2 litri", "4,5-6 litri", "8-10 litri", "2-3 litri"],
                "correctAnswer": 1,
                "explanation": "Il volume totale di sangue in un adulto è di circa 4,5-6 litri, variando in base al peso e all'altezza della persona."
            },
            {
                "question": "Quale proteina forma la rete che consolida il coagulo durante la coagulazione?",
                "options": ["Albumina", "Emoglobina", "Fibrina", "Trombina"],
                "correctAnswer": 2,
                "explanation": "La fibrina è la proteina che forma una rete nel sito della lesione vascolare, consolidando il coagulo di piastrine."
            },
            {
                "question": "Quale organo del sistema linfatico è coinvolto nella maturazione dei linfociti T?",
                "options": ["Milza", "Linfonodi", "Timo", "Midollo osseo"],
                "correctAnswer": 2,
                "explanation": "Il timo è l'organo dove maturano i linfociti T, cellule fondamentali per l'immunità adattiva."
            },
            {
                "question": "Cosa determina i gruppi sanguigni A, B, AB, 0?",
                "options": [
                    "Il numero di globuli bianchi presenti",
                    "La presenza di antigeni specifici sulla superficie dei globuli rossi",
                    "La quantità di piastrine nel sangue",
                    "Il pH del plasma"
                ],
                "correctAnswer": 1,
                "explanation": "I gruppi sanguigni dipendono dalla presenza di antigeni specifici (antigeni A, B o assenza) sulla superficie dei globuli rossi."
            }
        ],
        "trueFalse": [
            {
                "question": "Il plasma costituisce circa il 55% del volume totale del sangue.",
                "isTrue": True,
                "explanation": "Corretto: il plasma rappresenta circa il 55% del volume del sangue; è la parte liquida che contiene proteine, ormoni, nutrienti e prodotti di scarto."
            },
            {
                "question": "Le piastrine sono cellule complete con nucleo che producono anticorpi.",
                "isTrue": False,
                "explanation": "Falso: le piastrine sono frammenti cellulari senza nucleo; il loro ruolo è la coagulazione del sangue, non la produzione di anticorpi."
            },
            {
                "question": "I vasi linfatici drenano i liquidi in eccesso dai tessuti e li restituiscono al circolo venoso.",
                "isTrue": True,
                "explanation": "Corretto: i vasi linfatici raccolgono la linfa (liquido interstiziale in eccesso) dai tessuti e la restituiscono al sistema venoso."
            },
            {
                "question": "I globuli rossi sono le cellule meno numerose nel sangue.",
                "isTrue": False,
                "explanation": "Falso: i globuli rossi sono le cellule più numerose del sangue, con circa 5 milioni per millimetro cubo."
            },
            {
                "question": "Il fattore Rh è un antigene presente sulla superficie dei globuli rossi.",
                "isTrue": True,
                "explanation": "Corretto: il fattore Rh è un antigene eritrocitario importante; le persone Rh+ lo possiedono, quelle Rh- no."
            }
        ]
    },
    "sci-37": {
        "multipleChoice": [
            {
                "question": "Dove avvengono gli scambi gassosi tra aria e sangue nel sistema respiratorio?",
                "options": ["Trachea", "Bronchi", "Bronchioli", "Alveoli"],
                "correctAnswer": 3,
                "explanation": "Gli alveoli sono piccole sacche d'aria con pareti sottilissime dove l'ossigeno diffonde nell'ematosi e la CO2 viene rilasciata."
            },
            {
                "question": "Quale muscolo è il principale responsabile della respirazione?",
                "options": ["Muscoli intercostali", "Diaframma", "Muscoli addominali", "Grande pettorale"],
                "correctAnswer": 1,
                "explanation": "Il diaframma, un muscolo piatto che separa torace e addome, è il principale muscolo respiratorio: si contrae durante l'inspirazione."
            },
            {
                "question": "Quale struttura contiene le corde vocali?",
                "options": ["Faringe", "Trachea", "Laringe", "Bronchi"],
                "correctAnswer": 2,
                "explanation": "La laringe contiene le corde vocali ed è situata tra la faringe e la trachea, nella parte superiore del collo."
            },
            {
                "question": "Qual è la superficie totale approssimativa degli alveoli polmonari?",
                "options": ["10-20 m²", "30-50 m²", "70-100 m²", "150-200 m²"],
                "correctAnswer": 2,
                "explanation": "La superficie totale degli alveoli è enorma, pari a circa 70-100 m², garantendo scambi gassosi molto efficienti."
            },
            {
                "question": "Quante volte al minuto respira un adulto in condizioni normali?",
                "options": ["5-8 volte", "12-20 volte", "25-30 volte", "35-40 volte"],
                "correctAnswer": 1,
                "explanation": "In condizioni normali, un adulto respira 12-20 volte al minuto; questa frequenza è controllata dal tronco encefalico."
            }
        ],
        "trueFalse": [
            {
                "question": "Il naso filtra, riscalda e umidifica l'aria prima che raggiunga i polmoni.",
                "isTrue": True,
                "explanation": "Corretto: il naso svolge un'importante funzione di condizionamento dell'aria, filtrando particelle, riscaldandola e umidificandola."
            },
            {
                "question": "Durante l'espirazione, il diaframma si contrae e abbassa.",
                "isTrue": False,
                "explanation": "Falso: durante l'espirazione il diaframma si rilassa e risale, riducendo il volume toracico e spingendo l'aria fuori dai polmoni."
            },
            {
                "question": "L'asma è causata da una broncocostrizione che restringe le vie aeree.",
                "isTrue": True,
                "explanation": "Corretto: l'asma è caratterizzata da broncocostrizione (restringimento dei bronchi), infiammazione e iperproduzione di muco, che ostacolano la respirazione."
            },
            {
                "question": "Il controllo della respirazione avviene nella corteccia cerebrale.",
                "isTrue": False,
                "explanation": "Falso: il controllo automatico della respirazione avviene nel bulbo rachidiano e nel ponte, strutture del tronco encefalico."
            },
            {
                "question": "La trachea si divide nei due bronchi principali, uno per ciascun polmone.",
                "isTrue": True,
                "explanation": "Corretto: la trachea si biforca nei due bronchi principali che entrano nei polmoni destro e sinistro rispettivamente."
            }
        ]
    },
    "sci-38": {
        "multipleChoice": [
            {
                "question": "Dove avviene la maggior parte della digestione e dell'assorbimento dei nutrienti?",
                "options": ["Stomaco", "Intestino crasso", "Intestino tenue", "Esofago"],
                "correctAnswer": 2,
                "explanation": "L'intestino tenue (lungo circa 6-7 metri) è il sito principale della digestione chimica finale e dell'assorbimento dei nutrienti."
            },
            {
                "question": "Quale sostanza prodotta dal fegato emulsiona i grassi durante la digestione?",
                "options": ["Pepsina", "Amilasi", "Bile", "Lipasi pancreatica"],
                "correctAnswer": 2,
                "explanation": "La bile, prodotta dal fegato e immagazzinata nella cistifellea, emulsiona i grassi nell'intestino tenue facilitandone la digestione."
            },
            {
                "question": "In quale parte del sistema digerente avviene l'inizio della digestione chimica degli amidi?",
                "options": ["Stomaco", "Bocca", "Duodeno", "Intestino crasso"],
                "correctAnswer": 1,
                "explanation": "La bocca contiene l'amilasi salivare che inizia la digestione chimica degli amidi (carboidrati complessi) già durante la masticazione."
            },
            {
                "question": "Come si chiama la poltiglia semifluida che si forma nello stomaco?",
                "options": ["Bolo", "Chilo", "Chimo", "Feci"],
                "correctAnswer": 2,
                "explanation": "Il chimo è la poltiglia semifluida che si forma nello stomaco dalla mescolanza del cibo con i succhi gastrici."
            },
            {
                "question": "Qual è la funzione principale dell'intestino crasso?",
                "options": [
                    "Digerire le proteine",
                    "Assorbire i nutrienti",
                    "Riassorbire acqua e sali minerali e compattare le feci",
                    "Produrre enzimi digestivi"
                ],
                "correctAnswer": 2,
                "explanation": "L'intestino crasso riassorbe acqua e sali minerali dal materiale non digerito, compattando i residui in feci da eliminare."
            }
        ],
        "trueFalse": [
            {
                "question": "Il fegato è la ghiandola più grande del corpo umano.",
                "isTrue": True,
                "explanation": "Corretto: il fegato è la ghiandola più grande del corpo; oltre a produrre la bile, svolge centinaia di funzioni metaboliche e di detossificazione."
            },
            {
                "question": "L'acido cloridrico nello stomaco ha la funzione di digerire i grassi.",
                "isTrue": False,
                "explanation": "Falso: l'acido cloridrico uccide i batteri e attiva la pepsina (che digerisce le proteine); la digestione dei grassi è compito della lipasi pancreatica e della bile."
            },
            {
                "question": "I villi intestinali aumentano la superficie di assorbimento dell'intestino tenue.",
                "isTrue": True,
                "explanation": "Corretto: i villi e i microvilli intestinali aumentano enormemente la superficie assorbente dell'intestino tenue, migliorando l'efficienza dell'assorbimento."
            },
            {
                "question": "L'esofago ha la funzione di digerire il cibo con enzimi specifici.",
                "isTrue": False,
                "explanation": "Falso: l'esofago è semplicemente un tubo di trasporto che conduce il bolo dalla bocca allo stomaco tramite contrazioni muscolari (peristalsi)."
            },
            {
                "question": "Il microbiota intestinale è la comunità di batteri che vive nell'intestino crasso.",
                "isTrue": True,
                "explanation": "Corretto: l'intestino crasso ospita una vasta comunità di batteri (microbiota) che svolgono funzioni importanti per la salute digestiva e immunitaria."
            }
        ]
    },
    "sci-39": {
        "multipleChoice": [
            {
                "question": "Qual è l'unità funzionale del rene?",
                "options": ["Glomerulo", "Capsula di Bowman", "Nefrone", "Tubulo contorto"],
                "correctAnswer": 2,
                "explanation": "Il nefrone è l'unità funzionale del rene; ogni rene è composto da circa un milione di nefroni che filtrano il sangue."
            },
            {
                "question": "Quanti litri di filtrato glomerulare vengono prodotti approssimativamente ogni giorno?",
                "options": ["1-2 litri", "10-20 litri", "180 litri", "500 litri"],
                "correctAnswer": 2,
                "explanation": "Ogni giorno vengono filtrati circa 180 litri di liquido nei glomeruli; la quasi totalità viene poi riassorbita, producendo solo 1-2 litri di urina."
            },
            {
                "question": "Quale ormone prodotto dai reni stimola la produzione di globuli rossi?",
                "options": ["Renina", "Aldosterone", "Eritropoietina", "Vasopressina"],
                "correctAnswer": 2,
                "explanation": "L'eritropoietina, prodotta dai reni, stimola il midollo osseo a produrre globuli rossi; viene usata (illegalmente) come doping nello sport."
            },
            {
                "question": "Attraverso quale processo i reni filtrano il sangue nel glomerulo?",
                "options": [
                    "Osmosi attiva",
                    "Filtrazione glomerulare per pressione",
                    "Diffusione semplice",
                    "Trasporto attivo primario"
                ],
                "correctAnswer": 1,
                "explanation": "La filtrazione glomerulare avviene grazie all'alta pressione del sangue nei capillari del glomerulo, che spinge il liquido nella capsula di Bowman."
            },
            {
                "question": "Dove viene temporaneamente immagazzinata l'urina prima dell'eliminazione?",
                "options": ["Pelvi renale", "Ureteri", "Vescica", "Uretra"],
                "correctAnswer": 2,
                "explanation": "L'urina viene immagazzinata nella vescica fino alla minzione; da lì viene eliminata attraverso l'uretra."
            }
        ],
        "trueFalse": [
            {
                "question": "I reni regolano la pressione arteriosa attraverso la secrezione di renina.",
                "isTrue": True,
                "explanation": "Corretto: i reni secernono renina, un enzima che avvia una cascata ormonale (sistema renina-angiotensina) che regola la pressione arteriosa."
            },
            {
                "question": "Tutto il glucosio filtrato nei glomeruli viene eliminato con l'urina.",
                "isTrue": False,
                "explanation": "Falso: in condizioni normali tutto il glucosio viene riassorbito nei tubuli e nessuno compare nell'urina; la glicosuria (glucosio nelle urine) è sintomo di diabete."
            },
            {
                "question": "I polmoni partecipano all'escrezione eliminando l'anidride carbonica.",
                "isTrue": True,
                "explanation": "Corretto: i polmoni sono organi escretori: eliminano la CO2, prodotto di scarto del metabolismo cellulare, attraverso l'espirazione."
            },
            {
                "question": "I reni umani producono circa 50-100 litri di urina al giorno.",
                "isTrue": False,
                "explanation": "Falso: i reni producono circa 1-2 litri di urina al giorno nonostante filtrino 180 litri, grazie al riassorbimento tubulare."
            },
            {
                "question": "L'insufficienza renale cronica può essere trattata con la dialisi.",
                "isTrue": True,
                "explanation": "Corretto: la dialisi è una tecnica che purifica artificialmente il sangue sostituendo la funzione renale quando i reni non funzionano più adeguatamente."
            }
        ]
    },
    "sci-40": {
        "multipleChoice": [
            {
                "question": "Quale tipo di immunità è rapida, aspecifica e si attiva entro poche ore dall'infezione?",
                "options": ["Immunità adattiva", "Immunità acquisita", "Immunità innata", "Immunità umorale"],
                "correctAnswer": 2,
                "explanation": "L'immunità innata è la seconda linea di difesa: è rapida ma aspecifica, si attiva entro poche ore attraverso fagociti e cellule Natural Killer."
            },
            {
                "question": "Quale cellula del sistema immunitario produce anticorpi?",
                "options": ["Linfocita T citotossico", "Neutrofilo", "Macrofago", "Linfocita B"],
                "correctAnswer": 3,
                "explanation": "I linfociti B producono anticorpi, proteine che si legano specificamente agli antigeni per neutralizzarli o marcarli per la distruzione."
            },
            {
                "question": "Come si chiama il processo con cui i fagociti inglobano e distruggono i patogeni?",
                "options": ["Apoptosi", "Fagocitosi", "Pinocitosi", "Endocitosi mediata"],
                "correctAnswer": 1,
                "explanation": "La fagocitosi è il processo con cui i fagociti (neutrofili e macrofagi) inglobano e distruggono i patogeni."
            },
            {
                "question": "Cosa sfrutta il meccanismo dei vaccini?",
                "options": [
                    "L'immunità innata per distruggere il patogeno",
                    "La memoria immunologica dell'immunità adattiva",
                    "Le proteine del complemento per lisare il patogeno",
                    "Le cellule Natural Killer per eliminare le cellule infette"
                ],
                "correctAnswer": 1,
                "explanation": "I vaccini sfruttano la memoria immunologica dell'immunità adattiva: espongono il sistema immunitario a un antigene innocuo per prepararlo a rispondere rapidamente in futuro."
            },
            {
                "question": "Quale organo è coinvolto nella maturazione dei linfociti T?",
                "options": ["Milza", "Timo", "Linfonodi", "Midollo osseo"],
                "correctAnswer": 1,
                "explanation": "I linfociti T maturano nel timo, un organo situato nel mediastino anteriore, dove apprendono a distinguere tra 'sé' e 'non sé'."
            }
        ],
        "trueFalse": [
            {
                "question": "La pelle intatta costituisce la prima linea di difesa del sistema immunitario.",
                "isTrue": True,
                "explanation": "Corretto: la pelle, insieme al muco delle mucose e alle secrezioni chimiche, forma le barriere fisiche e chimiche che sono la prima linea di difesa."
            },
            {
                "question": "L'immunità adattiva è più rapida dell'immunità innata ma meno specifica.",
                "isTrue": False,
                "explanation": "Falso: è il contrario: l'immunità adattiva è più lenta (giorni o settimane) ma altamente specifica e dotata di memoria immunologica."
            },
            {
                "question": "Le allergie sono una risposta immunitaria esagerata a sostanze normalmente innocue.",
                "isTrue": True,
                "explanation": "Corretto: le allergie sono reazioni immunitarie inappropriate contro antigeni ambientali innocui (come polline, polvere, alimenti), causando sintomi infiammatori."
            },
            {
                "question": "I linfociti T citotossici producono anticorpi per combattere le infezioni.",
                "isTrue": False,
                "explanation": "Falso: i linfociti T citotossici uccidono direttamente le cellule infette o tumorali; sono i linfociti B a produrre gli anticorpi."
            },
            {
                "question": "La memoria immunologica permette una risposta più rapida e intensa a una seconda esposizione allo stesso agente patogeno.",
                "isTrue": True,
                "explanation": "Corretto: dopo una prima infezione, le cellule di memoria rimangono nel corpo per anni, permettendo una risposta molto più rapida e vigorosa alla successiva esposizione."
            }
        ]
    }
}

# Load the file
with open('/home/ubuntu/workspace/app/src/frontend/public/content/scienze.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Fix the EDITING id for sci-31
updated = 0
for topic in data['topics']:
    tid = topic['id']
    # Handle the editing tag left on sci-31
    if tid == 'sci-31-EDITING':
        tid = 'sci-31'
        topic['id'] = 'sci-31'
    if tid in QUIZZES:
        topic['quiz']['multipleChoice'] = QUIZZES[tid]['multipleChoice']
        topic['quiz']['trueFalse'] = QUIZZES[tid]['trueFalse']
        updated += 1
        print(f"Updated {tid}: {topic['title']}")

print(f"\nTotal topics updated: {updated}")

# Write back
with open('/home/ubuntu/workspace/app/src/frontend/public/content/scienze.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("File saved successfully.")
