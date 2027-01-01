/* Lern-Zoo, „Zusammen“: Gesprächskarten und Abendfragen, alle selbst geschrieben.
   ZU_REDEN: # id | Tier | Thema | Klassen | Satz zum Anlocken, darunter vier Fragen, eine je Zeile, mit ! vorne für den Erwachsenen. Ids nie ändern (Familien-Album).
   ZU_ABEND: von-bis | Frage. Jeden Tag ist eine andere dran (zuAbendFrage in zusammen.js). Neue nur hinten anfügen.
   Keine Frage nach Noten, Fehlern oder „Warst du brav?“: Es soll ein Gespräch sein, kein Ausfragen. */
"use strict";
const ZU_REDEN=[], ZU_ABEND=[];
`
# r-tiere | fox | Wenn ich ein Tier wäre | 0-6 | Fell, Federn oder Flossen?
Welches Tier wärst du gern für einen Tag?
Was würdest du als dieses Tier zuerst machen?
Welches Tier passt am besten zu jedem in unserer Familie?
Was würde unser Tier sagen, wenn es sprechen könnte?
# r-lieber | monkey | Würdest du lieber …? | 0-6 | Zwei Dinge, und du darfst nur eins nehmen.
Würdest du lieber fliegen können wie ein Adler oder tauchen wie ein Wal?
Würdest du lieber im Baumhaus wohnen oder auf einem Boot?
Würdest du lieber einen Tag ganz klein sein oder einen Tag riesengroß?
Würdest du lieber mit Tieren sprechen oder alle Sprachen der Welt können?
# r-freunde | dolphin | Freunde | 0-6 | Delfine halten zusammen. Und wir?
Mit wem spielst du gerade am liebsten, und was?
Woran merkst du, dass jemand ein guter Freund ist?
Was kannst du tun, wenn ein anderes Kind allein dasteht?
! Wer war früher der beste Freund oder die beste Freundin des Erwachsenen?
# r-mut | lion | Mutig sein | 1-6 | Auch Löwen haben manchmal Angst.
Wann warst du zuletzt richtig mutig?
Was hilft dir, wenn du Angst hast?
Was traust du dich heute, was du früher nicht konntest?
! Wovor hatte der Erwachsene als Kind Angst?
# r-traum | owl | Träume und Wünsche | 0-6 | Nachts sieht die Eule alles.
Was war dein schönster Traum?
Wenn du zaubern könntest: Was würdest du zuerst verändern?
Wie sieht dein Traumzimmer aus?
Was möchtest du können, wenn du groß bist?
# r-familie | elephant | Unsere Familie | 0-6 | Elefanten bleiben ihr Leben lang verbunden.
Was machen wir zusammen, das dir am meisten Spaß macht?
Was kann bei uns jeder besonders gut?
! Welche Geschichte von früher soll der Erwachsene erzählen?
Was sollen wir unbedingt einmal zusammen erleben?
# r-stark | bear | Das kann ich gut | 1-6 | Jeder hat etwas, das ihn stark macht.
Was kannst du heute besser als vor einem Jahr?
Wobei vergisst du ganz die Zeit?
Was hast du gelernt, obwohl es am Anfang schwer war?
Was kann der andere am Tisch richtig gut? Sagt es euch gegenseitig.
# r-essen | pig | Am Esstisch | 0-6 | Nicht schmatzen. Oder doch?
Wenn du bestimmen dürftest: Was gäbe es eine Woche lang zu essen?
Welches Essen würdest du nie im Leben probieren?
Erfinde ein neues Eis. Wonach schmeckt es, und wie heißt es?
! Was hat der Erwachsene als Kind am liebsten gegessen?
# r-welt | eagle | Die Welt entdecken | 2-6 | Von oben sieht man weit.
In welches Land würdest du gern reisen, und warum?
Was würdest du einem Außerirdischen zuerst zeigen?
Was sollte man noch erfinden?
Wie wird es hier wohl in hundert Jahren aussehen?
# r-wut | rhino | Wenn es kracht | 1-6 | Ein Nashorn schnaubt. Was machst du?
Woran merkst du, dass du wütend wirst?
Was hilft dir, wieder ruhig zu werden?
Was wünschst du dir nach einem Streit vom anderen?
! Worüber hat sich der Erwachsene zuletzt geärgert, und was hat geholfen?
# r-schule | otter | Aus deinem Tag | 1-6 | Otter erzählen sich den ganzen Tag etwas.
Was war heute in der Pause los?
Was hast du heute gelernt, das der Erwachsene vielleicht nicht weiß?
Wer hat dir heute geholfen, oder wem hast du geholfen?
Wenn du einen Tag Lehrerin oder Lehrer wärst: Was würdet ihr machen?
# r-quatsch | parrot | Quatschfragen | 0-6 | Hier ist jede Antwort richtig.
Warum tragen Fische keine Schuhe?
Was denkt ein Sofa, wenn du dich daraufsetzt?
Wie würdest du einem Pinguin das Fahrradfahren beibringen?
Was wäre, wenn es Spaghetti regnen würde?
`.trim().split("\n").forEach(z=>{ if(z[0]==="#"){ const [id,tier,n,kl,lock]=z.slice(1).split("|").map(s=>s.trim()), [von,bis]=kl.split("-").map(Number); ZU_REDEN.push({id,tier,n,von,bis,lock,f:[],e:[]}); } else { const T=ZU_REDEN[ZU_REDEN.length-1], e=z[0]==="!"; T.f.push(z.slice(e?1:0).trim()); T.e.push(e); } });
`
0-6 | Worüber hast du heute am meisten gelacht?
0-6 | Was war heute das Schönste?
0-6 | Wer war heute nett zu dir?
0-6 | Was hast du heute zum ersten Mal gemacht?
0-6 | Welches Tier würde zu deinem heutigen Tag passen?
0-6 | Was hat heute gut gerochen oder gut geschmeckt?
0-6 | Wofür möchtest du heute Danke sagen?
0-6 | Was möchtest du morgen unbedingt machen?
0-6 | Was war heute richtig laut, und was ganz leise?
0-6 | Wen hättest du heute gern umarmt?
1-6 | Was war heute schwer, und wie hast du es geschafft?
1-6 | Wann warst du heute mutig?
1-6 | Was hast du heute gesehen, das sonst niemand bemerkt hat?
1-6 | Wem hast du heute geholfen?
1-6 | Was hat dich heute überrascht?
1-6 | Worauf bist du heute stolz?
1-6 | Was würdest du an diesem Tag noch einmal erleben wollen?
1-6 | Was würdest du heute anders machen?
1-6 | Worüber hast du heute nachgedacht?
1-6 | Welche Frage konnte dir heute niemand beantworten?
0-6 | Wenn dein Tag eine Farbe hätte: Welche wäre es?
0-6 | Was hat heute Spaß gemacht, obwohl es nur ganz kurz war?
0-6 | Was hast du heute draußen entdeckt?
0-6 | Welches Lied passt zu heute?
0-6 | Was soll heute Nacht in deinem Traum vorkommen?
0-6 | Was hat dein Körper heute Tolles geschafft?
0-6 | Was hat dich heute ein bisschen geärgert? Ist es jetzt besser?
0-6 | Mit wem möchtest du morgen spielen?
0-6 | Was hast du heute gebaut, gemalt oder erfunden?
0-6 | Was würdest du Oma oder Opa von heute erzählen?
1-6 | Was hast du heute gelernt, auch außerhalb der Schule?
1-6 | Wenn heute ein Buch wäre: Wie hieße das Kapitel?
1-6 | Wer hat heute etwas gut gemacht? Hast du es ihm gesagt?
1-6 | Was möchtest du morgen ausprobieren?
1-6 | Wann hast du dich heute besonders wohlgefühlt?
2-6 | Was war heute unfair, und was wäre gerecht gewesen?
2-6 | Was hast du heute gesagt, das jemandem gutgetan hat?
2-6 | Welche kleine Sache hat deinen Tag besser gemacht?
2-6 | Was hättest du heute gern länger gemacht?
2-6 | Wenn du heute eine Regel abschaffen dürftest: Welche?
0-6 | Was war heute weich, und was war hart?
0-6 | Was hast du heute geteilt?
0-6 | Welches Geräusch hast du heute gern gehört?
0-6 | Was hat heute lange gedauert?
0-6 | Was hast du heute ganz allein geschafft?
0-6 | Was machst du am liebsten, wenn es regnet?
0-6 | Wo war heute dein Lieblingsplatz?
0-6 | Was würde dein Kuscheltier von heute erzählen?
0-6 | Was hat heute geglitzert oder geleuchtet?
0-6 | Welchen Quatsch sollten wir morgen zusammen machen?
1-6 | Was haben wir beide heute erlebt, obwohl wir nicht zusammen waren?
1-6 | Wann hast du heute an jemanden gedacht, der nicht da war?
1-6 | Was ist heute anders gekommen, als du gedacht hast?
1-6 | Was brauchst du, damit morgen ein guter Tag wird?
1-6 | Was hat heute jemand gesagt, das du dir merken möchtest?
2-6 | Was hast du heute über einen anderen Menschen gelernt?
2-6 | Was kannst du jetzt, das du letzten Winter noch nicht konntest?
2-6 | Worauf freust du dich in diesem Monat am meisten?
2-6 | Wenn du einen Brief an dich selbst schreiben würdest: Was stünde heute darin?
2-6 | Was sollten wir als Familie öfter machen?
`.trim().split("\n").forEach(z=>{ const [kl,f]=z.split("|").map(s=>s.trim()), [von,bis]=kl.split("-").map(Number); ZU_ABEND.push({von,bis,f}); });
