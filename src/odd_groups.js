/* ===================== Odd One Out: words that really belong together =====================
   A vocab topic is a list for teaching, not a category: chocolate is in "Drinks and snacks" and water in "Food", so
   "el agua, el pan, el arroz, el chocolate" had no fair answer. Odd One Out goes by these groups instead. The key is the
   word's English meaning (as in word_pics.js), so one list serves all six courses, in both directions.
   - A word that isn't here is never used in the game. Leave out what could sit in two groups (orange, trunk, fine).
   - ODD_NEAR: groups too close to be set against each other. When in doubt, add the pair. */
const ODD_GROUPS = {
  animals:["Animals", "Animales", "dog|cat|bird|horse|fish|cow|lion|monkey|snake|rabbit|sheep|pig|duck|elephant|shark|whale|dolphin|octopus|eagle|owl|wolf|bear"],
  food:["Food", "Comida", "bread|egg|cheese|apple|rice|chicken|banana|strawberry|grape|potato|tomato|onion|carrot|soup|cookie|chocolate|ice cream|fries|fruit|meat|vegetables|garlic|butter|dessert|cake|noodles|beans|mushroom|lettuce|cucumber|lemon|peach|pear|shrimp|corn"],
  drinks:["Drinks", "Bebidas", "water|milk|coffee|tea|juice|beer|wine|soda"],
  kitchen:["Kitchen", "Cocina", "knife|fork|spoon|plate|glass|frying pan|pot|oven|chopsticks"],
  family:["Family", "Familia", "mother|father|mom|dad|brother|sister|older brother|older sister|younger brother|younger sister|son|daughter|grandfather|grandmother|husband|wife"],
  jobs:["Jobs", "Oficios", "firefighter|cook|nurse|mechanic|police officer|engineer|waiter|farmer|doctor|teacher|journalist|lawyer|judge|scientist|writer|carpenter|plumber|electrician|accountant|architect|hairdresser|surgeon|translator"],
  colors:["Colors", "Colores", "red|blue|green|yellow|black|white"],
  numbers:["Numbers", "Números", "one|two|three|four|five|six|seven|eight|nine|ten|twenty|one hundred"],
  days:["Days of the week", "Días de la semana", "Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday"],
  body:["Body", "Cuerpo", "head|hand|eye|eyes|mouth|foot|arm|back|neck|knee|finger|stomach|tooth|nose|ear|heart|lung|liver|kidney|brain|skin|bone|muscle"],
  clothes:["Clothes", "Ropa", "shirt|shoes|pants|trousers|dress|hat|jacket|coat|scarf|gloves|belt"],
  home:["Home", "Casa", "door|window|table|chair|bed|kitchen|bathroom|bedroom|living room|sofa|armchair|carpet|curtain|shelf|drawer|refrigerator|microwave"],
  places:["Around town", "En la ciudad", "store|shop|school|bank|park|hospital|church|museum|library|pharmacy|market|station|train station|supermarket|restaurant|hotel|cinema|airport"],
  transport:["Getting around", "Transporte", "train|bus|subway|plane|boat|motorcycle|taxi|car|bike|bicycle"],
  weather:["Weather", "Clima", "rain|sun|snow|wind|cloud|clouds|storm"],
  nature:["Nature", "Naturaleza", "river|mountain|tree|flower|sea|forest|sky|star|island|lake|valley|cave|waterfall|hill|swamp|cliff|volcano|jungle|desert|coast"],
  feelings:["Feelings", "Emociones", "happy|sad|angry|nervous|worried|proud|bored|scared|calm|embarrassment|pride|envy|jealousy|hope|fear|rage|relief"],
  tech:["Tech", "Tecnología", "computer|screen|keyboard|charger|printer|mobile phone|software"],
  health:["Health", "Salud", "fever|flu|medicine|symptom|X-ray|syringe|diagnosis|treatment|allergy|vaccine|surgery|disease"],
  money:["Money", "Dinero", "money|price|cash|invoice|tax|taxes|loan|debt|savings|budget|salary|rent|mortgage|income|profit|investment"],
  law:["Law and justice", "Ley y justicia", "trial|crime|witness|jail|law"],
  arts:["Arts", "Artes", "sculpture|canvas|poem|script|novel|painting|masterpiece"],
  tools:["Tools", "Herramientas", "hammer|nail|screwdriver|screw|drill|saw|shovel|axe"],
  instruments:["Musical instruments", "Instrumentos musicales", "piano|violin|drum|flute|trumpet|harp|accordion|saxophone|guitar"],
  materials:["Materials", "Materiales", "wood|iron|gold|silver|wool|leather|cotton|plastic"]
};
const ODD_NEAR = new Set();
for(const line of ["food drinks kitchen", "food animals", "kitchen home", "home places", "places transport", "places nature", "places arts", "places money", "places health", "places jobs", "places law",
  "animals nature", "nature weather", "weather feelings health", "body health", "jobs family", "jobs health", "jobs law", "jobs money", "jobs arts", "law money", "money numbers", "days numbers", "tech arts", "tech home tools",
  "body food feelings", "tools kitchen home", "tools materials body jobs", "instruments arts jobs", "materials nature clothes money colors home kitchen", "materials animals arts instruments"]){
  const g = line.split(" ");
  for(const a of g) for(const b of g) ODD_NEAR.add(a + " " + b);
}
const ODD_OF = new Map();
for(const id in ODD_GROUPS) for(const w of ODD_GROUPS[id][2].split("|")) ODD_OF.set(w.toLowerCase(), id);
/* "teacher|professor", "mobile phone / cell", "doctor, woman": what comes first is the meaning */
const oddMeaning = e => first(e.en || "").split(/\s*[,/;]/)[0].trim().toLowerCase();
const oddGroup = e => e ? ODD_OF.get(oddMeaning(e)) || "" : "";
/* The groups with three words to set against this one: {id: [entries]}, no meaning twice */
function oddSets(entry, known){
  const own = oddGroup(entry), out = {}; if(!own) return out;
  const seen = new Set([oddMeaning(entry)]);
  for(const e of known){
    const g = oddGroup(e), m = oddMeaning(e);
    if(!g || g === own || ODD_NEAR.has(own + " " + g) || seen.has(m)) continue;
    seen.add(m); (out[g] = out[g] || []).push(e);
  }
  for(const g in out) if(out[g].length < 3) delete out[g];
  return out;
}
if(window.__PGM_TEST) window.__odd = {ODD_GROUPS, ODD_NEAR, ODD_OF, oddGroup, oddMeaning, oddSets, get VMAP(){ return VMAP; }, genVocab:(st, plan) => genVocab(st, plan)};
