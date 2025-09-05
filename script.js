// Vocabulary Learning App
class WordMasterApp {
    constructor() {
        this.currentMode = 'basic'; // 'basic' or 'advanced'
        this.basicWords = [];
        this.advancedWords = [];
        this.basicSelectedWords = new Set();
        this.advancedSelectedWords = new Set();
        this.basicQuizWords = [];
        this.advancedQuizWords = [];
        this.basicCurrentQuestion = 0;
        this.advancedCurrentQuestion = 0;
        this.basicScore = 0;
        this.advancedScore = 0;
        this.basicQuizAnswers = [];
        this.advancedQuizAnswers = [];
        
        this.initializeApp();
    }

    async initializeApp() {
        await this.loadWords();
        this.setupEventListeners();
        this.renderWordSelection();
    }

    async loadWords() {
        // Basic vocabulary data (0-8000 words)
        this.basicWords = [
            { word: "abundant", rank: 1, type: "adjective", category: "general", definition: "existing in large quantities", example: "The garden had abundant flowers", spanish: "abundante" },
            { word: "acquire", rank: 2, type: "verb", category: "action", definition: "to get or obtain", example: "She wants to acquire new skills", spanish: "adquirir" },
            { word: "adequate", rank: 3, type: "adjective", category: "general", definition: "satisfactory or acceptable", example: "The food was adequate but not great", spanish: "adecuado" },
            { word: "analyze", rank: 4, type: "verb", category: "action", definition: "to examine in detail", example: "Scientists analyze data carefully", spanish: "analizar" },
            { word: "approach", rank: 5, type: "verb", category: "action", definition: "to come near or nearer to", example: "The train approaches the station", spanish: "acercarse" },
            { word: "appropriate", rank: 6, type: "adjective", category: "general", definition: "suitable or proper", example: "Wear appropriate clothing for work", spanish: "apropiado" },
            { word: "assess", rank: 7, type: "verb", category: "action", definition: "to evaluate or judge", example: "Teachers assess student progress", spanish: "evaluar" },
            { word: "assume", rank: 8, type: "verb", category: "action", definition: "to suppose or take for granted", example: "I assume you're coming to dinner", spanish: "asumir" },
            { word: "available", rank: 9, type: "adjective", category: "general", definition: "able to be used or obtained", example: "The book is available in the library", spanish: "disponible" },
            { word: "benefit", rank: 10, type: "noun", category: "concept", definition: "an advantage or profit", example: "Exercise has many health benefits", spanish: "beneficio" },
            { word: "capable", rank: 11, type: "adjective", category: "general", definition: "having the ability to do something", example: "She is capable of great things", spanish: "capaz" },
            { word: "challenge", rank: 12, type: "noun", category: "concept", definition: "a difficult task or situation", example: "Learning a language is a challenge", spanish: "desafío" },
            { word: "circumstance", rank: 13, type: "noun", category: "concept", definition: "a fact or condition", example: "Under normal circumstances, this works", spanish: "circunstancia" },
            { word: "commit", rank: 14, type: "verb", category: "action", definition: "to pledge or dedicate", example: "He will commit to the project", spanish: "comprometerse" },
            { word: "compare", rank: 15, type: "verb", category: "action", definition: "to examine similarities and differences", example: "Compare prices before buying", spanish: "comparar" },
            { word: "complex", rank: 16, type: "adjective", category: "general", definition: "consisting of many parts", example: "This is a complex problem", spanish: "complejo" },
            { word: "concept", rank: 17, type: "noun", category: "concept", definition: "an abstract idea", example: "The concept of time is fascinating", spanish: "concepto" },
            { word: "conduct", rank: 18, type: "verb", category: "action", definition: "to organize and carry out", example: "They will conduct a survey", spanish: "llevar a cabo" },
            { word: "consider", rank: 19, type: "verb", category: "action", definition: "to think carefully about", example: "Consider all your options", spanish: "considerar" },
            { word: "consist", rank: 20, type: "verb", category: "action", definition: "to be composed of", example: "The team consists of five members", spanish: "consistir" },
            { word: "constant", rank: 21, type: "adjective", category: "general", definition: "occurring continuously", example: "The constant noise was annoying", spanish: "constante" },
            { word: "construct", rank: 22, type: "verb", category: "action", definition: "to build or create", example: "They will construct a new bridge", spanish: "construir" },
            { word: "consume", rank: 23, type: "verb", category: "action", definition: "to use up or eat", example: "We consume too much energy", spanish: "consumir" },
            { word: "contain", rank: 24, type: "verb", category: "action", definition: "to have or hold within", example: "The box contains old photos", spanish: "contener" },
            { word: "context", rank: 25, type: "noun", category: "concept", definition: "the circumstances surrounding something", example: "Consider the context of the situation", spanish: "contexto" },
            { word: "contrast", rank: 26, type: "noun", category: "concept", definition: "the state of being strikingly different", example: "There's a contrast between day and night", spanish: "contraste" },
            { word: "contribute", rank: 27, type: "verb", category: "action", definition: "to give or add to", example: "Everyone can contribute to the project", spanish: "contribuir" },
            { word: "control", rank: 28, type: "verb", category: "action", definition: "to have power over", example: "You can control your own destiny", spanish: "controlar" },
            { word: "convey", rank: 29, type: "verb", category: "action", definition: "to communicate or express", example: "Words convey meaning effectively", spanish: "transmitir" },
            { word: "create", rank: 30, type: "verb", category: "action", definition: "to bring into existence", example: "Artists create beautiful works", spanish: "crear" },
            { word: "culture", rank: 31, type: "noun", category: "concept", definition: "the customs of a society", example: "Every country has its own culture", spanish: "cultura" },
            { word: "data", rank: 32, type: "noun", category: "concept", definition: "facts and statistics", example: "The data shows clear trends", spanish: "datos" },
            { word: "define", rank: 33, type: "verb", category: "action", definition: "to state the meaning of", example: "Can you define this word?", spanish: "definir" },
            { word: "demonstrate", rank: 34, type: "verb", category: "action", definition: "to show clearly", example: "She will demonstrate the technique", spanish: "demostrar" },
            { word: "derive", rank: 35, type: "verb", category: "action", definition: "to obtain from a source", example: "We derive energy from food", spanish: "derivar" },
            { word: "design", rank: 36, type: "verb", category: "action", definition: "to plan and create", example: "Architects design beautiful buildings", spanish: "diseñar" },
            { word: "determine", rank: 37, type: "verb", category: "action", definition: "to decide or establish", example: "Tests determine your level", spanish: "determinar" },
            { word: "develop", rank: 38, type: "verb", category: "action", definition: "to grow or progress", example: "Children develop quickly", spanish: "desarrollar" },
            { word: "device", rank: 39, type: "noun", category: "object", definition: "a piece of equipment", example: "My phone is a useful device", spanish: "dispositivo" },
            { word: "distinct", rank: 40, type: "adjective", category: "general", definition: "clearly different", example: "Each person has distinct qualities", spanish: "distinto" },
            { word: "distribute", rank: 41, type: "verb", category: "action", definition: "to give out or spread", example: "They distribute food to the needy", spanish: "distribuir" },
            { word: "document", rank: 42, type: "noun", category: "object", definition: "a written record", example: "Please sign this document", spanish: "documento" },
            { word: "economic", rank: 43, type: "adjective", category: "general", definition: "relating to money and trade", example: "Economic growth is important", spanish: "económico" },
            { word: "element", rank: 44, type: "noun", category: "concept", definition: "a basic part", example: "Water is an essential element", spanish: "elemento" },
            { word: "eliminate", rank: 45, type: "verb", category: "action", definition: "to remove completely", example: "We must eliminate waste", spanish: "eliminar" },
            { word: "emerge", rank: 46, type: "verb", category: "action", definition: "to come into view", example: "The sun emerges from clouds", spanish: "emerger" },
            { word: "emphasis", rank: 47, type: "noun", category: "concept", definition: "special importance", example: "Put emphasis on quality", spanish: "énfasis" },
            { word: "enable", rank: 48, type: "verb", category: "action", definition: "to make possible", example: "Technology enables communication", spanish: "permitir" },
            { word: "energy", rank: 49, type: "noun", category: "concept", definition: "the capacity for work", example: "Solar energy is renewable", spanish: "energía" },
            { word: "ensure", rank: 50, type: "verb", category: "action", definition: "to make certain", example: "Ensure you arrive on time", spanish: "asegurar" },
            { word: "environment", rank: 51, type: "noun", category: "concept", definition: "surroundings or conditions", example: "Protect the environment", spanish: "medio ambiente" },
            { word: "establish", rank: 52, type: "verb", category: "action", definition: "to set up or create", example: "They will establish a new company", spanish: "establecer" },
            { word: "estimate", rank: 53, type: "verb", category: "action", definition: "to roughly calculate", example: "Can you estimate the cost?", spanish: "estimar" },
            { word: "evaluate", rank: 54, type: "verb", category: "action", definition: "to assess or judge", example: "Teachers evaluate student work", spanish: "evaluar" },
            { word: "evidence", rank: 55, type: "noun", category: "concept", definition: "proof or indication", example: "The evidence is clear", spanish: "evidencia" },
            { word: "examine", rank: 56, type: "verb", category: "action", definition: "to inspect closely", example: "Doctors examine patients carefully", spanish: "examinar" },
            { word: "exceed", rank: 57, type: "verb", category: "action", definition: "to go beyond", example: "Sales exceed expectations", spanish: "exceder" },
            { word: "exclude", rank: 58, type: "verb", category: "action", definition: "to leave out", example: "Don't exclude anyone from the group", spanish: "excluir" },
            { word: "execute", rank: 59, type: "verb", category: "action", definition: "to carry out", example: "Execute the plan carefully", spanish: "ejecutar" },
            { word: "exercise", rank: 60, type: "noun", category: "concept", definition: "physical activity", example: "Regular exercise is healthy", spanish: "ejercicio" },
            { word: "exhibit", rank: 61, type: "verb", category: "action", definition: "to show or display", example: "The museum exhibits ancient art", spanish: "exhibir" },
            { word: "expand", rank: 62, type: "verb", category: "action", definition: "to make larger", example: "The company will expand globally", spanish: "expandir" },
            { word: "expect", rank: 63, type: "verb", category: "action", definition: "to anticipate", example: "I expect good results", spanish: "esperar" },
            { word: "experience", rank: 64, type: "noun", category: "concept", definition: "practical knowledge", example: "Travel gives you experience", spanish: "experiencia" },
            { word: "experiment", rank: 65, type: "noun", category: "concept", definition: "a scientific test", example: "The experiment was successful", spanish: "experimento" },
            { word: "explain", rank: 66, type: "verb", category: "action", definition: "to make clear", example: "Can you explain this concept?", spanish: "explicar" },
            { word: "explore", rank: 67, type: "verb", category: "action", definition: "to investigate", example: "Scientists explore new frontiers", spanish: "explorar" },
            { word: "express", rank: 68, type: "verb", category: "action", definition: "to communicate feelings", example: "Express your thoughts clearly", spanish: "expresar" },
            { word: "extend", rank: 69, type: "verb", category: "action", definition: "to make longer", example: "Extend your hand in friendship", spanish: "extender" },
            { word: "external", rank: 70, type: "adjective", category: "general", definition: "outside or outer", example: "External factors affect success", spanish: "externo" },
            { word: "factor", rank: 71, type: "noun", category: "concept", definition: "a circumstance or influence", example: "Time is an important factor", spanish: "factor" },
            { word: "feature", rank: 72, type: "noun", category: "concept", definition: "a distinctive characteristic", example: "This phone has many features", spanish: "característica" },
            { word: "final", rank: 73, type: "adjective", category: "general", definition: "coming at the end", example: "This is the final decision", spanish: "final" },
            { word: "finance", rank: 74, type: "noun", category: "concept", definition: "the management of money", example: "Personal finance is important", spanish: "finanzas" },
            { word: "focus", rank: 75, type: "verb", category: "action", definition: "to concentrate attention", example: "Focus on your goals", spanish: "enfocar" },
            { word: "formula", rank: 76, type: "noun", category: "concept", definition: "a mathematical rule", example: "The formula is simple", spanish: "fórmula" },
            { word: "function", rank: 77, type: "noun", category: "concept", definition: "the purpose of something", example: "The function of the heart is vital", spanish: "función" },
            { word: "fundamental", rank: 78, type: "adjective", category: "general", definition: "forming a necessary base", example: "Reading is fundamental to learning", spanish: "fundamental" },
            { word: "generate", rank: 79, type: "verb", category: "action", definition: "to produce or create", example: "Wind turbines generate electricity", spanish: "generar" },
            { word: "global", rank: 80, type: "adjective", category: "general", definition: "relating to the whole world", example: "Climate change is a global issue", spanish: "global" },
            { word: "goal", rank: 81, type: "noun", category: "concept", definition: "an aim or objective", example: "Set clear goals for success", spanish: "objetivo" },
            { word: "grade", rank: 82, type: "noun", category: "concept", definition: "a level or standard", example: "What grade are you in?", spanish: "grado" },
            { word: "grant", rank: 83, type: "verb", category: "action", definition: "to give or allow", example: "The school grants scholarships", spanish: "otorgar" },
            { word: "guarantee", rank: 84, type: "verb", category: "action", definition: "to promise or assure", example: "We guarantee your satisfaction", spanish: "garantizar" },
            { word: "guideline", rank: 85, type: "noun", category: "concept", definition: "a general rule", example: "Follow these guidelines carefully", spanish: "pauta" },
            { word: "identify", rank: 86, type: "verb", category: "action", definition: "to recognize or name", example: "Can you identify this bird?", spanish: "identificar" },
            { word: "illustrate", rank: 87, type: "verb", category: "action", definition: "to explain with examples", example: "The diagram illustrates the process", spanish: "ilustrar" },
            { word: "impact", rank: 88, type: "noun", category: "concept", definition: "a strong effect", example: "Technology has a big impact", spanish: "impacto" },
            { word: "implement", rank: 89, type: "verb", category: "action", definition: "to put into effect", example: "Implement the new policy", spanish: "implementar" },
            { word: "imply", rank: 90, type: "verb", category: "action", definition: "to suggest indirectly", example: "His words imply agreement", spanish: "implicar" },
            { word: "include", rank: 91, type: "verb", category: "action", definition: "to contain as part", example: "The price includes tax", spanish: "incluir" },
            { word: "income", rank: 92, type: "noun", category: "concept", definition: "money received regularly", example: "His income has increased", spanish: "ingresos" },
            { word: "indicate", rank: 93, type: "verb", category: "action", definition: "to point out or show", example: "The signs indicate the way", spanish: "indicar" },
            { word: "individual", rank: 94, type: "noun", category: "concept", definition: "a single person", example: "Each individual is unique", spanish: "individuo" },
            { word: "initial", rank: 95, type: "adjective", category: "general", definition: "existing at the beginning", example: "The initial response was positive", spanish: "inicial" },
            { word: "input", rank: 96, type: "noun", category: "concept", definition: "what is put in", example: "Your input is valuable", spanish: "entrada" },
            { word: "instance", rank: 97, type: "noun", category: "concept", definition: "an example or case", example: "In this instance, we agree", spanish: "instancia" },
            { word: "institute", rank: 98, type: "noun", category: "concept", definition: "an organization", example: "The research institute is famous", spanish: "instituto" },
            { word: "integrate", rank: 99, type: "verb", category: "action", definition: "to combine into a whole", example: "Integrate the new system", spanish: "integrar" },
            { word: "intelligence", rank: 100, type: "noun", category: "concept", definition: "the ability to learn", example: "Artificial intelligence is advancing", spanish: "inteligencia" }
        ];

        // Advanced vocabulary data (8000-16000 words) - English only
        this.advancedWords = [
            { word: "aberrant", rank: 8001, type: "adjective", category: "general", definition: "deviating from the normal", example: "His aberrant behavior worried everyone", english: "abnormal" },
            { word: "abrogate", rank: 8002, type: "verb", category: "action", definition: "to repeal or abolish", example: "The government abrogated the old law", english: "cancel" },
            { word: "acrimonious", rank: 8003, type: "adjective", category: "general", definition: "angry and bitter", example: "The divorce was acrimonious", english: "hostile" },
            { word: "adjudicate", rank: 8004, type: "verb", category: "action", definition: "to make a formal judgment", example: "The judge will adjudicate the case", english: "decide" },
            { word: "aesthetic", rank: 8005, type: "adjective", category: "general", definition: "concerned with beauty", example: "The painting has aesthetic value", english: "artistic" },
            { word: "alacrity", rank: 8006, type: "noun", category: "concept", definition: "brisk and cheerful readiness", example: "She accepted with alacrity", english: "eagerness" },
            { word: "ameliorate", rank: 8007, type: "verb", category: "action", definition: "to make better", example: "We must ameliorate conditions", english: "improve" },
            { word: "anomaly", rank: 8008, type: "noun", category: "concept", definition: "something that deviates from normal", example: "This result is an anomaly", english: "irregularity" },
            { word: "antithesis", rank: 8009, type: "noun", category: "concept", definition: "direct opposite", example: "Love is the antithesis of hate", english: "opposite" },
            { word: "apocryphal", rank: 8010, type: "adjective", category: "general", definition: "of doubtful authenticity", example: "The story is apocryphal", english: "questionable" },
            { word: "arbitrary", rank: 8011, type: "adjective", category: "general", definition: "based on random choice", example: "The decision seemed arbitrary", english: "random" },
            { word: "arcane", rank: 8012, type: "adjective", category: "general", definition: "mysterious or secret", example: "The arcane knowledge was lost", english: "mysterious" },
            { word: "arduous", rank: 8013, type: "adjective", category: "general", definition: "involving strenuous effort", example: "The climb was arduous", english: "difficult" },
            { word: "articulate", rank: 8014, type: "verb", category: "action", definition: "to express clearly", example: "She can articulate her thoughts well", english: "express" },
            { word: "ascertain", rank: 8015, type: "verb", category: "action", definition: "to find out for certain", example: "We need to ascertain the facts", english: "determine" },
            { word: "assiduous", rank: 8016, type: "adjective", category: "general", definition: "showing great care and attention", example: "He was assiduous in his studies", english: "diligent" },
            { word: "astute", rank: 8017, type: "adjective", category: "general", definition: "having sharp judgment", example: "She made an astute observation", english: "shrewd" },
            { word: "atypical", rank: 8018, type: "adjective", category: "general", definition: "not representative of a type", example: "This is atypical behavior", english: "unusual" },
            { word: "auspicious", rank: 8019, type: "adjective", category: "general", definition: "conducive to success", example: "It was an auspicious beginning", english: "favorable" },
            { word: "autonomous", rank: 8020, type: "adjective", category: "general", definition: "self-governing", example: "The region is autonomous", english: "independent" },
            { word: "benevolent", rank: 8021, type: "adjective", category: "general", definition: "well meaning and kindly", example: "He was a benevolent ruler", english: "kind" },
            { word: "berate", rank: 8022, type: "verb", category: "action", definition: "to scold or criticize angrily", example: "She berated him for being late", english: "scold" },
            { word: "bureaucratic", rank: 8023, type: "adjective", category: "general", definition: "relating to complex administration", example: "The process was bureaucratic", english: "administrative" },
            { word: "cacophony", rank: 8024, type: "noun", category: "concept", definition: "harsh, discordant mixture of sounds", example: "The city was a cacophony of noise", english: "noise" },
            { word: "cajole", rank: 8025, type: "verb", category: "action", definition: "to persuade with flattery", example: "She tried to cajole him into helping", english: "persuade" },
            { word: "capricious", rank: 8026, type: "adjective", category: "general", definition: "given to sudden changes", example: "The weather was capricious", english: "unpredictable" },
            { word: "catalyst", rank: 8027, type: "noun", category: "concept", definition: "a person or thing that precipitates an event", example: "She was the catalyst for change", english: "trigger" },
            { word: "cathartic", rank: 8028, type: "adjective", category: "general", definition: "providing psychological relief", example: "Writing was cathartic for her", english: "cleansing" },
            { word: "caustic", rank: 8029, type: "adjective", category: "general", definition: "sarcastic in a scathing way", example: "His caustic remarks hurt", english: "sarcastic" },
            { word: "circumspect", rank: 8030, type: "adjective", category: "general", definition: "wary and unwilling to take risks", example: "Be circumspect in your approach", english: "cautious" },
            { word: "clandestine", rank: 8031, type: "adjective", category: "general", definition: "kept secret or done secretively", example: "They had a clandestine meeting", english: "secret" },
            { word: "coalesce", rank: 8032, type: "verb", category: "action", definition: "to come together to form one mass", example: "The groups coalesced into one", english: "merge" },
            { word: "cogent", rank: 8033, type: "adjective", category: "general", definition: "clear, logical, and convincing", example: "He made a cogent argument", english: "convincing" },
            { word: "colloquial", rank: 8034, type: "adjective", category: "general", definition: "used in ordinary conversation", example: "This is colloquial language", english: "informal" },
            { word: "commensurate", rank: 8035, type: "adjective", category: "general", definition: "corresponding in size or degree", example: "The punishment was commensurate", english: "proportional" },
            { word: "compelling", rank: 8036, type: "adjective", category: "general", definition: "evoking interest or attention", example: "The story was compelling", english: "fascinating" },
            { word: "complacent", rank: 8037, type: "adjective", category: "general", definition: "showing smug satisfaction", example: "Don't be complacent about success", english: "self-satisfied" },
            { word: "comprehensive", rank: 8038, type: "adjective", category: "general", definition: "complete and including everything", example: "This is a comprehensive guide", english: "complete" },
            { word: "concomitant", rank: 8039, type: "adjective", category: "general", definition: "naturally accompanying", example: "The concomitant effects were serious", english: "accompanying" },
            { word: "conflagration", rank: 8040, type: "noun", category: "concept", definition: "an extensive fire", example: "The conflagration destroyed the city", english: "fire" },
            { word: "confluence", rank: 8041, type: "noun", category: "concept", definition: "the junction of two rivers", example: "The confluence was beautiful", english: "meeting" },
            { word: "congenial", rank: 8042, type: "adjective", category: "general", definition: "pleasant because of personality", example: "He was congenial company", english: "pleasant" },
            { word: "conjecture", rank: 8043, type: "noun", category: "concept", definition: "an opinion formed on incomplete information", example: "This is just conjecture", english: "guess" },
            { word: "connoisseur", rank: 8044, type: "noun", category: "person", definition: "an expert judge in matters of taste", example: "He's a wine connoisseur", english: "expert" },
            { word: "conspicuous", rank: 8045, type: "adjective", category: "general", definition: "standing out so as to be clearly visible", example: "The error was conspicuous", english: "obvious" },
            { word: "consternation", rank: 8046, type: "noun", category: "concept", definition: "feelings of anxiety or dismay", example: "The news caused consternation", english: "alarm" },
            { word: "contiguous", rank: 8047, type: "adjective", category: "general", definition: "sharing a common border", example: "The states are contiguous", english: "adjacent" },
            { word: "contrite", rank: 8048, type: "adjective", category: "general", definition: "feeling or expressing remorse", example: "He seemed genuinely contrite", english: "remorseful" },
            { word: "conundrum", rank: 8049, type: "noun", category: "concept", definition: "a confusing and difficult problem", example: "This is a real conundrum", english: "puzzle" },
            { word: "copious", rank: 8050, type: "adjective", category: "general", definition: "abundant in supply or quantity", example: "She took copious notes", english: "abundant" },
            { word: "corroborate", rank: 8051, type: "verb", category: "action", definition: "to confirm or give support to", example: "The evidence corroborates his story", english: "confirm" },
            { word: "cosmopolitan", rank: 8052, type: "adjective", category: "general", definition: "familiar with many different countries", example: "She's very cosmopolitan", english: "worldly" },
            { word: "criterion", rank: 8053, type: "noun", category: "concept", definition: "a principle or standard", example: "What's your criterion for success?", english: "standard" },
            { word: "cryptic", rank: 8054, type: "adjective", category: "general", definition: "having a meaning that is mysterious", example: "The message was cryptic", english: "mysterious" },
            { word: "culminate", rank: 8055, type: "verb", category: "action", definition: "to reach a climax or point of development", example: "The project culminated in success", english: "conclude" },
            { word: "cumbersome", rank: 8056, type: "adjective", category: "general", definition: "large or heavy and therefore difficult to carry", example: "The package was cumbersome", english: "unwieldy" },
            { word: "curtail", rank: 8057, type: "verb", category: "action", definition: "to reduce in extent or quantity", example: "We must curtail expenses", english: "reduce" },
            { word: "daunting", rank: 8058, type: "adjective", category: "general", definition: "intimidating or discouraging", example: "The task was daunting", english: "intimidating" },
            { word: "debacle", rank: 8059, type: "noun", category: "concept", definition: "a sudden and ignominious failure", example: "The project was a debacle", english: "disaster" },
            { word: "decorum", rank: 8060, type: "noun", category: "concept", definition: "behavior in keeping with good taste", example: "Maintain proper decorum", english: "propriety" },
            { word: "deleterious", rank: 8061, type: "adjective", category: "general", definition: "causing harm or damage", example: "The effects were deleterious", english: "harmful" },
            { word: "delineate", rank: 8062, type: "verb", category: "action", definition: "to describe or portray precisely", example: "The report delineates the problem", english: "describe" },
            { word: "demagogue", rank: 8063, type: "noun", category: "person", definition: "a political leader who seeks support by appealing to popular desires", example: "He was accused of being a demagogue", english: "agitator" },
            { word: "denigrate", rank: 8064, type: "verb", category: "action", definition: "to criticize unfairly", example: "Don't denigrate their efforts", english: "disparage" },
            { word: "deprecate", rank: 8065, type: "verb", category: "action", definition: "to express disapproval of", example: "He deprecated the new policy", english: "disapprove" },
            { word: "deride", rank: 8066, type: "verb", category: "action", definition: "to express contempt for", example: "They derided his proposal", english: "mock" },
            { word: "desultory", rank: 8067, type: "adjective", category: "general", definition: "lacking a plan, purpose, or enthusiasm", example: "The conversation was desultory", english: "aimless" },
            { word: "diatribe", rank: 8068, type: "noun", category: "concept", definition: "a forceful and bitter verbal attack", example: "He launched into a diatribe", english: "tirade" },
            { word: "dichotomy", rank: 8069, type: "noun", category: "concept", definition: "a division into two mutually exclusive groups", example: "There's a dichotomy here", english: "division" },
            { word: "didactic", rank: 8070, type: "adjective", category: "general", definition: "intended to teach", example: "The book was didactic", english: "educational" },
            { word: "diffident", rank: 8071, type: "adjective", category: "general", definition: "modest or shy because of lack of self-confidence", example: "She was diffident about speaking", english: "shy" },
            { word: "dilatory", rank: 8072, type: "adjective", category: "general", definition: "tending to cause delay", example: "His dilatory tactics frustrated everyone", english: "delaying" },
            { word: "discerning", rank: 8073, type: "adjective", category: "general", definition: "having or showing good judgment", example: "She has a discerning eye", english: "perceptive" },
            { word: "disparate", rank: 8074, type: "adjective", category: "general", definition: "essentially different in kind", example: "The groups were disparate", english: "different" },
            { word: "disseminate", rank: 8075, type: "verb", category: "action", definition: "to spread widely", example: "They disseminated the information", english: "spread" },
            { word: "dissident", rank: 8076, type: "noun", category: "person", definition: "a person who opposes official policy", example: "The dissident was arrested", english: "rebel" },
            { word: "divergent", rank: 8077, type: "adjective", category: "general", definition: "tending to be different or develop in different directions", example: "Their views were divergent", english: "different" },
            { word: "docile", rank: 8078, type: "adjective", category: "general", definition: "ready to accept control or instruction", example: "The animal was docile", english: "submissive" },
            { word: "dogmatic", rank: 8079, type: "adjective", category: "general", definition: "inclined to lay down principles as incontrovertibly true", example: "He was dogmatic in his views", english: "rigid" },
            { word: "dubious", rank: 8080, type: "adjective", category: "general", definition: "hesitating or doubting", example: "I'm dubious about this plan", english: "doubtful" },
            { word: "duplicity", rank: 8081, type: "noun", category: "concept", definition: "deceitfulness", example: "His duplicity was revealed", english: "deception" },
            { word: "ebullient", rank: 8082, type: "adjective", category: "general", definition: "cheerful and full of energy", example: "She was ebullient with joy", english: "enthusiastic" },
            { word: "eclectic", rank: 8083, type: "adjective", category: "general", definition: "deriving ideas from a broad range of sources", example: "His taste is eclectic", english: "diverse" },
            { word: "efficacy", rank: 8084, type: "noun", category: "concept", definition: "the ability to produce a desired result", example: "The efficacy of the treatment was proven", english: "effectiveness" },
            { word: "egregious", rank: 8085, type: "adjective", category: "general", definition: "outstandingly bad", example: "This was an egregious error", english: "shocking" },
            { word: "elicit", rank: 8086, type: "verb", category: "action", definition: "to evoke or draw out", example: "The question elicited a response", english: "evoke" },
            { word: "elucidate", rank: 8087, type: "verb", category: "action", definition: "to make clear", example: "Please elucidate your point", english: "clarify" },
            { word: "eminent", rank: 8088, type: "adjective", category: "general", definition: "famous and respected", example: "He's an eminent scientist", english: "distinguished" },
            { word: "empirical", rank: 8089, type: "adjective", category: "general", definition: "based on observation rather than theory", example: "We need empirical evidence", english: "observational" },
            { word: "enervate", rank: 8090, type: "verb", category: "action", definition: "to cause to feel drained of energy", example: "The heat enervated everyone", english: "weaken" },
            { word: "enigmatic", rank: 8091, type: "adjective", category: "general", definition: "difficult to interpret or understand", example: "The painting was enigmatic", english: "mysterious" },
            { word: "ephemeral", rank: 8092, type: "adjective", category: "general", definition: "lasting for a very short time", example: "Fame is ephemeral", english: "temporary" },
            { word: "epitome", rank: 8093, type: "noun", category: "concept", definition: "a person or thing that is a perfect example", example: "She's the epitome of grace", english: "embodiment" },
            { word: "equanimity", rank: 8094, type: "noun", category: "concept", definition: "mental calmness and composure", example: "He faced the crisis with equanimity", english: "calmness" },
            { word: "equivocal", rank: 8095, type: "adjective", category: "general", definition: "open to more than one interpretation", example: "His response was equivocal", english: "ambiguous" },
            { word: "erratic", rank: 8096, type: "adjective", category: "general", definition: "not even or regular in pattern", example: "His behavior was erratic", english: "irregular" },
            { word: "erudite", rank: 8097, type: "adjective", category: "general", definition: "having or showing great knowledge", example: "He's very erudite", english: "learned" },
            { word: "esoteric", rank: 8098, type: "adjective", category: "general", definition: "intended for or likely to be understood by only a small number of people", example: "The subject is esoteric", english: "obscure" },
            { word: "euphemism", rank: 8099, type: "noun", category: "concept", definition: "a mild or indirect word substituted for one considered harsh", example: "Passed away is a euphemism for died", english: "substitute" },
            { word: "exacerbate", rank: 8100, type: "verb", category: "action", definition: "to make worse", example: "This will exacerbate the problem", english: "worsen" }
        ];
    }

    setupEventListeners() {
        // Tab switching
        document.getElementById('basicTab').addEventListener('click', () => this.switchTab('basic'));
        document.getElementById('advancedTab').addEventListener('click', () => this.switchTab('advanced'));
        
        // Basic mode events
        document.getElementById('basicStartQuiz').addEventListener('click', () => this.startQuiz('basic'));
        document.getElementById('basicNextQuestion').addEventListener('click', () => this.nextQuestion('basic'));
        document.getElementById('basicRetakeQuiz').addEventListener('click', () => this.retakeQuiz('basic'));
        document.getElementById('basicNewWords').addEventListener('click', () => this.newWords('basic'));
        
        // Advanced mode events
        document.getElementById('advancedStartQuiz').addEventListener('click', () => this.startQuiz('advanced'));
        document.getElementById('advancedNextQuestion').addEventListener('click', () => this.nextQuestion('advanced'));
        document.getElementById('advancedRetakeQuiz').addEventListener('click', () => this.retakeQuiz('advanced'));
        document.getElementById('advancedNewWords').addEventListener('click', () => this.newWords('advanced'));
    }

    switchTab(mode) {
        this.currentMode = mode;
        
        // Update tab buttons
        document.getElementById('basicTab').classList.toggle('active', mode === 'basic');
        document.getElementById('advancedTab').classList.toggle('active', mode === 'advanced');
        
        // Show/hide appropriate screens
        this.showScreen(mode === 'basic' ? 'basicWordSelection' : 'advancedWordSelection');
        
        // Render appropriate word selection
        this.renderWordSelection();
    }

    renderWordSelection() {
        const words = this.currentMode === 'basic' ? this.basicWords : this.advancedWords;
        const wordGrid = document.getElementById(this.currentMode + 'WordGrid');
        wordGrid.innerHTML = '';

        words.slice(0, 100).forEach((word, index) => {
            const wordElement = document.createElement('div');
            wordElement.className = 'word-item';
            wordElement.textContent = word.word;
            wordElement.dataset.index = index;
            
            wordElement.addEventListener('click', () => this.toggleWordSelection(index));
            
            wordGrid.appendChild(wordElement);
        });

        this.updateSelectionUI();
    }

    toggleWordSelection(index) {
        const wordElement = document.querySelector(`[data-index="${index}"]`);
        const selectedWords = this.currentMode === 'basic' ? this.basicSelectedWords : this.advancedSelectedWords;
        
        if (selectedWords.has(index)) {
            selectedWords.delete(index);
            wordElement.classList.remove('selected');
        } else {
            selectedWords.add(index);
            wordElement.classList.add('selected');
        }
        
        this.updateSelectionUI();
    }

    updateSelectionUI() {
        const selectedWords = this.currentMode === 'basic' ? this.basicSelectedWords : this.advancedSelectedWords;
        const selectedCount = document.getElementById(this.currentMode + 'SelectedCount');
        const quizCount = document.getElementById(this.currentMode + 'QuizCount');
        const startQuizBtn = document.getElementById(this.currentMode + 'StartQuiz');
        
        selectedCount.textContent = selectedWords.size;
        quizCount.textContent = selectedWords.size;
        
        startQuizBtn.disabled = selectedWords.size === 0;
    }

    startQuiz(mode) {
        const selectedWords = mode === 'basic' ? this.basicSelectedWords : this.advancedSelectedWords;
        const words = mode === 'basic' ? this.basicWords : this.advancedWords;
        
        if (selectedWords.size === 0) return;
        
        // Get words that were NOT selected for the quiz
        const quizWords = words.filter((_, index) => !selectedWords.has(index));
        
        // Shuffle and take up to 10 words for the quiz
        const shuffledWords = this.shuffleArray(quizWords).slice(0, 10);
        
        if (mode === 'basic') {
            this.basicQuizWords = shuffledWords;
            this.basicCurrentQuestion = 0;
            this.basicScore = 0;
            this.basicQuizAnswers = [];
            this.showScreen('basicQuizScreen');
        } else {
            this.advancedQuizWords = shuffledWords;
            this.advancedCurrentQuestion = 0;
            this.advancedScore = 0;
            this.advancedQuizAnswers = [];
            this.showScreen('advancedQuizScreen');
        }
        
        this.renderQuestion(mode);
        this.updateProgress(mode);
    }

    renderQuestion(mode) {
        const currentQuestion = mode === 'basic' ? this.basicCurrentQuestion : this.advancedCurrentQuestion;
        const quizWords = mode === 'basic' ? this.basicQuizWords : this.advancedQuizWords;
        
        if (currentQuestion >= quizWords.length) {
            this.showResults(mode);
            return;
        }

        const word = quizWords[currentQuestion];
        const questionType = Math.random() < 0.5 ? 'definition' : 'synonym';
        
        document.getElementById(mode + 'CurrentQuestion').textContent = currentQuestion + 1;
        document.getElementById(mode + 'TotalQuestions').textContent = quizWords.length;
        document.getElementById(mode + 'QuestionWord').textContent = word.word;
        document.getElementById(mode + 'QuestionType').textContent = questionType === 'definition' ? 'What does this word mean?' : 'What is a synonym?';
        
        this.renderOptions(word, questionType, mode);
    }

    renderOptions(correctWord, questionType, mode) {
        const optionsContainer = document.getElementById(mode + 'Options');
        optionsContainer.innerHTML = '';
        
        let correctAnswer, wrongAnswers;
        const words = mode === 'basic' ? this.basicWords : this.advancedWords;
        
        if (questionType === 'definition') {
            correctAnswer = correctWord.definition;
            // Get wrong definitions from other words
            wrongAnswers = words
                .filter(w => w.word !== correctWord.word)
                .map(w => w.definition)
                .slice(0, 3);
        } else {
            // For synonyms, use appropriate language based on mode
            if (mode === 'basic') {
                // Basic mode uses Spanish translations
                correctAnswer = correctWord.spanish;
                wrongAnswers = words
                    .filter(w => w.word !== correctWord.word)
                    .map(w => w.spanish)
                    .slice(0, 3);
            } else {
                // Advanced mode uses English synonyms
                correctAnswer = correctWord.english;
                wrongAnswers = words
                    .filter(w => w.word !== correctWord.word)
                    .map(w => w.english)
                    .slice(0, 3);
            }
        }
        
        const allOptions = this.shuffleArray([correctAnswer, ...wrongAnswers]);
        
        allOptions.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.dataset.answer = option === correctAnswer;
            
            optionElement.addEventListener('click', () => this.selectAnswer(optionElement, correctAnswer, mode));
            
            optionsContainer.appendChild(optionElement);
        });
        
        document.getElementById(mode + 'NextQuestion').disabled = true;
    }

    selectAnswer(optionElement, correctAnswer, mode) {
        const options = document.querySelectorAll('#' + mode + 'Options .option');
        options.forEach(opt => opt.classList.remove('selected'));
        
        optionElement.classList.add('selected');
        
        const isCorrect = optionElement.dataset.answer === 'true';
        const currentQuestion = mode === 'basic' ? this.basicCurrentQuestion : this.advancedCurrentQuestion;
        const quizWords = mode === 'basic' ? this.basicQuizWords : this.advancedQuizWords;
        const quizAnswers = mode === 'basic' ? this.basicQuizAnswers : this.advancedQuizAnswers;
        
        // Show correct/incorrect feedback
        options.forEach(opt => {
            if (opt.dataset.answer === 'true') {
                opt.classList.add('correct');
            } else if (opt.classList.contains('selected')) {
                opt.classList.add('incorrect');
            }
        });
        
        quizAnswers.push({
            word: quizWords[currentQuestion].word,
            correct: isCorrect,
            userAnswer: optionElement.textContent
        });
        
        if (isCorrect) {
            if (mode === 'basic') {
                this.basicScore++;
            } else {
                this.advancedScore++;
            }
        }
        
        document.getElementById(mode + 'Score').textContent = mode === 'basic' ? this.basicScore : this.advancedScore;
        document.getElementById(mode + 'NextQuestion').disabled = false;
    }

    nextQuestion(mode) {
        if (mode === 'basic') {
            this.basicCurrentQuestion++;
        } else {
            this.advancedCurrentQuestion++;
        }
        this.updateProgress(mode);
        this.renderQuestion(mode);
    }

    updateProgress(mode) {
        const currentQuestion = mode === 'basic' ? this.basicCurrentQuestion : this.advancedCurrentQuestion;
        const quizWords = mode === 'basic' ? this.basicQuizWords : this.advancedQuizWords;
        const progress = (currentQuestion / quizWords.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
    }

    showResults(mode) {
        const score = mode === 'basic' ? this.basicScore : this.advancedScore;
        const quizWords = mode === 'basic' ? this.basicQuizWords : this.advancedQuizWords;
        const screenId = mode === 'basic' ? 'basicResultsScreen' : 'advancedResultsScreen';
        
        this.showScreen(screenId);
        
        const percentage = Math.round((score / quizWords.length) * 100);
        document.getElementById(mode + 'FinalScore').textContent = percentage;
        document.getElementById(mode + 'CorrectAnswers').textContent = score;
        document.getElementById(mode + 'TotalAnswers').textContent = quizWords.length;
        
        let message;
        if (percentage >= 90) message = "Excellent work!";
        else if (percentage >= 80) message = "Great job!";
        else if (percentage >= 70) message = "Good effort!";
        else if (percentage >= 60) message = "Keep practicing!";
        else message = "Don't give up!";
        
        document.getElementById(mode + 'ScoreMessage').textContent = message;
    }

    retakeQuiz(mode) {
        if (mode === 'basic') {
            this.basicCurrentQuestion = 0;
            this.basicScore = 0;
            this.basicQuizAnswers = [];
            this.showScreen('basicQuizScreen');
        } else {
            this.advancedCurrentQuestion = 0;
            this.advancedScore = 0;
            this.advancedQuizAnswers = [];
            this.showScreen('advancedQuizScreen');
        }
        this.renderQuestion(mode);
        this.updateProgress(mode);
    }

    newWords(mode) {
        if (mode === 'basic') {
            this.basicSelectedWords.clear();
            this.showScreen('basicWordSelection');
        } else {
            this.advancedSelectedWords.clear();
            this.showScreen('advancedWordSelection');
        }
        this.renderWordSelection();
        this.updateProgress(mode);
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WordMasterApp();
});
