/* Labor: Französisch, Englisch, Deutsch. Verbformen kommen aus Tabellen, Beispielsätze sind selbst geschrieben. */
const SP=(id,sy,de,fr,y,o)=>topic({id,sy,de,fr,f:"sp",y,...o});
const PRON=["je","tu","il/elle","nous","vous","ils/elles"];
const el1=(p,v)=>p==="je"&&/^[aeiouyhéèêâî]/i.test(v)?"j'"+v:p+" "+v;
/* unregelmäßige Verben: présent | futur-Stamm | participe | auxiliaire | imparfait-Stamm | subjonctif (6 Formen) | passé simple il */
const FV={
être:["suis es est sommes êtes sont","ser","été","avoir","ét","sois sois soit soyons soyez soient","fut"],
avoir:["ai as a avons avez ont","aur","eu","avoir","av","aie aies ait ayons ayez aient","eut"],
aller:["vais vas va allons allez vont","ir","allé","être","all","aille ailles aille allions alliez aillent","alla"],
faire:["fais fais fait faisons faites font","fer","fait","avoir","fais","fasse fasses fasse fassions fassiez fassent","fit"],
dire:["dis dis dit disons dites disent","dir","dit","avoir","dis","dise dises dise disions disiez disent","dit"],
pouvoir:["peux peux peut pouvons pouvez peuvent","pourr","pu","avoir","pouv","puisse puisses puisse puissions puissiez puissent","put"],
vouloir:["veux veux veut voulons voulez veulent","voudr","voulu","avoir","voul","veuille veuilles veuille voulions vouliez veuillent","voulut"],
devoir:["dois dois doit devons devez doivent","devr","dû","avoir","dev","doive doives doive devions deviez doivent","dut"],
savoir:["sais sais sait savons savez savent","saur","su","avoir","sav","sache saches sache sachions sachiez sachent","sut"],
venir:["viens viens vient venons venez viennent","viendr","venu","être","ven","vienne viennes vienne venions veniez viennent","vint"],
prendre:["prends prends prend prenons prenez prennent","prendr","pris","avoir","pren","prenne prennes prenne prenions preniez prennent","prit"],
mettre:["mets mets met mettons mettez mettent","mettr","mis","avoir","mett","mette mettes mette mettions mettiez mettent","mit"],
voir:["vois vois voit voyons voyez voient","verr","vu","avoir","voy","voie voies voie voyions voyiez voient","vit"],
écrire:["écris écris écrit écrivons écrivez écrivent","écrir","écrit","avoir","écriv","écrive écrives écrive écrivions écriviez écrivent","écrivit"],
lire:["lis lis lit lisons lisez lisent","lir","lu","avoir","lis","lise lises lise lisions lisiez lisent","lut"],
boire:["bois bois boit buvons buvez boivent","boir","bu","avoir","buv","boive boives boive buvions buviez boivent","but"],
croire:["crois crois croit croyons croyez croient","croir","cru","avoir","croy","croie croies croie croyions croyiez croient","crut"],
partir:["pars pars part partons partez partent","partir","parti","être","part","parte partes parte partions partiez partent","partit"],
finir:["finis finis finit finissons finissez finissent","finir","fini","avoir","finiss","finisse finisses finisse finissions finissiez finissent","finit"],
attendre:["attends attends attend attendons attendez attendent","attendr","attendu","avoir","attend","attende attendes attende attendions attendiez attendent","attendit"],
parler:["parle parles parle parlons parlez parlent","parler","parlé","avoir","parl","parle parles parle parlions parliez parlent","parla"],
choisir:["choisis choisis choisit choisissons choisissez choisissent","choisir","choisi","avoir","choisiss","choisisse choisisses choisisse choisissions choisissiez choisissent","choisit"],
connaître:["connais connais connaît connaissons connaissez connaissent","connaîtr","connu","avoir","connaiss","connaisse connaisses connaisse connaissions connaissiez connaissent","connut"],
recevoir:["reçois reçois reçoit recevons recevez reçoivent","recevr","reçu","avoir","recev","reçoive reçoives reçoive recevions receviez reçoivent","reçut"]};
const FE={fut:["ai","as","a","ons","ez","ont"],imp:["ais","ais","ait","ions","iez","aient"]};
function fv(v,t,p){ const d=FV[v]; if(t==="présent") return d[0].split(" ")[p]; if(t==="futur simple") return d[1]+FE.fut[p]; if(t==="conditionnel présent") return d[1]+FE.imp[p]; if(t==="imparfait") return d[4]+FE.imp[p]; if(t==="subjonctif présent") return d[5].split(" ")[p]; const ax=d[3], pl=p>2, pp=ax==="être"?d[2]+(p===2||p===5?(p===5?"s":""):pl?"s":""):d[2]; if(t==="passé composé") return FV[ax][0].split(" ")[p]+" "+pp; if(t==="plus-que-parfait") return FV[ax][4]+FE.imp[p]+" "+pp; return null; }
const FT=y=>y<=7?["présent","futur simple","imparfait","passé composé"]:y<=9?["présent","futur simple","imparfait","passé composé","conditionnel présent"]:["futur simple","imparfait","conditionnel présent","subjonctif présent","plus-que-parfait"];
SP("ftm","Vb","Französische Verben","Conjugaison",[7,12],{
 th:()=>"Futur: Stamm + -ai, -as, -a, -ons, -ez, -ont. Conditionnel: gleicher Stamm + -ais, -ais, -ait, -ions, -iez, -aient. Subjonctif steht nach <i>il faut que</i>, <i>vouloir que</i>, <i>bien que</i>.",
 gen(R,c){ const v=R.pick(Object.keys(FV)), t=R.pick(FT(c.y)), p=R.int(0,5), a=fv(v,t,p), pr=PRON[p], full=(t==="subjonctif présent"?(/^[ie]/.test(pr)?"que ":"que "):"")+el1(pr.replace("/elle","").replace("ils/elles","ils").replace("/elles",""),a);
  if(R.chance(.5)) return txt(`Setze ins <b>${t}</b>: <b>${v}</b>, ${t==="subjonctif présent"?"que ":""}${pr} …`,[a],{ex:[full],lng:"fr"});
  const w=[]; for(const t2 of ["présent","futur simple","imparfait","conditionnel présent","subjonctif présent","passé composé"]) if(t2!==t) w.push(fv(v,t2,p)); for(let q=0;q<6;q++) if(q!==p) w.push(fv(v,t,q)); return mc(R,`Welche Form ist <b>${t}</b>? (${v}, ${pr})`,a,R.shuf(uniq(w.filter(x=>x!==a))).slice(0,3),{ex:[full],lng:"fr"}); }});

SP("fac","Pp","Participe passé: Accord","Accord du participe passé",[8,12],{
 th:()=>"Mit <i>être</i> richtet sich das Partizip nach dem Subjekt. Mit <i>avoir</i> nur nach einem direkten Objekt, das davor steht: <i>les lettres que j'ai écrites</i>.",
 gen:fromBank(bank(`8|12|Elles sont … hier soir. (arriver)|arrivées|arrivé|arrivés|arrivée|Mit être: weiblich, Mehrzahl.
8|12|Marie est … à huit heures. (partir)|partie|parti|partis|parties|Mit être: weiblich, Einzahl.
8|12|Nous avons … une pizza. (manger)|mangé|mangée|mangés|mangées|Das Objekt steht hinter dem Verb: kein Accord.
8|12|La pizza que nous avons … était bonne. (manger)|mangée|mangé|mangés|mangées|„que“ steht für la pizza und steht davor.
8|12|Les fleurs que tu as … sont belles. (acheter)|achetées|acheté|achetés|achetée|„que“ steht für les fleurs und steht davor.
8|12|Paul et Luc sont … au cinéma. (aller)|allés|allé|allées|allée|
9|12|Ces livres, je les ai … en été. (lire)|lus|lu|lue|lues|„les“ steht für livres und steht davor.
9|12|Elle s'est … les mains. (laver)|lavé|lavée|lavées|lavés|Direktes Objekt ist „les mains“, es steht dahinter.
9|12|Elle s'est … rapidement. (laver)|lavée|lavé|lavées|laves|Hier ist „se“ das direkte Objekt.
9|12|Les photos que j'ai … sont floues. (prendre)|prises|pris|prise|prisent|
9|12|Ils se sont … pendant une heure. (parler)|parlé|parlés|parlées|parlée|parler à quelqu'un: kein direktes Objekt.
9|12|Quelle robe as-tu … ? (choisir)|choisie|choisi|choisis|choisies|„Quelle robe“ steht davor.
10|12|Les chansons que j'ai entendu … (die Lieder werden gesungen)|chanter|chantées|chanté|chantés|Nach entendu folgt hier der Infinitiv.
10|12|Il a … des erreurs. (faire)|fait|faits|faites|faite|`).map(b=>({...b,lng:"fr"})))});

SP("fpr","Pr","Französische Pronomen","Pronoms",[8,12],{
 th:()=>"Direktes Objekt: <i>le, la, les</i>. Indirekt mit à (Person): <i>lui, leur</i>. Ort oder à + Sache: <i>y</i>. Mit de oder Mengen: <i>en</i>. Relativ: <i>qui, que, dont, où, lequel</i>.",
 gen:fromBank(bank(`8|12|Tu téléphones à Paul ? Oui, je … téléphone.|lui|le|y|en|téléphoner à quelqu'un
8|12|Tu vas à Paris ? Oui, j'… vais.|y|en|le|lui|Ort
8|12|Tu veux du gâteau ? Oui, j'… veux.|en|y|le|lui|de + Menge
8|12|Tu connais ces filles ? Oui, je … connais.|les|leur|en|lui|direktes Objekt
8|12|Tu écris à tes grands-parents ? Oui, je … écris.|leur|les|lui|y|indirekt, Mehrzahl
8|12|L'homme … parle est mon oncle.|qui|que|dont|où|Subjekt des Relativsatzes
8|12|Le film … j'ai vu était long.|que|qui|dont|où|direktes Objekt
8|12|La ville … je suis né est petite.|où|que|qui|dont|Ort
9|12|Le livre … je t'ai parlé est ici.|dont|que|qui|où|parler de
9|12|Combien de frères as-tu ? J'… ai deux.|en|y|les|leur|Zahl: en bleibt
9|12|Tu penses à l'examen ? Oui, j'… pense.|y|en|le|lui|penser à + Sache
9|12|C'est le stylo avec … j'écris.|lequel|que|dont|laquelle|Präposition + Sache, männlich
10|12|Donne-… le livre ! (à moi)|moi|me|je|mien|Bejahter Imperativ
10|12|Voilà l'élève … le père est médecin.|dont|que|qui|où|dont = dessen
10|12|C'est … tu dis qui m'intéresse.|ce que|ce qui|que|dont|direktes Objekt
10|12|… me plaît, c'est la musique.|Ce qui|Ce que|Que|Dont|Subjekt`).map(b=>({...b,lng:"fr"})))});

SP("fsi","Hy","Si-Sätze und Subjonctif","Hypothèse et subjonctif",[9,13],{
 th:()=>"<i>Si</i> + présent → futur. <i>Si</i> + imparfait → conditionnel présent. <i>Si</i> + plus-que-parfait → conditionnel passé. Nach <i>si</i> nie Futur oder Conditionnel.",
 gen:fromBank(bank(`9|13|S'il fait beau, nous … à la mer.|irons|irions|allions|serions allés|si + présent → futur
9|13|Si j'avais le temps, je … plus.|lirais|lirai|lisais|lis|si + imparfait → conditionnel
9|13|Si tu … plus, tu réussirais.|travaillais|travaillerais|travailles|travailleras|Nach si: imparfait
10|13|Si elle avait su, elle … venue.|serait|sera|était|soit|plus-que-parfait → conditionnel passé
10|13|Si vous … plus tôt, vous auriez eu le train.|étiez partis|seriez partis|partez|partiriez|Nach si: plus-que-parfait
9|13|Il faut que tu … tes devoirs.|fasses|fais|feras|ferais|il faut que + subjonctif
9|13|Je veux que vous … à l'heure.|soyez|êtes|serez|seriez|vouloir que + subjonctif
10|13|Bien qu'il … malade, il travaille.|soit|est|sera|serait|bien que + subjonctif
10|13|Je pense qu'il … raison.|a|ait|aie|aurait eu|penser que (bejaht) + indicatif
10|13|Je ne pense pas qu'il … raison.|ait|a|aura|avait|Verneint: subjonctif
10|13|J'attends que le train ….|parte|part|partira|partirait|attendre que + subjonctif
10|13|J'espère qu'elle … demain.|viendra|vienne|viendrait|venait|espérer que + indicatif
11|13|Avant que tu …, lis ce texte.|partes|pars|partiras|partais|avant que + subjonctif
11|13|Après qu'il …, nous avons mangé.|est arrivé|soit arrivé|arrive|arriverait|après que + indicatif
11|13|C'est le meilleur film que j'… vu.|aie|ai|avais|aurai|Superlativ + subjonctif`).map(b=>({...b,lng:"fr"})))});

SP("fst","Fs","Stilmittel und Textarten (FR)","Figures de style",[11,13],{
 th:()=>"Figures de style: la métaphore (Vergleich ohne <i>comme</i>), l'hyperbole (Übertreibung), l'oxymore (Gegensatzpaar), l'anaphore (Wiederholung am Anfang), la litote (weniger sagen, mehr meinen).",
 gen:fromBank(bank(`11|13|« Je meurs de faim. »|hyperbole|litote|oxymore|anaphore|
11|13|« Une obscure clarté »|oxymore|métaphore|hyperbole|comparaison|
11|13|« Il est rapide comme l'éclair. »|comparaison|métaphore|oxymore|litote|Mit „comme“.
11|13|« Cet homme est un lion. »|métaphore|comparaison|litote|anaphore|Ohne „comme“.
11|13|« Ce n'est pas mauvais » pour dire « c'est très bon »|litote|hyperbole|oxymore|métaphore|
11|13|« Le vent murmure dans les arbres. »|personnification|litote|anaphore|oxymore|
11|13|« Boire un verre »|métonymie|métaphore|oxymore|litote|Das Gefäß steht für den Inhalt.
11|13|Plusieurs vers commencent par le même mot.|anaphore|allitération|oxymore|litote|
11|13|Répétition d'un même son de consonne|allitération|assonance|anaphore|métonymie|
11|13|Un récit raconté avec « je » par un personnage|narrateur interne|narrateur omniscient|monologue de théâtre|dialogue|
11|13|Le narrateur sait tout, même les pensées de tous.|focalisation zéro|focalisation interne|focalisation externe|didascalie|
11|13|Indication de jeu dans une pièce de théâtre|didascalie|réplique|tirade|scène|`).map(b=>({...b,lng:"fr"})))});

const EV="be was/were been sein|become became become werden|begin began begun beginnen|break broke broken brechen|bring brought brought bringen|build built built bauen|buy bought bought kaufen|catch caught caught fangen|choose chose chosen wählen|come came come kommen|do did done tun|draw drew drawn zeichnen|drink drank drunk trinken|drive drove driven fahren|eat ate eaten essen|fall fell fallen fallen|feel felt felt fühlen|find found found finden|fly flew flown fliegen|forget forgot forgotten vergessen|get got got/gotten bekommen|give gave given geben|go went gone gehen|grow grew grown wachsen|have had had haben|hear heard heard hören|know knew known wissen|leave left left verlassen|lose lost lost verlieren|make made made machen|meet met met treffen|pay paid paid bezahlen|read read read lesen|ride rode ridden reiten|run ran run rennen|say said said sagen|see saw seen sehen|sell sold sold verkaufen|send sent sent senden|sing sang sung singen|sleep slept slept schlafen|speak spoke spoken sprechen|spend spent spent ausgeben|stand stood stood stehen|steal stole stolen stehlen|swim swam swum schwimmen|take took taken nehmen|teach taught taught lehren|tell told told erzählen|think thought thought denken|throw threw thrown werfen|understand understood understood verstehen|wear wore worn tragen|win won won gewinnen|write wrote written schreiben".split("|").map(l=>{ const p=l.split(" "); return {i:p[0],p:p[1],q:p[2],d:p[3]}; });
SP("eiv","Iv","Irregular verbs","Verbes irréguliers anglais",[8,12],{
 th:()=>"Drei Formen: infinitive, past simple, past participle. Die dritte Form brauchst du für das present perfect (<i>I have seen</i>) und das Passiv (<i>it was built</i>).",
 gen(R,c){ const v=R.pick(EV), k=R.chance(.5)?"p":"q", nm=k==="p"?"past simple":"past participle"; if(R.chance(.6)) return txt(`<b>to ${v.i}</b> (${v.d}): Wie lautet das <b>${nm}</b>?`,v[k].split("/"),{ex:[`${v.i} – ${v.p} – ${v.q}`],lng:"en"});
  const w=[v.i+(v.i.endsWith("e")?"d":"ed"),v[k==="p"?"q":"p"].split("/")[0],R.pick(EV)[k].split("/")[0],R.pick(EV)[k].split("/")[0]].filter(x=>!v[k].split("/").includes(x)); return mc(R,`<b>to ${v.i}</b>: Welche Form ist das <b>${nm}</b>?`,v[k].split("/")[0],w,{ex:[`${v.i} – ${v.p} – ${v.q}`],lng:"en"}); }});

SP("ete","Te","English tenses","Temps en anglais",[8,12],{
 th:()=>"Present perfect: Verbindung zu jetzt (<i>since, for, yet, ever</i>). Past simple: abgeschlossen (<i>yesterday, in 2020</i>). Continuous: gerade im Gang.",
 gen:fromBank(bank(`8|12|She … to school every day.|walks|is walking|walked|has walked|every day: present simple
8|12|Look! It ….|is raining|rains|rained|has rained|jetzt gerade
8|12|We … the museum last week.|visited|have visited|visit|had visited|last week: past simple
8|12|I … him since 2020.|have known|know|knew|am knowing|since: present perfect
8|12|They … TV when I called.|were watching|watched|have watched|watch|Hintergrundhandlung
8|12|He … here for three years and he still does.|has lived|lived|lives|is living since|dauert noch an
8|12|… you ever … sushi?|Have … eaten|Did … ate|Do … eaten|Are … eating|Erfahrung
9|12|When we arrived, the film ….|had started|has started|starts|would start|vorher: past perfect
9|12|This time tomorrow I … to Rome.|will be flying|fly|will have flown|flew|future continuous
9|12|By next June she … school.|will have finished|finishes|will finish|has finished|future perfect
9|12|I'm tired because I ….|have been running|ran|run|had run|Dauer mit Folge jetzt
9|12|The train … at 7:15 tomorrow.|leaves|is leave|will have left|left|Fahrplan: present simple
8|12|I haven't finished ….|yet|already|since|ago|
8|12|We moved here two years ….|ago|since|for|before|
8|12|She has lived here … 2015.|since|for|ago|during|Zeitpunkt: since`).map(b=>({...b,lng:"en"})))});

SP("eif","If","Conditionals and passive","Conditionnel et passif anglais",[9,13],{
 th:()=>"Typ 1: <i>If it rains, we will stay.</i> Typ 2: <i>If I were rich, I would travel.</i> Typ 3: <i>If I had known, I would have come.</i> Passiv: Form von <i>be</i> + past participle.",
 gen:fromBank(bank(`9|13|If it rains, we … at home.|will stay|would stay|stayed|would have stayed|Typ 1
9|13|If I … you, I would apologise.|were|am|will be|had been|Typ 2
9|13|If she studied more, she … better marks.|would get|will get|gets|would have got|Typ 2
9|13|If they had left earlier, they … the bus.|would have caught|would catch|will catch|caught|Typ 3
9|13|I would have called if I … your number.|had had|have|would have|had|Typ 3
9|13|Passive: They built the bridge in 1903.|The bridge was built in 1903.|The bridge built in 1903.|The bridge is built in 1903.|The bridge has built in 1903.|
9|13|Passive: Someone has stolen my bike.|My bike has been stolen.|My bike was been stolen.|My bike has stolen.|My bike is stealing.|
9|13|Passive: People speak English here.|English is spoken here.|English is speaking here.|English was spoken here.|English has spoken here.|
9|13|Passive: They will open the shop soon.|The shop will be opened soon.|The shop will opened soon.|The shop is opening be soon.|The shop would open soon.|
10|13|Reported speech: “I am tired,” he said.|He said he was tired.|He said he is been tired.|He said I was tired.|He told he was tired.|
10|13|Reported speech: “I will help you,” she said.|She said she would help me.|She said she will helped me.|She said I would help her.|She told she would help.|
10|13|I wish I … more time.|had|have|will have|would had|wish + past
11|13|Not only … late, he also forgot the tickets.|was he|he was|he is|did he|Umstellung nach not only
11|13|Hardly … when it started to rain.|had we left|we had left|we left|did we left|Umstellung nach hardly`).map(b=>({...b,lng:"en"})))});

SP("ewo","Wd","English words","Vocabulaire anglais",[8,13],{
 th:()=>"False friends sehen aus wie deutsche oder französische Wörter, bedeuten aber etwas anderes. Linking words verbinden Gedanken: <i>however, therefore, although</i>.",
 gen:fromBank(bank(`8|13|to become|werden|bekommen|kommen|bequem sein|to get = bekommen
8|13|gift|Geschenk|Gift|Mitgift|Gips|poison = Gift
8|13|actually|eigentlich, tatsächlich|aktuell|aktiv|sofort|currently = aktuell
8|13|eventually|schließlich|eventuell|gleichzeitig|manchmal|possibly = eventuell
8|13|chef|Koch|Chef|Kellner|Leiter|boss = Chef
8|13|brave|mutig|brav|breit|frech|well-behaved = brav
8|13|library|Bibliothek|Buchhandlung|Verlag|Labor|bookshop = Buchhandlung
8|13|sensible|vernünftig|sensibel|sinnlos|sichtbar|sensitive = sensibel
9|13|to realise|bemerken, erkennen|realisieren, bauen|rechnen|reden|
9|13|I was tired. …, I finished the work.|However|Therefore|Because|For example|Gegensatz
9|13|It was raining. …, we stayed inside.|Therefore|However|Although|Unless|Folge
9|13|… it was cold, she wore a T-shirt.|Although|Because|Therefore|So that|Gegensatz
9|13|You won't pass … you study.|unless|if|because|so|unless = wenn nicht
10|13|the opposite of “to increase”|to decrease|to improve|to raise|to grow|
10|13|the opposite of “ancient”|modern|old|huge|famous|
10|13|a synonym for “important”|significant|tiny|common|doubtful|
11|13|to take something for granted|etwas für selbstverständlich halten|etwas geschenkt bekommen|etwas ernst nehmen|etwas stehlen|
11|13|a double-edged sword|etwas mit Vor- und Nachteilen|eine scharfe Kritik|ein seltener Fund|ein leichter Sieg|
11|13|to raise awareness|Bewusstsein schaffen|Gehalt erhöhen|vorsichtig sein|Alarm schlagen|
11|13|biased|voreingenommen|gebildet|grundlegend|bescheiden|`).map(b=>({...b,lng:"en"})))});

SP("dfa","Ka","Fälle und Satzglieder","Cas et fonctions (allemand)",[7,9],{
 th:()=>"Wer? Nominativ (Subjekt). Wessen? Genitiv. Wem? Dativ. Wen? Akkusativ. Präpositionen mit Dativ: <i>aus, bei, mit, nach, seit, von, zu</i>. Mit Akkusativ: <i>durch, für, gegen, ohne, um</i>.",
 gen:fromBank(bank(`7|9|Ich fahre mit … Bus.|dem|den|der|das|mit + Dativ
7|9|Er kauft das für … Bruder.|seinen|seinem|sein|seiner|für + Akkusativ
7|9|Wegen … Regens bleiben wir hier.|des|dem|der|den|wegen + Genitiv
7|9|Das Buch liegt auf … Tisch.|dem|den|der|das|Wo? Dativ
7|9|Er legt das Buch auf … Tisch.|den|dem|der|das|Wohin? Akkusativ
7|9|„Sie hilft ihrer Oma.“ In welchem Fall steht „ihrer Oma“?|Dativ|Akkusativ|Genitiv|Nominativ|Wem hilft sie?
7|9|„Der Hund meines Nachbarn bellt.“ In welchem Fall steht „meines Nachbarn“?|Genitiv|Dativ|Akkusativ|Nominativ|Wessen Hund?
7|9|„Gestern traf Lena im Park einen Freund.“ Was ist das Subjekt?|Lena|einen Freund|Gestern|im Park|Wer traf?
7|9|„Gestern traf Lena im Park einen Freund.“ Was ist „einen Freund“?|Akkusativobjekt|Dativobjekt|Subjekt|Ortsangabe|Wen traf sie?
7|9|„Gestern traf Lena im Park einen Freund.“ Was ist „im Park“?|Lokalbestimmung (Ort)|Temporalbestimmung (Zeit)|Objekt|Prädikat|Wo?
7|9|„Sie lief, weil es regnete.“ Was ist „weil es regnete“?|Kausalsatz (Grund)|Relativsatz|Hauptsatz|Finalsatz (Zweck)|Warum?
8|9|Trotz … Wetters gingen sie los.|des schlechten|dem schlechten|das schlechte|den schlechten|trotz + Genitiv
8|9|„Das ist der Mann, … Auto dort steht.“|dessen|den|deren|dem|Wessen Auto?
8|9|„Das ist die Frau, … Auto dort steht.“|deren|dessen|die|der|Wessen Auto? Weiblich: deren
8|9|„Er übt, um besser zu werden.“ Was drückt das aus?|einen Zweck|einen Grund|eine Bedingung|einen Ort|Wozu?`))});

SP("dko","Kj","Konjunktiv und Zeiten","Subjonctif allemand",[8,12],{
 th:()=>"Konjunktiv I für indirekte Rede: <i>Er sagt, er sei krank.</i> Konjunktiv II für Unwirkliches: <i>Wenn ich reich wäre, würde ich reisen.</i>",
 gen:fromBank(bank(`8|12|Präteritum von „ich trage“|ich trug|ich tragte|ich getragen|ich trüge|
8|12|Präteritum von „er ruft“|er rief|er rufte|er rufe|er gerufen|
8|12|Plusquamperfekt von „wir gehen“|wir waren gegangen|wir sind gegangen|wir gingen|wir hatten gegangen|
8|12|Futur I von „sie liest“|sie wird lesen|sie las|sie würde lesen|sie hat gelesen|
9|12|Konjunktiv II von „ich habe“|ich hätte|ich hatte|ich habe|ich würde gehabt|
9|12|Konjunktiv II von „er ist“|er wäre|er sei|er war|er ist gewesen|
9|12|Konjunktiv II von „wir gehen“|wir gingen|wir gehen|wir gegangen|wir gehten|Gleich wie das Präteritum, darum oft „wir würden gehen“.
9|12|Konjunktiv I von „er hat“|er habe|er hätte|er hat|er hatte|
9|12|Er sagt: „Ich bin müde.“ Indirekt: Er sagt, er … müde.|sei|wäre gewesen|ist gewesen|war|
9|12|Sie sagt: „Ich komme morgen.“ Indirekt: Sie sagt, sie … morgen.|komme|kam|ist gekommen|kommt gewesen|
9|12|Wenn ich Zeit …, käme ich mit.|hätte|habe|hatte|haben würde|
10|12|Sie sagen: „Wir haben keine Zeit.“ Indirekt: Sie sagen, sie … keine Zeit.|hätten|haben|hatten|habe|Konjunktiv I wäre gleich wie der Indikativ, darum Konjunktiv II.
10|12|Er sagte: „Ich war krank.“ Indirekt: Er sagte, er … krank gewesen.|sei|war|ist|wird|
10|12|Welcher Satz ist irreal?|Wenn er gefragt hätte, hätte ich geholfen.|Wenn er fragt, helfe ich.|Er fragte, ich half.|Frag ihn, dann hilft er.|`))});

SP("dst","Sm","Sprachliche Mittel","Procédés stylistiques (allemand)",[9,13],{
 th:()=>"Frage immer nach der Wirkung: Was wird betont, welches Bild entsteht, wie klingt es?",
 gen:fromBank(bank(`9|13|„Milch macht müde Männer munter.“|Alliteration|Metapher|Ironie|Anapher|Gleicher Anfangslaut.
9|13|„Er ist stark wie ein Bär.“|Vergleich|Metapher|Hyperbel|Personifikation|Mit „wie“.
9|13|„Ein Meer aus Lichtern“|Metapher|Vergleich|Alliteration|Ellipse|
9|13|„Die Sonne lacht.“|Personifikation|Hyperbel|Vergleich|Anapher|
9|13|„Ich habe dir das tausendmal gesagt.“|Hyperbel|Metapher|Ellipse|Oxymoron|
9|13|„Bist du von allen guten Geistern verlassen?“ (keine Antwort erwartet)|rhetorische Frage|Ellipse|Alliteration|Anapher|
9|13|„Je früher, desto besser.“|Ellipse|Hyperbel|Metapher|Anapher|Satzteile fehlen.
10|13|„Bittersüß“|Oxymoron|Tautologie|Vergleich|Alliteration|
10|13|„Das hast du ja toll gemacht!“ (alles ist kaputt)|Ironie|Hyperbel|Metapher|Euphemismus|
10|13|„Er ist entschlafen.“|Euphemismus|Ironie|Hyperbel|Vergleich|beschönigend
10|13|„Ich kam, ich sah, ich siegte.“|Klimax und Parallelismus|Oxymoron|Euphemismus|Chiasmus|Steigerung mit gleichem Satzbau.
10|13|„Die Kunst ist lang, und kurz ist unser Leben.“|Chiasmus|Anapher|Alliteration|Ellipse|Überkreuzstellung.
10|13|Mehrere Sätze beginnen mit demselben Wort.|Anapher|Chiasmus|Euphemismus|Metonymie|
11|13|„Berlin schweigt zu den Vorwürfen.“|Metonymie|Oxymoron|Anapher|Vergleich|Die Stadt steht für die Regierung.`))});

SP("dli","Li","Literatur und Epochen","Littérature allemande",[10,13],{
 th:()=>"Epochen helfen beim Einordnen: Aufklärung (Vernunft), Sturm und Drang (Gefühl), Klassik (Harmonie), Romantik (Sehnsucht), Realismus, Naturalismus, Expressionismus, Exil- und Nachkriegsliteratur.",
 gen:fromBank(bank(`10|13|Wer schrieb „Faust“?|Johann Wolfgang von Goethe|Friedrich Schiller|Thomas Mann|Franz Kafka|
10|13|Wer schrieb „Die Räuber“?|Friedrich Schiller|Goethe|Lessing|Heinrich Heine|
10|13|Wer schrieb „Die Verwandlung“?|Franz Kafka|Bertolt Brecht|Max Frisch|Hermann Hesse|
10|13|Wer schrieb „Nathan der Weise“?|Gotthold Ephraim Lessing|Schiller|Kleist|Büchner|
10|13|Welche Epoche stellt Vernunft und Toleranz in den Mittelpunkt?|Aufklärung|Romantik|Expressionismus|Barock|
10|13|Welche Epoche liebt Nacht, Sehnsucht und Märchen?|Romantik|Aufklärung|Naturalismus|Klassik|
10|13|Zu welcher Epoche gehört das Motiv „memento mori“ besonders?|Barock|Realismus|Klassik|Neue Sachlichkeit|Vergänglichkeit nach dem Dreißigjährigen Krieg.
11|13|Welche Epoche nach 1910 zeigt Großstadt, Krieg und Ich-Zerfall?|Expressionismus|Biedermeier|Klassik|Aufklärung|
11|13|Wer prägte das epische Theater?|Bertolt Brecht|Gerhart Hauptmann|Schiller|Friedrich Dürrenmatt|Zuschauer sollen denken, nicht nur mitfühlen.
11|13|Was macht der Verfremdungseffekt?|Er hält das Publikum auf Abstand.|Er rührt zu Tränen.|Er kürzt das Stück.|Er ersetzt die Musik.|
10|13|Drei Textgattungen heißen …|Epik, Lyrik, Dramatik|Roman, Zeitung, Brief|Prosa, Vers, Reim|Fabel, Märchen, Sage|
10|13|Wie heißt ein Gedicht aus zwei Vierzeilern und zwei Dreizeilern?|Sonett|Ballade|Ode|Haiku|
10|13|Welches Reimschema ist abba?|umarmender Reim|Kreuzreim|Paarreim|Schweifreim|
10|13|Welches Reimschema ist abab?|Kreuzreim|Paarreim|umarmender Reim|Haufenreim|
10|13|Welches Versmaß ist unbetont, betont, unbetont, betont …?|Jambus|Trochäus|Daktylus|Anapäst|
11|13|Was gehört in die Einleitung einer Erörterung?|Thema und Leitfrage|das stärkste Argument|das eigene Fazit|alle Quellen im Volltext|`))});

SP("dfw","Fw","Fremdwörter","Mots savants en allemand",[8,13],{
 th:()=>"Viele Fremdwörter lassen sich aus Bausteinen erschließen: <i>anti-</i> gegen, <i>re-</i> zurück, <i>inter-</i> zwischen, <i>auto-</i> selbst, <i>-logie</i> Lehre von.",
 gen:fromBank(bank(`8|13|objektiv|sachlich, ohne eigene Meinung|persönlich|wertvoll|weit entfernt|
8|13|Hypothese|begründete Vermutung|Beweis|Übertreibung|Krankheit|
8|13|Argument|Begründung|Streit|Beispiel ohne Bezug|Angriff|
8|13|Kompromiss|Einigung, bei der alle etwas nachgeben|Sieg|Verbot|Vertrauen|
8|13|tolerant|duldsam gegenüber anderen|gleichgültig|streng|vergesslich|
9|13|ambivalent|zwiespältig|eindeutig|beidhändig|ehrgeizig|
9|13|Resonanz|Echo, Reaktion|Ruhe|Vernunft|Absage|
9|13|implizit|mitgemeint, nicht ausgesprochen|deutlich gesagt|unmöglich|eingepackt|
9|13|explizit|ausdrücklich|heimlich|ausgenommen|unklar|
9|13|Empathie|Einfühlungsvermögen|Mitleid ohne Verständnis|Abneigung|Begeisterung|
10|13|pragmatisch|sachbezogen, auf das Machbare gerichtet|träumerisch|programmiert|streitsüchtig|
10|13|paradox|scheinbar widersprüchlich|himmlisch|gewöhnlich|gleichzeitig|
10|13|Prämisse|Voraussetzung|Belohnung|Ergebnis|Erstaufführung|
11|13|Diskurs|öffentliche Diskussion|Ablehnung|Umweg|Vortragspause|
11|13|kohärent|zusammenhängend|abgebrochen|gleich groß|erblich|
11|13|Eloquenz|Redegewandtheit|Eleganz|Einsamkeit|Beständigkeit|
11|13|obsolet|überholt, veraltet|verboten|notwendig|verborgen|`))});
