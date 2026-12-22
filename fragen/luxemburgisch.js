/* Lern-Zoo – Fragen-Paket LËTZEBUERGESCH
   Alle Wörter und Sätze sind für den Lern-Zoo selbst zusammengestellt, Schreibweise nach bestem Wissen
   (n-Regel beachtet: „Ech hunn Honger“, aber „Ech hu keng Zäit“). Fehler bitte einfach in der Zeile verbessern.
   Wörter: Lëtzebuergesch|Deutsch|Bild|ab Klasse|Gruppe
   Sätze:  Lëtzebuergesch|Deutsch|ab Klasse */
(window.LZ_MORE=window.LZ_MORE||[]).push(function(){
const E=lzE, mix=lzMix, others=lzOthers;

/* Gruppen für die vorhandenen Wörter */
const TH0={tier:"Hond Kaz Päerd Kou Schof Maus Vull Fësch Schwäin Hong Hues Fuuss Bier", faarf:"rout blo giel gréng schwaarz wäiss brong",
  fam:"Mamm Papp Bomi Bopi Brudder Schwëster", kierper:"Kapp Nues Mond Ouer Fouss Hand", iessen:"Brout Kéis Mëllech Waasser Apel Ee Gromperen Kuch",
  haus:"Haus Dier Fënster Dësch Stull Bett", schoul:"Schoul", stad:"Vëlo Auto", natur:"Sonn Reen Schnéi Bam Blumm Stär"};
Object.keys(TH0).forEach(k=>TH0[k].split(" ").forEach(w=>{ const v=LB_VOC.find(x=>x.lb===w); if(v) v.th=k; }));
LB_VOC.forEach(v=>{ if(!v.th) v.th="gruss"; });

const VOC=`Geess|Ziege|🐐|1|tier
Int|Ente|🦆|1|tier
Gäns|Gans|🪿|3|tier
Hunn|Hahn|🐓|2|tier
Kallef|Kalb|🐮|2|tier
Wollef|Wolf|🐺|1|tier
Léiw|Löwe|🦁|1|tier
Elefant|Elefant|🐘|1|tier
Af|Affe|🐒|1|tier
Schlaang|Schlange|🐍|1|tier
Fräsch|Frosch|🐸|1|tier
Bei|Biene|🐝|1|tier
Päiperlek|Schmetterling|🦋|1|tier
Spann|Spinne|🕷️|2|tier
Schleek|Schnecke|🐌|1|tier
Kéisécker|Igel|🦔|2|tier
Kaweechelchen|Eichhörnchen|🐿️|2|tier
Réi|Reh|🦌|2|tier
Eil|Eule|🦉|1|tier
Dauf|Taube|🕊️|2|tier
Kanéngchen|Kaninchen|🐰|2|tier
Giraff|Giraffe|🦒|1|tier
Tiger|Tiger|🐅|1|tier
Zebra|Zebra|🦓|2|tier
Pinguin|Pinguin|🐧|2|tier
Kaméil|Kamel|🐫|3|tier
Krokodil|Krokodil|🐊|2|tier
Seechomes|Ameise|🐜|3|tier
Flantermaus|Fledermaus|🦇|3|tier
Himmelsdéierchen|Marienkäfer|🐞|3|tier
Wal|Wal|🐋|2|tier
Delfin|Delfin|🐬|3|tier
Kriibs|Krebs|🦀|3|tier
Papagei|Papagei|🦜|3|tier
Wëllschwäin|Wildschwein|🐗|3|tier
Déier|Tier|🐾|1|tier
orange|orange|🟠|1|faarf
rosa|rosa|🌸|1|faarf
gro|grau|🐘|2|faarf
mof|lila|🟣|2|faarf
hellblo|hellblau|🩵|3|faarf
donkelrout|dunkelrot|🍷|4|faarf
Kand|Kind|🧒|1|fam
Kanner|Kinder|👧|2|fam
Bouf|Junge|👦|1|fam
Meedchen|Mädchen|👧|1|fam
Monni|Onkel|🧔|2|fam
Tatta|Tante|👩‍🦰|2|fam
Frënd|Freund|🤝|1|fam
Frëndin|Freundin|👭|2|fam
Famill|Familie|👨‍👩‍👧|1|fam
Puppelchen|Baby|👶|1|fam
Mann|Mann|👨|1|fam
Fra|Frau|👩|1|fam
Elteren|Eltern|👫|2|fam
Noper|Nachbar|🏘️|4|fam
A|Auge|👁️|1|kierper
Aen|Augen|👀|2|kierper
Hoer|Haare|💇|1|kierper
Zant|Zahn|🦷|1|kierper
Zänn|Zähne|😁|2|kierper
Aarm|Arm|💪|1|kierper
Been|Bein|🦵|1|kierper
Fanger|Finger|☝️|1|kierper
Bauch|Bauch|🫃|2|kierper
Réck|Rücken||3|kierper
Häerz|Herz|❤️|1|kierper
Hals|Hals||3|kierper
Knéi|Knie||3|kierper
Zong|Zunge|👅|2|kierper
Gesiicht|Gesicht|😊|2|kierper
Schëller|Schulter||4|kierper
Hänn|Hände|🙌|2|kierper
Féiss|Füße|👣|2|kierper
Botter|Butter|🧈|2|iessen
Fleesch|Fleisch|🥩|2|iessen
Zopp|Suppe|🍲|1|iessen
Bir|Birne|🍐|1|iessen
Kiischt|Kirsche|🍒|1|iessen
Äerdbier|Erdbeere|🍓|1|iessen
Banann|Banane|🍌|1|iessen
Zitroun|Zitrone|🍋|1|iessen
Drauwen|Trauben|🍇|2|iessen
Muert|Karotte|🥕|1|iessen
Tomat|Tomate|🍅|1|iessen
Zalot|Salat|🥗|2|iessen
Räis|Reis|🍚|2|iessen
Nuddelen|Nudeln|🍝|1|iessen
Zocker|Zucker||3|iessen
Salz|Salz|🧂|2|iessen
Hunneg|Honig|🍯|2|iessen
Schockela|Schokolade|🍫|1|iessen
Glace|Eis zum Essen|🍦|1|iessen
Jus|Saft|🧃|1|iessen
Téi|Tee|🍵|2|iessen
Kaffi|Kaffee|☕|2|iessen
Wurscht|Wurst|🌭|2|iessen
Ham|Schinken|🍖|3|iessen
Fritten|Pommes|🍟|1|iessen
Zwiwwel|Zwiebel|🧅|3|iessen
Nëss|Nüsse|🌰|2|iessen
Kamell|Bonbon|🍬|1|iessen
Kichelchen|Keks|🍪|1|iessen
Paangech|Pfannkuchen|🥞|2|iessen
Gebeess|Marmelade||4|iessen
Moieskaffi|Frühstück|🥐|3|iessen
Mëttegiessen|Mittagessen|🍽️|3|iessen
Kichen|Küche|🍳|2|haus
Zëmmer|Zimmer||2|haus
Buedzëmmer|Badezimmer|🛁|3|haus
Stuff|Wohnzimmer|🛋️|3|haus
Gaart|Garten|🌷|1|haus
Daach|Dach||2|haus
Trap|Treppe||3|haus
Luucht|Lampe|💡|1|haus
Schlëssel|Schlüssel|🔑|1|haus
Auer|Uhr|🕐|1|haus
Spigel|Spiegel|🪞|3|haus
Schaf|Schrank|🗄️|3|haus
Teller|Teller||2|haus
Läffel|Löffel|🥄|2|haus
Forschett|Gabel|🍴|2|haus
Messer|Messer|🔪|2|haus
Glas|Glas|🥛|2|haus
Taass|Tasse|☕|3|haus
Fläsch|Flasche|🍼|2|haus
Telefon|Telefon|📱|1|haus
Tëlee|Fernseher|📺|1|haus
Mauer|Mauer|🧱|3|haus
Keller|Keller||3|haus
Späicher|Dachboden||4|haus
Këssen|Kissen||3|haus
Handduch|Handtuch||3|haus
Seef|Seife|🧼|2|haus
Buch|Buch|📕|1|schoul
Bild|Bild|🖼️|1|schoul
Joffer|Lehrerin|👩‍🏫|1|schoul
Schoulmeeschter|Lehrer|👨‍🏫|2|schoul
Bläistëft|Bleistift|✏️|1|schoul
Heft|Heft|📓|1|schoul
Pabeier|Papier|📄|2|schoul
Schéier|Schere|✂️|1|schoul
Pech|Kleber||2|schoul
Gummi|Radiergummi||2|schoul
Schoulsak|Schultasche|🎒|1|schoul
Klass|Klasse||2|schoul
Tafel|Tafel||2|schoul
Paus|Pause|🔔|1|schoul
Hausaufgab|Hausaufgabe|📝|2|schoul
Faarf|Farbe|🎨|1|schoul
Pinsel|Pinsel|🖌️|2|schoul
Lineal|Lineal|📏|2|schoul
Spill|Spiel|🎲|1|schoul
Ball|Ball|⚽|1|schoul
Lidd|Lied|🎵|2|schoul
Zuel|Zahl|🔢|2|schoul
Buschtaf|Buchstabe|🔤|2|schoul
Wuert|Wort||3|schoul
Saz|Satz||3|schoul
Fro|Frage|❓|3|schoul
Äntwert|Antwort||4|schoul
Feeler|Fehler||4|schoul
Geschicht|Geschichte|📖|3|schoul
Sprooch|Sprache|🗣️|4|schoul
Mound|Mond am Himmel|🌙|1|natur
Wollek|Wolke|☁️|1|natur
Wand|Wind|💨|2|natur
Himmel|Himmel||2|natur
Bësch|Wald|🌲|1|natur
Bierg|Berg|⛰️|2|natur
Floss|Fluss|🏞️|3|natur
Mier|Meer|🌊|2|natur
Séi|See||3|natur
Wiss|Wiese||3|natur
Gras|Gras|🌱|2|natur
Blat|Blatt|🍃|2|natur
Steen|Stein|🪨|2|natur
Feier|Feuer|🔥|1|natur
Äis|Eis (gefrorenes Wasser)|🧊|2|natur
Donnerwieder|Gewitter|⛈️|3|natur
Reebou|Regenbogen|🌈|1|natur
Wieder|Wetter|🌤️|2|natur
Loft|Luft||4|natur
Äerd|Erde|🌍|2|natur
Summer|Sommer|🏖️|2|natur
Wanter|Winter|⛄|2|natur
Fréijoer|Frühling|🌷|3|natur
Hierscht|Herbst|🍂|3|natur
Niwwel|Nebel|🌫️|4|natur
Stuerm|Sturm|🌪️|4|natur
Blëtz|Blitz|⚡|3|natur
Rous|Rose|🌹|2|natur
Planz|Pflanze|🪴|3|natur
Schong|Schuhe|👟|1|kleeder
Box|Hose|👖|1|kleeder
Hiem|Hemd|👔|2|kleeder
Kleed|Kleid|👗|1|kleeder
Mutz|Mütze|🧢|1|kleeder
Hutt|Hut|🎩|1|kleeder
Mantel|Mantel|🧥|2|kleeder
Strëmp|Strümpfe|🧦|1|kleeder
Händschen|Handschuhe|🧤|2|kleeder
Schal|Schal|🧣|2|kleeder
Pullover|Pullover||2|kleeder
Brëll|Brille|👓|1|kleeder
Prabbeli|Regenschirm|☂️|1|kleeder
Stiwwelen|Stiefel|👢|2|kleeder
Täsch|Tasche|👜|2|kleeder
Zuch|Zug|🚆|1|stad
Bus|Bus|🚌|1|stad
Fliger|Flugzeug|✈️|1|stad
Schëff|Schiff|🚢|1|stad
Camion|Lastwagen|🚚|2|stad
Strooss|Straße|🛣️|2|stad
Bréck|Brücke|🌉|2|stad
Stad|Stadt|🏙️|2|stad
Duerf|Dorf|🏡|2|stad
Geschäft|Geschäft|🏪|2|stad
Kierch|Kirche|⛪|2|stad
Spidol|Krankenhaus|🏥|2|stad
Gare|Bahnhof|🚉|2|stad
Spillplaz|Spielplatz|🎠|1|stad
Schwämm|Schwimmbad|🏊|2|stad
Bäcker|Bäcker|🥖|2|stad
Dokter|Arzt|🩺|2|stad
Pompjeeën|Feuerwehr|🚒|2|stad
Police|Polizei|🚓|1|stad
Bauer|Bauer|👨‍🌾|2|stad
Schlass|Schloss|🏰|2|stad
Maart|Markt||3|stad
Bauerenhaff|Bauernhof|🚜|2|stad
Suen|Geld|💶|2|stad
Bréif|Brief|✉️|2|stad
Wee|Weg||3|stad
Lëtzebuerg|Luxemburg|🇱🇺|1|stad
Däitschland|Deutschland|🇩🇪|2|stad
Frankräich|Frankreich|🇫🇷|2|stad
d'Belsch|Belgien|🇧🇪|3|stad
iessen|essen|🍽️|2|verb
drénken|trinken|🥤|2|verb
schlofen|schlafen|😴|2|verb
spillen|spielen|🎮|2|verb
lafen|laufen|🏃|2|verb
goen|gehen|🚶|2|verb
schwammen|schwimmen|🏊|2|verb
sangen|singen|🎤|2|verb
danzen|tanzen|💃|2|verb
liesen|lesen|📖|2|verb
schreiwen|schreiben|✍️|2|verb
molen|malen|🎨|2|verb
rechnen|rechnen|➕|3|verb
laachen|lachen|😂|2|verb
kräischen|weinen|😢|3|verb
kucken|schauen|👀|3|verb
lauschteren|zuhören|👂|3|verb
schwätzen|sprechen|🗣️|3|verb
léieren|lernen|📚|3|verb
schaffen|arbeiten|🔨|3|verb
kachen|kochen|🍳|3|verb
wäschen|waschen|🧼|3|verb
hëllefen|helfen|🤝|3|verb
kafen|kaufen|🛒|3|verb
sprangen|springen|🤸|3|verb
fueren|fahren|🚗|3|verb
fléien|fliegen|🕊️|3|verb
sëtzen|sitzen|🪑|4|verb
stoen|stehen|🧍|4|verb
ginn|geben|🎁|4|verb
huelen|nehmen||4|verb
maachen|machen||3|verb
froen|fragen|❓|4|verb
äntweren|antworten||4|verb
botzen|putzen|🧹|4|verb
dreemen|träumen|💭|4|verb
waarden|warten|⏳|4|verb
sichen|suchen|🔍|4|verb
fannen|finden||4|verb
wunnen|wohnen|🏠|4|verb
heeschen|heißen||4|verb
bleiwen|bleiben||5|verb
falen|fallen||5|verb
ruffen|rufen|📣|5|verb
denken|denken|🤔|4|verb
wëssen|wissen||5|verb
grouss|groß|🐘|1|adj
kleng|klein|🐜|1|adj
al|alt|👴|2|adj
nei|neu|✨|2|adj
jonk|jung|👶|3|adj
schéin|schön|🌺|2|adj
gutt|gut|👍|1|adj
schlecht|schlecht|👎|2|adj
séier|schnell|⚡|3|adj
lues|langsam|🐢|3|adj
waarm|warm|🌡️|2|adj
kal|kalt|🥶|2|adj
haart|laut|🔊|3|adj
roueg|ruhig|🤫|3|adj
frou|froh|😀|2|adj
traureg|traurig|😢|2|adj
midd|müde|😴|2|adj
krank|krank|🤒|2|adj
gesond|gesund|💪|3|adj
hongreg|hungrig|😋|3|adj
déck|dick||3|adj
dënn|dünn||3|adj
laang|lang|📏|3|adj
kuerz|kurz||3|adj
schwéier|schwer|🏋️|3|adj
liicht|leicht|🪶|3|adj
propper|sauber|✨|4|adj
knaschteg|schmutzig||4|adj
léif|lieb|🥰|2|adj
béis|böse|😠|3|adj
räich|reich|💰|4|adj
aarm|arm (wenig Geld)||4|adj
voll|voll||3|adj
eidel|leer||4|adj
séiss|süß|🍭|3|adj
sauer|sauer|🍋|3|adj
naass|nass|💦|3|adj
dréchen|trocken||4|adj
hell|hell|💡|3|adj
däischter|dunkel|🌑|4|adj
richteg|richtig|✅|3|adj
falsch|falsch|❌|3|adj
einfach|einfach||4|adj
schwiereg|schwierig||4|adj
lëschteg|lustig|🤣|3|adj
flott|toll|👍|3|adj
deier|teuer|💶|4|adj
bëlleg|billig||4|adj
Dag|Tag|🌞|2|zait
Nuecht|Nacht|🌃|2|zait
Owend|Abend|🌆|3|zait
Mëtteg|Mittag||3|zait
Woch|Woche||3|zait
Mount|Monat|📅|3|zait
Joer|Jahr||3|zait
haut|heute||3|zait
muer|morgen||3|zait
gëschter|gestern||3|zait
elo|jetzt||4|zait
Stonn|Stunde||4|zait
Minutt|Minute||4|zait
Gebuertsdag|Geburtstag|🎂|2|zait
Chrëschtdag|Weihnachten|🎄|2|zait
Ouschteren|Ostern|🐣|2|zait
Vakanz|Ferien|🏖️|2|zait
Kleeschen|Nikolaus|🎅|2|zait
Fuesent|Fastnacht|🎭|3|zait
Weekend|Wochenende||3|zait
ëmmer|immer||4|zait
ni|nie||4|zait
dacks|oft||5|zait
heiansdo|manchmal||5|zait
fréi|früh||4|zait
spéit|spät||4|zait
geschwënn|bald||5|zait
an|und||3|kleng
oder|oder||4|kleng
awer|aber||4|kleng
well|weil||5|kleng
mat|mit||4|kleng
ouni|ohne||5|kleng
fir|für||4|kleng
vill|viel||3|kleng
wéineg|wenig||4|kleng
hei|hier||4|kleng
do|dort||4|kleng
uewen|oben|⬆️|4|kleng
ënnen|unten|⬇️|4|kleng
lénks|links|⬅️|3|kleng
riets|rechts|➡️|3|kleng
bannen|drinnen||5|kleng
dobaussen|draußen||5|kleng
vläicht|vielleicht||5|kleng
eppes|etwas||5|kleng
näischt|nichts||5|kleng
jiddereen|jeder||6|kleng
keen|keiner||5|kleng
firwat|warum||4|kleng
wéini|wann||4|kleng
wou|wo||4|kleng
wien|wer||4|kleng
wat|was||4|kleng
wéi|wie||4|kleng
Villmools Merci|Vielen Dank|🙏|2|gruss
Gär geschitt|Gern geschehen||4|gruss
Gudden Appetit|Guten Appetit|🍽️|2|gruss
Bis geschwënn|Bis bald||4|gruss
Vill Gléck|Viel Glück|🍀|3|gruss
Schlof gutt|Schlaf gut|😴|2|gruss
Schéi Vakanz|Schöne Ferien|🏖️|3|gruss
Schéi Chrëschtdeeg|Frohe Weihnachten|🎄|3|gruss`;
const have=new Set(LB_VOC.map(v=>v.lb));
rows(VOC).forEach(r=>{ if(!have.has(r[0])){ have.add(r[0]); LB_VOC.push({lb:r[0], de:r[1], e:r[2], g:+r[3], th:r[4]}); } });

const TH_NAME={tier:"Déieren (Tiere)", iessen:"Iessen an Drénken (Essen und Trinken)", kierper:"Kierper (Körper)", fam:"Famill a Leit (Familie und Leute)",
  haus:"Doheem (Zuhause)", schoul:"Schoul (Schule)", natur:"Natur a Wieder (Natur und Wetter)", kleeder:"Kleeder (Kleidung)", stad:"Stad a Verkéier (Stadt und Verkehr)", faarf:"Faarwen (Farben)"};
const pool=g=>LB_VOC.filter(v=>v.g<=g);
/* Ablenker: lieber aus derselben Gruppe, nie dasselbe Bild oder dieselbe Übersetzung */
function dist(R, P, v, n){ const same=P.filter(x=>x!==v && x.th===v.th && x.de!==v.de && x.lb!==v.lb && (!v.e || x.e!==v.e)); const rest=P.filter(x=>x!==v && x.th!==v.th && x.de!==v.de && x.lb!==v.lb && (!v.e || x.e!==v.e));
  const out=R.sample(same, Math.min(same.length, R.int(1,n))); return out.concat(R.sample(rest, n-out.length)).slice(0,n); }

/* ---------- Wierder: neue Formen ---------- */
more("l_vokabel", 2.2, function(R,c){ const P=pool(c.g).filter(v=>v.e && TH_NAME[v.th] || v.th==="verb" && v.e); const v=R.pick(P); const o=dist(R,P,v,3);
  return {kind:"choice", q:"Wéi heescht dat op Lëtzebuergesch? (Wie heißt das auf Luxemburgisch?)", show:E(v.e), opts:R.shuf([v.lb,...o.map(x=>x.lb)]), ans:v.lb, optLang:"lb-LU", cols:2, say:"Wie heißt das auf Luxemburgisch?", expl:v.lb+" = "+v.de, key:"lbbild|"+v.lb}; });
more("l_vokabel", 1.6, function(R,c){ const P=pool(c.g); const v=R.pick(P); const ok=R.chance(.5); const w=ok?v:dist(R,P,v,1)[0];
  return {kind:"tf", q:"Stëmmt dat? (Stimmt das?)", show:`<div class="midtxt"><b>${v.lb}</b> heißt auf Deutsch <b>${w.de}</b>.</div>`, ans:ok, sayLb:v.lb, say:"Stimmt das? "+v.lb+" heißt auf Deutsch "+w.de+".", expl:v.lb+" = "+v.de, key:"lbtf|"+v.lb+"|"+w.de}; });
more("l_vokabel", 1.4, function(R,c){ const ks=Object.keys(TH_NAME).concat(["verb","adj"]); const k=R.pick(ks); const A=pool(c.g).filter(v=>v.th===k), B=pool(c.g).filter(v=>v.th!==k && v.th!=="gruss" && v.th!=="kleng" && v.th!=="zait");
  if(A.length<5 || B.length<3) return null; const three=R.sample(A,3), odd=R.pick(B); const nm={verb:"Tunwörter", adj:"Wiewörter"}[k]||TH_NAME[k].replace(/^.*\((.*)\)$/,"$1");
  return {kind:"choice", q:"Wat passt net dobäi? (Was passt nicht dazu?)", opts:R.shuf([odd.lb,...three.map(x=>x.lb)]), ans:odd.lb, optLang:"lb-LU", cols:2, say:"Welches Wort passt nicht zu den anderen?",
    expl:three.map(x=>x.lb+" ("+x.de+")").join(", ")+" gehören zu „"+nm+"“. "+odd.lb+" heißt "+odd.de+".", key:"lbodd|"+odd.lb+"|"+three.map(x=>x.lb).sort().join(",")}; }, 2, 6);
more("l_vokabel", 1.2, function(R,c){ const P=pool(c.g).filter(v=>v.e && v.th!=="gruss"); const sel=[]; R.shuf(P).forEach(v=>{ if(sel.length<4 && !sel.some(s=>s.e===v.e||s.de===v.de)) sel.push(v); });
  return {kind:"match", q:"Verbann d'Bild mam Wuert. (Verbinde Bild und Wort.)", pairs:sel.map(v=>[v.e,v.lb]), say:"Verbinde jedes Bild mit dem luxemburgischen Wort."}; });
more("l_vokabel", 1.2, function(R,c){ const P=pool(c.g).filter(v=>/^[A-Za-zäëéèöüÄËÉ]{3,9}$/.test(v.lb) && v.lb!==v.de); const v=R.pick(P);
  return {kind:"letters", q:"Schreif d'Wuert op Lëtzebuergesch. (Schreibe das Wort auf Luxemburgisch.)", word:v.lb, hint:(v.e?v.e+" ":"")+v.de, lang:"lb-LU", say:"Schreibe auf Luxemburgisch: "+v.de+".", key:"lbschr|"+v.lb}; }, 2, 6);

/* ---------- Wierder sortéieren ---------- */
skill({id:"l_gruppen", sub:"lb", name:"Wierder sortéieren", g:[1,6], gen(R,c){ const ks=Object.keys(TH_NAME).filter(k=>pool(c.g).filter(v=>v.th===k).length>=6); const n=c.g<=2?2:3; const sel=R.sample(ks,n); const G={};
  if(R.chance(.3)){ const k=R.pick(ks), v=R.pick(pool(c.g).filter(x=>x.th===k)); return choiceQ(R, "Wou gehéiert d'Wuert hin? (Wohin gehört das Wort?)", TH_NAME[k], R.sample(ks.filter(x=>x!==k),3).map(x=>TH_NAME[x]), {show:`<div class="bigtxt">${v.lb}</div>`, cols:1, nosay:true, sayLb:v.lb, say:"Wohin gehört das Wort?", expl:v.lb+" = "+v.de, key:"lbgrp|"+v.lb}); }
  sel.forEach(k=>G[TH_NAME[k]]=pool(c.g).filter(v=>v.th===k).map(v=>c.g<=1&&v.e?v.e+" "+v.lb:v.lb));
  const t=sortTask("Sortéier d'Wierder. (Sortiere die Wörter.)", G, R, n===2?3:2); t.say="Sortiere die luxemburgischen Wörter."; return t; }});
TIPS_MORE.l_gruppen="Lies das Wort laut. Viele luxemburgische Wörter klingen fast wie im Deutschen: Geess – Geiß (Ziege), Bësch – Busch (Wald).";

/* ---------- Géigendeel ---------- */
const OPP=rows(`grouss|kleng|3
al|nei|3
al|jonk|4
gutt|schlecht|3
séier|lues|3
waarm|kal|3
haart|roueg|4
frou|traureg|3
krank|gesond|3
déck|dënn|4
laang|kuerz|3
schwéier|liicht|4
propper|knaschteg|4
léif|béis|3
räich|aarm|5
voll|eidel|4
séiss|sauer|4
naass|dréchen|4
hell|däischter|4
richteg|falsch|3
einfach|schwiereg|5
deier|bëlleg|5
Dag|Nuecht|3
Summer|Wanter|3
jo|neen|3
uewen|ënnen|4
lénks|riets|3
vill|wéineg|4
ëmmer|ni|4
fréi|spéit|4
bannen|dobaussen|5
Mamm|Papp|3
Bouf|Meedchen|3
Fro|Äntwert|4
laachen|kräischen|4
froen|äntweren|5
ginn|huelen|5
sëtzen|stoen|5`);
const deOf=w=>{ const v=LB_VOC.find(x=>x.lb===w||x.lb.toLowerCase()===w); return v?v.de:w; };
skill({id:"l_geigendeel", sub:"lb", name:"Géigendeel (Gegenteil)", g:[3,6], gen(R,c){ const P=OPP.filter(p=>+p[2]<=c.g); const p=R.pick(P); const t=R.int(0,3);
  const all=uniq(P.flatMap(x=>[x[0],x[1]]));
  if(t<=1){ const a=p[t], b=p[1-t]; return choiceQ(R, `Wat ass de Géigendeel vu(n) <b>${a}</b>? (Was ist das Gegenteil?)`, b, R.sample(all.filter(x=>x!==a && x!==b && !P.some(q=>(q[0]===a&&q[1]===x)||(q[1]===a&&q[0]===x))),3), {optLang:"lb-LU", cols:2, sayLb:a, say:"Was ist das Gegenteil von diesem Wort?", expl:a+" ("+deOf(a)+") – "+b+" ("+deOf(b)+")", key:"lbopp|"+a}); }
  if(t===2){ const sel=[]; R.shuf(P).forEach(x=>{ if(sel.length<4 && !sel.some(s=>s.includes(x[0])||s.includes(x[1]))) sel.push(x); }); return {kind:"match", q:"Verbann d'Géigendeeler. (Verbinde die Gegenteile.)", pairs:sel.map(x=>[x[0],x[1]]), say:"Verbinde die Gegenteile."}; }
  const ok=R.chance(.5); const w=ok?p[1]:R.pick(all.filter(x=>x!==p[0] && x!==p[1] && !P.some(q=>(q[0]===p[0]&&q[1]===x)||(q[1]===p[0]&&q[0]===x))));
  return {kind:"tf", q:"Stëmmt dat? (Stimmt das?)", show:`<div class="midtxt"><b>${p[0]}</b> ass de Géigendeel vu(n) <b>${w}</b>.</div>`, ans:ok, say:"Stimmt das? Sind diese zwei Wörter Gegenteile?", sayLb:p[0]+" – "+w, expl:p[0]+" ("+deOf(p[0])+") – "+p[1]+" ("+deOf(p[1])+")", key:"lbopptf|"+p[0]+"|"+w}; }});
TIPS_MORE.l_geigendeel="Géigendeel heißt Gegenteil: grouss – kleng, waarm – kal, Dag – Nuecht.";

/* ---------- Zuelen bis 100 ---------- */
(function(){ const one=["","een","zwee","dräi","véier","fënnef","sechs","siwen","aacht","néng"], ten={3:"drësseg",4:"véierzeg",5:"fofzeg",6:"sechzeg",7:"siwwenzeg",8:"achtzeg",9:"nonzeg"}; ten[2]="zwanzeg";
  for(let n=21;n<=99;n++){ const t=Math.floor(n/10), u=n%10; if(!u){ LB_NUM[n]=ten[t]; continue; } const keepN=/^[ndtzhaeiouäëé]/.test(ten[t]); LB_NUM[n]=one[u]+(keepN?"an":"a")+ten[t]; }
  LB_NUM[100]="honnert"; })();
const THING=[["🍎","Äppel"],["⭐","Stären"],["🐟","Fësch"],["🌸","Blummen"],["⚽","Bäll"],["🐝","Beien"]];
more("l_zuelen", 1.5, function(R,c){ const max=c.g===1?10:12; const n=R.int(1,max); const th=R.pick(THING); const w=uniq([n+1>max?n-2:n+1, n-1||n+2, n+2>max?n-3:n+2]).filter(x=>x>0 && x!==n).slice(0,3);
  return {kind:"choice", q:"Wéi vill sinn dat? (Wie viele sind das?)", show:`<div class="emo" style="font-size:34px;line-height:1.25">${th[0].repeat(n)}</div>`, opts:R.shuf([n,...w]).map(x=>LB_NUM[x]), ans:LB_NUM[n], optLang:"lb-LU", cols:2, say:"Zähle. Wie heißt die Zahl auf Luxemburgisch?", expl:n+" = "+LB_NUM[n], key:"lbzaehl|"+n}; });
more("l_zuelen", 1.2, function(R,c){ const max=c.g===1?10:20; const st=R.int(1,max-3); const seq=[st,st+1,st+2,st+3]; if(R.chance(.5)) return {kind:"order", q:"Bréng d'Zuelen an déi richteg Reiefolleg. (Ordne von klein nach groß.)", items:seq.map(x=>LB_NUM[x]), joiner:" , ", lang:"lb-LU", say:"Ordne die Zahlen von klein nach groß."};
  const n=R.int(2,max-1), up=R.chance(.5); const r=up?n+1:n-1; return choiceQ(R, up?"Wéi eng Zuel kënnt duerno? (Welche Zahl kommt danach?)":"Wéi eng Zuel kënnt virdrun? (Welche Zahl kommt davor?)", LB_NUM[r], uniq([n+2>max?n-2:n+2, up?n-1:n+1, n]).filter(x=>x!==r).map(x=>LB_NUM[x]), {show:`<div class="bigtxt">${LB_NUM[n]}</div>`, optLang:"lb-LU", cols:2, nosay:true, sayLb:LB_NUM[n], say:up?"Welche Zahl kommt danach?":"Welche Zahl kommt davor?", expl:LB_NUM[n]+" = "+n+", "+LB_NUM[r]+" = "+r}); });
skill({id:"l_zuelen2", sub:"lb", name:"Zuele bis 100", g:[3,6], gen:mix([
  [3,6,function(R,c){ const n=R.int(21,c.g===3?60:100); const w=uniq([n%10&&n<91?n+10:n-10, +String(n).split("").reverse().join("")||n+1, n+1>100?n-1:n+1, n-1]).filter(x=>x!==n && x>=10 && x<=100).slice(0,3);
    if(R.chance(.5)) return {kind:"choice", q:"Wéi eng Zuel ass dat? (Welche Zahl ist das?)", show:`<div class="midtxt">${LB_NUM[n]}</div>`, opts:R.shuf([n,...w]).map(String), ans:String(n), cols:4, nosay:true, sayLb:LB_NUM[n], say:"Welche Zahl ist das?", expl:LB_NUM[n]+" = "+n};
    return {kind:"choice", q:"Wéi seet een dës Zuel? (Wie sagt man diese Zahl?)", show:`<div class="bigtxt">${n}</div>`, opts:R.shuf([n,...w]).map(x=>LB_NUM[x]), ans:LB_NUM[n], optLang:"lb-LU", cols:1, say:"Wie sagt man "+n+" auf Luxemburgisch?", expl:n+" = "+LB_NUM[n]}; },2],
  [3,6,function(R,c){ const a=R.int(2,c.g===3?9:12), b=R.int(1,c.g===3?9:8), plus=R.chance(.6)||a<=b; const r=plus?a+b:a-b; const w=uniq([r+1,r-1,r+2,r-2,r-3]).filter(x=>x>0 && x!==r && x<=20).slice(0,3);
    return {kind:"choice", q:"Rechen op Lëtzebuergesch. (Rechne auf Luxemburgisch.)", show:`<div class="midtxt">${LB_NUM[a]} ${plus?"plus":"minus"} ${LB_NUM[b]} ass …</div>`, opts:R.shuf([r,...w]).map(x=>LB_NUM[x]), ans:LB_NUM[r], optLang:"lb-LU", cols:2, nosay:true, sayLb:LB_NUM[a]+(plus?" plus ":" minus ")+LB_NUM[b], say:"Rechne auf Luxemburgisch.", expl:a+(plus?" + ":" − ")+b+" = "+r+" ("+LB_NUM[r]+")"}; },1.4],
  [4,6,function(R,c){ const t=R.int(3,9)*10, ok=R.chance(.5); const n=t+R.int(1,9); const m=ok?n:(R.chance(.5)?+String(n).split("").reverse().join(""):n+R.pick([-10,10,1,-1])); if(m===n&&!ok || m<21 || m>99) return null;
    return {kind:"tf", q:"Stëmmt dat? (Stimmt das?)", show:`<div class="midtxt"><b>${LB_NUM[n]}</b> = <b>${m}</b></div>`, ans:m===n, sayLb:LB_NUM[n], say:"Stimmt das?", expl:LB_NUM[n]+" = "+n}; },1]]) });
TIPS_MORE.l_zuelen2="Wie im Deutschen kommt zuerst der Einer: zweeanzwanzeg = zwei-und-zwanzig = 22. Die Zehner: zwanzeg, drësseg, véierzeg, fofzeg, sechzeg, siwwenzeg, achtzeg, nonzeg.";

/* ---------- Méint, Deeg, Joreszäiten ---------- */
const LB_MON=["Januar","Februar","Mäerz","Abrëll","Mee","Juni","Juli","August","September","Oktober","November","Dezember"];
const DE_DAYS=["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"];
more("l_deeg", 1.2, function(R,c){ const i=R.int(0,6), up=R.chance(.5); const r=LB_DAYS[(i+(up?1:6))%7];
  return choiceQ(R, up?`Wéi een Dag kënnt nom <b>${LB_DAYS[i]}</b>? (Welcher Tag kommt danach?)`:`Wéi een Dag kënnt virum <b>${LB_DAYS[i]}</b>? (Welcher Tag kommt davor?)`, r, R.sample(LB_DAYS.filter(d=>d!==r && d!==LB_DAYS[i]),3), {optLang:"lb-LU", cols:2, sayLb:LB_DAYS[i], say:up?"Welcher Tag kommt nach diesem Tag?":"Welcher Tag kommt vor diesem Tag?", expl:LB_DAYS.join(", ")}); });
more("l_deeg", 1.2, function(R,c){ const i=R.int(0,6); if(R.chance(.5)) return choiceQ(R, `Wéi heescht <b>${DE_DAYS[i]}</b> op Lëtzebuergesch?`, LB_DAYS[i], R.sample(LB_DAYS.filter((_,j)=>j!==i),3), {optLang:"lb-LU", cols:2, say:"Wie heißt "+DE_DAYS[i]+" auf Luxemburgisch?", expl:DE_DAYS[i]+" = "+LB_DAYS[i]});
  const sel=R.sample([0,1,2,3,4,5,6],4); return {kind:"match", q:"Verbann d'Deeg. (Verbinde die Tage.)", pairs:sel.map(j=>[LB_DAYS[j],DE_DAYS[j]]), say:"Verbinde die Wochentage."}; });
more("l_deeg", 2.4, function(R,c){ const t=R.int(0,3), i=R.int(0,11);
  if(t===0){ const st=R.int(0,8); return {kind:"order", q:"Bréng d'Méint an déi richteg Reiefolleg. (Ordne die Monate.)", items:LB_MON.slice(st,st+4), joiner:" , ", lang:"lb-LU", say:"Ordne die Monate."}; }
  if(t===1){ const up=R.chance(.5); const r=LB_MON[(i+(up?1:11))%12]; return choiceQ(R, up?`Wéi ee Mount kënnt nom <b>${LB_MON[i]}</b>? (Welcher Monat kommt danach?)`:`Wéi ee Mount kënnt virum <b>${LB_MON[i]}</b>? (Welcher Monat kommt davor?)`, r, R.sample(LB_MON.filter(m=>m!==r && m!==LB_MON[i]),3), {optLang:"lb-LU", cols:2, sayLb:LB_MON[i], say:up?"Welcher Monat kommt danach?":"Welcher Monat kommt davor?"}); }
  if(t===2) return choiceQ(R, "Wéi ee Mount ass dat? (Welcher Monat ist das?)", MON_LONG[i], R.sample(MON_LONG.filter((_,j)=>j!==i),3), {show:`<div class="bigtxt">${LB_MON[i]}</div>`, cols:2, nosay:true, sayLb:LB_MON[i], say:"Welcher Monat ist das?"});
  const S=[["Wanter","Dezember, Januar, Februar"],["Fréijoer","Mäerz, Abrëll, Mee"],["Summer","Juni, Juli, August"],["Hierscht","September, Oktober, November"]]; const mo=[11,0,1,2,3,4,5,6,7,8,9,10]; const k=R.int(0,11); const s=S[Math.floor(k/3)];
  return choiceQ(R, `A wéi enger Joreszäit läit de Mount <b>${LB_MON[mo[k]]}</b>? (In welcher Jahreszeit liegt der Monat?)`, s[0], S.filter(x=>x!==s).map(x=>x[0]), {optLang:"lb-LU", cols:2, say:"In welcher Jahreszeit liegt dieser Monat?", sayLb:LB_MON[mo[k]], expl:s[0]+": "+s[1]}); }, 3, 6);

/* ---------- Sätz ---------- */
const PH=`Wéi geet et dir?|Wie geht es dir?|3
Mir geet et gutt.|Mir geht es gut.|3
Ech si midd.|Ich bin müde.|3
Ech si frou.|Ich bin froh.|3
Dat ass mäin Hond.|Das ist mein Hund.|3
D'Kaz ass schwaarz.|Die Katze ist schwarz.|3
D'Sonn schéngt.|Die Sonne scheint.|3
Et reent.|Es regnet.|3
Et schneit.|Es schneit.|3
Et ass kal.|Es ist kalt.|3
Et ass waarm.|Es ist warm.|3
Ech hunn eng Schwëster.|Ich habe eine Schwester.|3
Ech hunn e Brudder.|Ich habe einen Bruder.|3
Den Apel ass rout.|Der Apfel ist rot.|3
Villmools Merci!|Vielen Dank!|3
Gudden Appetit!|Guten Appetit!|3
Ech hunn eng Kaz.|Ich habe eine Katze.|3
Dat ass gutt.|Das ist gut.|3
Ech drénke Waasser.|Ich trinke Wasser.|3
Ech iessen en Apel.|Ich esse einen Apfel.|3
D'Mamm kacht.|Die Mama kocht.|3
De Papp schléift.|Der Papa schläft.|3
De Vull séngt.|Der Vogel singt.|3
D'Kand laacht.|Das Kind lacht.|3
Den Hond leeft.|Der Hund läuft.|3
Ech si sechs Joer al.|Ich bin sechs Jahre alt.|3
Schlof gutt!|Schlaf gut!|3
D'Blumm ass giel.|Die Blume ist gelb.|3
D'Haus ass grouss.|Das Haus ist groß.|3
D'Maus ass kleng.|Die Maus ist klein.|3
Ech wunnen zu Lëtzebuerg.|Ich wohne in Luxemburg.|4
Ech spille gär Fussball.|Ich spiele gern Fußball.|4
Ech liesen e Buch.|Ich lese ein Buch.|4
Meng Mamm ass léif.|Meine Mama ist lieb.|4
Mäi Papp schafft.|Mein Papa arbeitet.|4
Wou ass meng Mutz?|Wo ist meine Mütze?|4
Wéi vill Auer ass et?|Wie viel Uhr ist es?|4
Et ass dräi Auer.|Es ist drei Uhr.|4
Haut ass Méindeg.|Heute ist Montag.|4
Muer ass Sonndeg.|Morgen ist Sonntag.|4
Ech hu Gebuertsdag.|Ich habe Geburtstag.|4
Ech hätt gär e Glas Waasser.|Ich hätte gern ein Glas Wasser.|4
Kann ech eppes drénken?|Kann ich etwas trinken?|4
Ech verstinn dat net.|Ich verstehe das nicht.|4
Ech weess et net.|Ich weiß es nicht.|4
Dat ass richteg.|Das ist richtig.|4
Dat ass falsch.|Das ist falsch.|4
Pass op!|Pass auf!|4
Ech si fäerdeg.|Ich bin fertig.|4
Wat méchs du?|Was machst du?|4
Ech maache meng Hausaufgaben.|Ich mache meine Hausaufgaben.|4
Meng Lieblingsfaarf ass blo.|Meine Lieblingsfarbe ist blau.|4
Wéi heescht däin Hond?|Wie heißt dein Hund?|4
Ech hu keng Zäit.|Ich habe keine Zeit.|4
Ech hu vill Frënn.|Ich habe viele Freunde.|4
Mir ginn an de Bësch.|Wir gehen in den Wald.|4
Mir fueren an d'Vakanz.|Wir fahren in die Ferien.|4
D'Kanner spillen am Haff.|Die Kinder spielen im Hof.|4
Ech sinn doheem.|Ich bin zu Hause.|4
Ech ginn heem.|Ich gehe nach Hause.|4
De Bus kënnt.|Der Bus kommt.|4
Ech si krank.|Ich bin krank.|4
Mäi Kapp deet wéi.|Mein Kopf tut weh.|4
Vill Gléck!|Viel Glück!|4
Schéi Vakanz!|Schöne Ferien!|4
Schéi Chrëschtdeeg!|Frohe Weihnachten!|4
Bis geschwënn!|Bis bald!|4
Gär geschitt!|Gern geschehen!|4
Wäsch deng Hänn!|Wasch deine Hände!|4
Botz deng Zänn!|Putz deine Zähne!|4
Maach d'Fënster op.|Mach das Fenster auf.|4
Ech ginn elo schlofen.|Ich gehe jetzt schlafen.|4
Dreem schéin!|Träum schön!|4
D'Schoul fänkt um aacht Auer un.|Die Schule beginnt um acht Uhr.|5
Den Zuch ass ze spéit.|Der Zug ist zu spät.|5
Ech schwätze Lëtzebuergesch.|Ich spreche Luxemburgisch.|5
Ech léiere Franséisch an der Schoul.|Ich lerne Französisch in der Schule.|5
Lëtzebuerg ass e klengt Land.|Luxemburg ist ein kleines Land.|5
Am Summer gi mir schwammen.|Im Sommer gehen wir schwimmen.|5
Am Wanter ass et kal.|Im Winter ist es kalt.|5
Ech hunn e Buch gelies.|Ich habe ein Buch gelesen.|5
Gëschter war ech am Kino.|Gestern war ich im Kino.|5
Muer gi mir an den Zoo.|Morgen gehen wir in den Zoo.|5
Ech hätt gär e Stéck Kuch.|Ich hätte gern ein Stück Kuchen.|5
Wat kascht dat?|Was kostet das?|5
Dat kascht fënnef Euro.|Das kostet fünf Euro.|5
Ech hu meng Mutz vergiess.|Ich habe meine Mütze vergessen.|5
D'Wieder ass haut schéin.|Das Wetter ist heute schön.|5
Et deet mir leed.|Es tut mir leid.|5
Kee Problem!|Kein Problem!|5
Dat mécht näischt.|Das macht nichts.|5
Ech hunn eng Iddi.|Ich habe eine Idee.|5
Maach d'Dier zou, wann ech gelift.|Mach bitte die Tür zu.|5
Alles Guddes fir däi Gebuertsdag!|Alles Gute zu deinem Geburtstag!|5
Meng Schwëster ass méi al wéi ech.|Meine Schwester ist älter als ich.|6
Mäi Brudder ass méi kleng wéi ech.|Mein Bruder ist kleiner als ich.|6
Ech stinn all Dag um siwen Auer op.|Ich stehe jeden Tag um sieben Uhr auf.|6
Ech ginn all Dag zu Fouss an d'Schoul.|Ich gehe jeden Tag zu Fuß in die Schule.|6
No der Schoul maachen ech meng Hausaufgaben.|Nach der Schule mache ich meine Hausaufgaben.|6
De 6. Dezember kënnt de Kleeschen.|Am 6. Dezember kommt der Nikolaus.|6
Den 23. Juni ass Nationalfeierdag.|Am 23. Juni ist Nationalfeiertag.|6
Ech sinn zu Lëtzebuerg gebuer.|Ich bin in Luxemburg geboren.|6
Ech hunn näischt verstanen.|Ich habe nichts verstanden.|6
Mir wëlle bleiwe wat mir sinn.|Wir wollen bleiben, was wir sind.|6
Um Weekend spillen ech mat menge Frënn.|Am Wochenende spiele ich mit meinen Freunden.|6
Kënnt Dir dat widderhuelen?|Können Sie das wiederholen?|6`;
const haveP=new Set(LB_PHRASES.map(p=>p[0]));
rows(PH).forEach(r=>{ if(!haveP.has(r[0])){ haveP.add(r[0]); LB_PHRASES.push([r[0], r[1], +r[2]]); } });
const phr=g=>{ let P=LB_PHRASES.filter(p=>p[2]<=g); return P; };
more("l_saetz", 2, function(R,c){ const P=phr(c.g); const p=R.pick(P);
  return choiceQ(R, "Wéi seet een dat op Lëtzebuergesch? (Wie sagt man das auf Luxemburgisch?)", p[0], R.sample(P.filter(x=>x!==p).map(x=>x[0]),3), {show:`<div class="midtxt">${p[1]}</div>`, optLang:"lb-LU", cols:1, say:"Wie sagt man auf Luxemburgisch: "+p[1], key:"lbsatz2|"+p[0]}); });
more("l_saetz", 2, function(R,c){ const P=phr(c.g).filter(p=>{ const n=p[0].split(" ").length; return n>=3 && n<=7; }); const p=R.pick(P);
  return {kind:"order", q:"Bau de Saz. (Bilde den Satz.)", show:`<div class="hint">${p[1]}</div>`, items:p[0].split(" "), joiner:" ", lang:"lb-LU", say:"Bilde den Satz: "+p[1]}; });
const DIA=rows(`Wéi heescht du?|Ech heesche Lina.|3
Wéi al bass du?|Ech sinn aacht Joer al.|3
Wou wunns du?|Ech wunnen zu Esch.|3
Wéi geet et dir?|Mir geet et gutt, merci.|3
Wéi vill Auer ass et?|Et ass véier Auer.|4
Wat ass dat?|Dat ass e Buch.|3
Wou ass d'Kaz?|D'Kaz ass am Gaart.|3
Wat ass deng Lieblingsfaarf?|Meng Lieblingsfaarf ass gréng.|4
Wéi ass d'Wieder?|Et reent.|3
Hues du Honger?|Jo, ech hunn Honger.|3
Wéini hues du Gebuertsdag?|Am Mee.|4
Wat drénks du gär?|Ech drénke gär Jus.|4
Wat ëss du gär?|Ech iesse gär Nuddelen.|4
Wien ass dat?|Dat ass mäi Brudder.|4
Wou gees du hin?|Ech ginn an d'Schoul.|4
Kanns du schwammen?|Jo, ech ka schwammen.|4
Wat kascht dat?|Dat kascht zwee Euro.|5
Wéi een Dag ass haut?|Haut ass Freideg.|4
Hues du en Hausdéier?|Jo, ech hunn eng Kaz.|4
Wat méchs du gär?|Ech spille gär Fussball.|4`);
more("l_saetz", 1.3, function(R,c){ const P=DIA.filter(d=>+d[2]<=c.g); const d=R.pick(P);
  if(R.chance(.7)) return choiceQ(R, "Wéi eng Äntwert passt? (Welche Antwort passt?)", d[1], R.sample(P.filter(x=>x!==d).map(x=>x[1]),3), {show:`<div class="midtxt">${d[0]}</div>`, optLang:"lb-LU", cols:1, nosay:true, sayLb:d[0], say:"Welche Antwort passt zu der Frage?", key:"lbdia|"+d[0]});
  return choiceQ(R, "Wéi eng Fro passt? (Welche Frage passt zu der Antwort?)", d[0], R.sample(P.filter(x=>x!==d).map(x=>x[0]),3), {show:`<div class="midtxt">${d[1]}</div>`, optLang:"lb-LU", cols:1, nosay:true, sayLb:d[1], say:"Welche Frage passt zu der Antwort?", key:"lbdia2|"+d[0]}); });

/* ---------- Verben ---------- */
const PERS=["Ech","Du","Hien","Mir","Dir","D'Kanner"], PERS_DE=["ich","du","er","wir","ihr","die Kinder"];
const VB=[["sinn","sein",["sinn","bass","ass","sinn","sidd","sinn"],["doheem","zu Hause"],["an der Schoul","in der Schule"]],
  ["hunn","haben",["hunn","hues","huet","hunn","hutt","hunn"],["Honger","Hunger"],["en Hond","einen Hund"]],
  ["goen","gehen",["ginn","gees","geet","ginn","gitt","ginn"],["an d'Schoul","in die Schule"],["heem","nach Hause"]],
  ["spillen","spielen",["spillen","spills","spillt","spillen","spillt","spillen"],["am Gaart","im Garten"],["dobaussen","draußen"]],
  ["iessen","essen",["iessen","ëss","ësst","iessen","iesst","iessen"],["en Apel","einen Apfel"],["eng Bir","eine Birne"]],
  ["kommen","kommen",["kommen","kënns","kënnt","kommen","kommt","kommen"],["haut","heute"],["aus der Schoul","aus der Schule"]],
  ["wunnen","wohnen",["wunnen","wunns","wunnt","wunnen","wunnt","wunnen"],["zu Lëtzebuerg","in Luxemburg"],["an engem Haus","in einem Haus"]],
  ["maachen","machen",["maachen","méchs","mécht","maachen","maacht","maachen"],["eng Paus","eine Pause"],["d'Dier op","die Tür auf"]]];
skill({id:"l_verben", sub:"lb", name:"Verben (Tunwörter)", g:[4,6], gen(R,c){ const V=R.pick(VB.slice(0,c.g===4?4:8)); const i=R.int(0,5), ob=V[R.int(3,4)]; const right=V[2][i];
  if(R.chance(.25)){ const sel=[]; R.shuf([0,1,2,3,4]).forEach(j=>{ if(sel.length<4 && !sel.some(k=>V[2][k]===V[2][j])) sel.push(j); }); if(sel.length>=3) return {kind:"match", q:`Verbann: <b>${V[0]}</b> (${V[1]})`, pairs:sel.map(j=>[PERS[j], V[2][j]]), say:"Verbinde jede Person mit der richtigen Form von "+V[1]+"."}; }
  const wr=uniq(V[2].filter(x=>x!==right)); if(wr.length<2) wr.push(V[0]);
  return choiceQ(R, "Wat feelt? (Was fehlt?)", right, R.sample(wr,Math.min(3,wr.length)), {show:`<div class="midtxt">${PERS[i]} ___ ${ob[0]}.</div><div class="hint">${V[0]} = ${V[1]}</div>`, optLang:"lb-LU", cols:2, say:"Welche Form von "+V[1]+" fehlt im Satz?", expl:PERS[i]+" "+right+" "+ob[0]+". ("+PERS_DE[i]+" … "+ob[1]+")", key:"lbverb|"+V[0]+"|"+i+"|"+ob[0]}); }});
TIPS_MORE.l_verben="sinn: ech sinn, du bass, hien ass, mir sinn, dir sidd, si sinn. hunn: ech hunn, du hues, hien huet, mir hunn, dir hutt, si hunn.";
});
