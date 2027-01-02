/* Le portrait dessiné de la page d'inscription. Tout est calculé dans le navigateur : rien n'est envoyé ni enregistré.
   Chaque case cochée compte, dans le texte et dans le dessin. */
(function(){
var CHAQUE="Chaque matin, avec mon café",SEMAINE="Une fois par semaine, l’essentiel",MIENS="Seulement mes thèmes préférés";
/* par thème : surnoms, compléments, moments de la journée, versions courtes, aveux */
var P={
"Marchés et recettes":[["Le flair","La bonne adresse"],["du marché","des trois tomates"],
["Le matin, vous partez au marché pour trois tomates, et vous revenez avec la recette de la personne qui les vend.","Au marché, vous demandez comment ça se prépare, et la file derrière vous prend des notes.","Vous rentrez avec un melon, du persil et une idée de dîner que personne n’avait vue venir."],
["le panier le matin","la recette glanée au marché"],
["vous goûtez « juste pour voir », puis une deuxième fois pour être sûr de voir.","le bout du pain n’a presque jamais survécu au trajet.","vous avez une recette « de famille » trouvée au dos d’un paquet."]],
"Idées en famille":[["La locomotive","Le chef de bord"],["de la tribu","des mercredis"],
["En fin de matinée, quelqu’un demande « on fait quoi ? » et le goûter est déjà dans votre sac.","Il pleut, tout le monde soupire, et vous sortez de votre manche une deuxième idée.","Vous dites « on fait un petit tour » et vous rentrez avec onze cailloux à garder."],
["le goûter prêt à partir","le plan de secours en cas de pluie"],
["votre plan pour la pluie est parfois meilleur que le plan tout court.","il reste au fond de votre sac un biscuit d’une époque indéterminée.","la sortie « pour les enfants » était aussi un peu pour vous."]],
"Démarches et numérique":[["Le service après-vente","La hotline"],["des mots de passe","des formulaires"],
["À midi, on vous tend un téléphone en panne. Vous l’éteignez, vous le rallumez, et l’on crie au génie.","Un formulaire résiste à tout le monde depuis lundi. Vous demandez : « Montrez-moi. »","On vous appelle pour « deux minutes sur l’ordinateur ». Vous prévoyez le café qui va avec."],
["un téléphone à dépanner","un formulaire à dompter"],
["vous avez, vous aussi, déjà cliqué sur « mot de passe oublié » ce mois-ci.","il vous arrive d’appuyer plus fort, au cas où.","vous gardez un carnet de codes que vous ne retrouvez plus."]],
"Histoire du quartier":[["La mémoire","Les archives vivantes"],["des vieilles pierres","des façades"],
["L’après-midi, vous ralentissez devant une vieille façade en vous demandant ce qu’il y avait là avant.","Une plaque au coin d’une rue, et voilà votre promenade rallongée d’un quart d’heure.","Vous regardez une boutique neuve et vous pensez d’abord à celle d’avant."],
["les vieilles façades","les plaques au coin des rues"],
["il vous est arrivé d’expliquer une plaque à quelqu’un qui n’avait rien demandé.","une date qui vous manque peut vous gâcher la soirée.","vous avez déjà levé le nez si longtemps que quelqu’un a regardé avec vous."]],
"Nature et canal":[["La boussole","La longue-vue"],["du canal","des canards"],
["Vous rentrez en longeant l’eau, même quand ce n’est pas le chemin, et un canard fait semblant de ne pas vous attendre.","Un rayon de soleil suffit : vous voilà dehors, « cinq minutes », pour une heure.","Vous remarquez avant tout le monde que les arbres ont changé de couleur."],
["le détour par l’eau","le bol d’air"],
["vous avez déjà salué un canard. Il n’a pas répondu.","vous avez un banc préféré, et vous le prenez mal quand il est occupé.","votre « raccourci » par le parc est le chemin le plus long."]],
"Expositions et musées":[["L’œil","La paire de lunettes"],["des vernissages","des petits panneaux"],
["Vous entrez « cinq minutes » voir une exposition, et vous lisez jusqu’au dernier petit panneau.","Devant un tableau, vous vous taisez un long moment. On n’ose pas vous presser.","Vous avez un avis sur la couleur du mur autant que sur les œuvres."],
["les petits panneaux des expos","l’exposition « juste en passant »"],
["il vous est arrivé d’admirer un radiateur en croyant qu’il faisait partie de l’exposition.","vous avez déjà acheté la carte postale pour ne pas oublier, puis oublié la carte postale.","vous regardez les visiteurs autant que les œuvres."]],
"Entraide entre voisins":[["Le double des clés","La boîte à outils"],["du palier","de l’immeuble"],
["Vers six heures, vous descendez la poubelle et vous remontez avec les courses de la voisine.","Un colis traîne dans l’entrée : vous savez déjà pour qui et à quelle heure.","On sonne pour un œuf. La personne repart avec l’œuf, du sel et un conseil."],
["les courses de la voisine","le colis du troisième"],
["vous dites « ça ne me dérange pas du tout » avant même de savoir de quoi il s’agit.","vous avez prêté un plat dont vous attendez toujours des nouvelles.","vous connaissez le code de la porte d’en face."]],
"Portraits d’habitants":[["L’oreille","Le carnet de bord"],["des voisins","de l’escalier"],
["Dans l’escalier, on vous raconte en deux minutes ce qu’on n’avait dit à personne de l’immeuble.","À l’arrêt de bus, vous engagez la conversation, et vous laissez passer le vôtre.","Vous partez acheter le pain et revenez quarante minutes plus tard avec trois histoires."],
["les confidences dans l’escalier","la conversation à l’arrêt de bus"],
["vous connaissez le nom du chien avant celui de son maître.","vous dites « je file » et vous êtes encore là un quart d’heure après.","vous inventez parfois la vie des gens à leur fenêtre."]],
"Sorties et concerts":[["L’agenda ambulant","Le dernier métro"],["des soirées","des rappels"],
["Le soir, un concert vous tente. Vous dites « juste une petite heure » et vous rentrez par le dernier métro.","Une affiche, un refrain, et votre soirée tranquille vient de changer d’avis.","Vous trouvez une sortie là où les autres ne voyaient qu’un jeudi."],
["un concert avant le dernier métro","une sortie décidée à la dernière minute"],
["votre « je ne rentre pas tard » n’engage que ceux qui y croient.","votre canapé a déposé une réclamation.","vous chantez le refrain avant de connaître les paroles."]],
"Énigmes et jeux":[["La loupe","Le fin mot"],["des mystères","de l’énigme"],
["Et avant de dormir, vous cherchez encore la réponse que tout le monde a abandonnée.","Une question reste sans réponse à table : vous ne dormirez pas tant qu’elle tient.","Vous voyez un détail bizarre dans la rue, et l’enquête est ouverte."],
["une énigme avant de dormir","un détail bizarre à élucider"],
["il vous est arrivé de regarder la solution, puis de jurer que vous alliez trouver.","vous soufflez la réponse aux jeux télévisés, même seul dans la pièce.","vous avez une théorie sur une porte toujours fermée du quartier."]]};
var LIEU={"":[["du 19e"],["Quelque part près de chez vous"]],
"Bassin de la Villette":[["du bassin"],["Au bord du bassin de la Villette","À deux pas de l’eau, côté bassin"]],
"Flandre":[["de Flandre"],["Du côté de l’avenue de Flandre","Au pied des grands immeubles de Flandre"]],
"Rosa Parks":[["de Rosa Parks"],["Autour de Rosa Parks","Entre la gare Rosa Parks et la maison"]],
"Buttes-Chaumont":[["des Buttes"],["Près des Buttes-Chaumont","Là où le 19e prend de la hauteur, aux Buttes"]],
"Place des Fêtes":[["de la place des Fêtes"],["Du côté de la place des Fêtes","Là-haut, place des Fêtes"]],
"Belleville":[["de Belleville"],["Dans une rue qui monte, à Belleville","Sur les hauteurs de Belleville"]],
"Ailleurs dans le 19e":[["du 19e"],["Dans un coin du 19e qui mériterait d’être plus connu","Dans votre bout de 19e à vous"]],
"Hors du 19e":[["d’à côté"],["Vous n’habitez pas le 19e, et pourtant vous voilà","Hors du 19e, mais avec un œil sur lui"]]};
var VIE={"":[""],
"Moins de 25 ans":["à un âge où l’on dit oui avant de demander l’heure","avec plus d’idées que de batterie","avec le droit de tout essayer au moins une fois"],
"25 à 39 ans":["entre deux choses urgentes","avec un agenda qui déborde et l’envie d’en être quand même","en courant un peu, mais avec le sourire"],
"40 à 59 ans":["avec assez de bonnes adresses pour écrire un guide","avec l’art de faire tenir trois choses dans une heure","au moment où l’on sait enfin ce qu’on aime"],
"60 à 74 ans":["avec une histoire prête à chaque coin de rue","avec le temps de regarder ce que les pressés ratent","avec de l’expérience et aucune intention de rester assis"],
"75 ans et plus":["avec en tête un quartier d’avant que bien peu connaissent aussi bien que vous","avec des souvenirs qui valent toutes les archives","avec la mémoire des commerces disparus"]};
var VEUT={};
VEUT[CHAQUE]=["La lettre, vous la voulez chaque matin avec le café : le quartier n’attend pas, et vous non plus.","Chaque matin avec le café : vous aimez savoir avant les autres."];
VEUT[SEMAINE]=["Une fois par semaine vous suffit : l’essentiel, et du temps pour aller le vivre.","Un rendez-vous par semaine : vous préférez la qualité à la cadence."];
VEUT[MIENS]=["Vous ne voulez que vos thèmes préférés : savoir ce qu’on aime, ce n’est pas donné à tout le monde.","Vos thèmes et rien d’autre : voilà qui est clair et net."];
var MOT=["Et vous avez pris le temps d’écrire un mot : je le lirai avec plaisir.","Merci pour vos quelques mots : maintenant, c’est à moi de vous surprendre.","Merci pour vos quelques mots : je les garde dans ma réserve d’idées."];
var RIEN=["vous n’avez coché aucun thème. Soit tout vous plaît, soit vous attendez qu’on vous surprenne. Je parie sur la deuxième.","aucun thème coché : un mystère à vous tout seul. J’enquête.","pas un thème coché. Vous êtes du genre à goûter avant de commander."];
var BEAUCOUP=[["Votre journée idéale tient tout cela : ","Personne ne sait quand vous vous asseyez."],["Dans une seule journée, il vous faut : ","Les journées de vingt-quatre heures sont trop courtes pour vous."],["Au programme chez vous : ","J’ai cherché ce qui pourrait vous ennuyer, je cherche encore."]];
function hasard(l){return l[Math.floor(Math.random()*l.length)]}
function enumerer(c){return c.length>1?c.slice(0,-1).join(", ")+" et "+c[c.length-1]:c[0]}
function texte(d){
  var k=Object.keys(P).filter(function(x){return d.themes.indexOf(x)>=0}),l=LIEU[d.coin]||LIEU[""],vie=hasard(VIE[d.age]||VIE[""]),debut=hasard(l[1])+(vie?", "+vie:""),nom,jour,aveu="";
  if(!k.length){nom="Le mystère "+l[0][0];jour=debut+", "+hasard(RIEN)}
  else{var a=hasard(k),autres=k.filter(function(x){return x!==a});
    nom=hasard(P[a][0])+" "+(autres.length?hasard(P[hasard(autres)][1]):l[0][0]);
    if(k.length<=3)jour=debut+". "+k.map(function(x){return hasard(P[x][2])}).join(" ");
    else{var b=hasard(BEAUCOUP);jour=debut+". "+b[0]+enumerer(k.map(function(x){return hasard(P[x][3])}))+". "+b[1]}
    aveu="Ce que vous n’avouez pas : "+hasard(P[hasard(k)][4])}
  var fin=[VEUT[d.rythme]?hasard(VEUT[d.rythme]):"",d.ecrit?hasard(MOT):""].filter(Boolean).join(" ");
  return [nom,jour,aveu,fin].filter(Boolean)}
var E='stroke="#2b2010" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
function tours(x,h,w){return '<rect x="'+x+'" y="'+(230-h)+'" width="'+w+'" height="'+h+'" fill="#e9e4da" stroke="#8b8578" stroke-width="2"/><path d="M'+(x+6)+' '+(242-h)+'h'+(w-12)+'m-'+(w-12)+' 16h'+(w-12)+'m-'+(w-12)+' 16h'+(w-12)+'m-'+(w-12)+' 16h'+(w-12)+'" stroke="#8b8578" stroke-width="5" stroke-dasharray="6 5" fill="none"/>'}
function arbre(x,y){return '<rect x="'+(x-3)+'" y="'+y+'" width="6" height="22" fill="#7a5619"/><circle cx="'+x+'" cy="'+(y-6)+'" r="18" fill="#6f9a5a"/>'}
var sol='<rect x="0" y="230" width="320" height="90" fill="#eadfc6"/>';
var DECOR={
"":[sol,""],
"Bassin de la Villette":['<g fill="#d9c9a4"><path d="M0 200h40v-30h38v30h30v-16h30v16h80v-40h34v40h68v20H0z"/></g><rect x="0" y="212" width="320" height="108" fill="#8fb4c4"/><path d="M12 236q10-7 20 0t20 0M246 228q10-7 20 0t20 0M230 312q10-7 20 0t20 0M20 306q10-7 20 0t20 0" stroke="#fff" stroke-width="3" fill="none"/><path d="M252 198h44l-10 14h-24z" fill="#fff" stroke="#5a3d14" stroke-width="2"/>',"Derrière vous, le bassin de la Villette."],
"Flandre":[tours(6,150,40)+tours(46,105,34)+tours(236,120,34)+tours(270,170,42)+sol,"Et les hautes tours de Flandre."],
"Rosa Parks":[sol+'<path d="M0 232h320" stroke="#6e6e73" stroke-width="4"/><g id="tram"><rect x="8" y="180" width="118" height="46" rx="14" fill="#4f8a7a"/><path d="M22 192h18v16H22zm26 0h18v16H48zm26 0h18v16H74zm26 0h14v16h-14z" fill="#eef7f4"/></g><rect x="222" y="96" width="88" height="24" rx="4" fill="#23407a"/><text x="266" y="113" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">Rosa Parks</text><path d="M266 120v110" stroke="#6e6e73" stroke-width="4"/>',"Le tram passe à Rosa Parks."],
"Buttes-Chaumont":['<path d="M0 190q70-50 150 20t170-30v140H0z" fill="#a9c58f"/><path d="M8 190l14-52 18-10 32 4 14 58z" fill="#b9a78a"/><g stroke="#5a3d14" stroke-width="3" fill="none"><path d="M30 130v-30m14 30v-30m14 30v-30m14 30v-30"/><path d="M26 130h50M26 100h50"/><path d="M28 100q23-30 46 0" fill="#e8f0d2"/></g>'+arbre(292,180)+arbre(268,196),"Là-haut, le temple des Buttes-Chaumont."],
"Place des Fêtes":[sol+'<path d="M0 22q160 46 320 0" fill="none" stroke="#5a3d14" stroke-width="2"/><g fill="#d6442f"><path d="M30 30l18 4-10 18zM102 42l18 2-9 18zM200 44l18-3-8 20z"/></g><g fill="#f2c443"><path d="M66 37l18 3-10 18zM152 45l18 0-9 19zM246 38l18-5-6 20z"/></g><rect x="234" y="170" width="80" height="60" fill="#fff"/><path d="M228 170l10-26h72l10 26z" fill="#d6442f"/><path d="M250 144l-6 26m24-26l-2 26m22-26l4 26" stroke="#fff" stroke-width="6"/>',"Une guirlande pour la place des Fêtes."],
"Belleville":['<path d="M0 180l320 60v80H0z" fill="#eadfc6"/><g fill="#d9c9a4"><path d="M0 180v-70h40v20h32v58z"/></g><path d="M262 214l14-92 14 97m-23-32h18m-14-30h10" stroke="#6e6e73" stroke-width="2.5" fill="none"/><path d="M12 126h10m8 0h10m-28 18h10m8 0h10m-28 18h10m8 0h10" stroke="#8a6420" stroke-width="6"/>',"La vue depuis les hauteurs de Belleville."],
"Ailleurs dans le 19e":['<g fill="#8d9aa8"><path d="M0 230v-52l30-22h40l14 22v52zM226 230v-66l22-18h50l22 18v66z"/></g><path d="M22 156v-18h12v10M262 146v-22h12v22" fill="#b0603f"/>'+sol,"Sur les toits du 19e."],
"Hors du 19e":['<path d="M0 214q80-30 170 4t150-14v116H0z" fill="#b9cc9a"/><path d="M52 232V96" stroke="#7a5619" stroke-width="6"/><path d="M20 100h70l16 16-16 16H20z" fill="#fff" stroke="#7a5619" stroke-width="3"/><text x="58" y="123" font-size="20" font-weight="700" fill="#8a6420" text-anchor="middle">19e</text>',"Un panneau vous montre le chemin du 19e."]};
var OBJ={
"Entraide entre voisins":['<g '+E+'><path d="M226 262h54v22h-54z" fill="#e9a825"/><path d="M280 266h14v14h-14zm14 5h18v4h-18z" fill="#6e6e73"/><path d="M238 284h20l-6 34h-20z" fill="#3c3c43"/></g>',"La perceuse que tout l’immeuble emprunte.",256,300],
"Marchés et recettes":['<g '+E+'><path d="M38 262q-8-40-20-44 2 16 10 26-14-8-20-2 16 4 22 20z" fill="#3f7d4a"/><circle cx="70" cy="256" r="17" fill="#d6442f"/><path d="M22 262h84l-12 52H34z" fill="#a87d35"/><path d="M28 280h72M34 297h60M48 264l6 48M78 264l-6 48" fill="none"/><path d="M34 262q30-52 60 0" fill="none"/></g>',"Un panier, avec le poireau qui dépasse.",64,312],
"Démarches et numérique":['<g '+E+'><rect x="140" y="258" width="40" height="58" rx="7" fill="#3c3c43"/><rect x="145" y="266" width="30" height="40" fill="#fff"/><path d="M151 286l7 8 12-15" fill="none" stroke="#3f7d4a" stroke-width="4"/></g>',"Un téléphone, enfin réparé.",160,316],
"Sorties et concerts":['<g '+E+'><path d="M98 148q-4-84 62-84t62 84" fill="none" stroke-width="8"/><rect x="87" y="134" width="20" height="38" rx="9" fill="#b3261e"/><rect x="213" y="134" width="20" height="38" rx="9" fill="#b3261e"/></g><path transform="translate(196 56)" d="M62 150v-26l18-5v24m-18 7a7 6 0 1 1-1 0zm18-7a7 6 0 1 1-1 0z" fill="#8a6420" stroke="#8a6420" stroke-width="3"/>',"Un casque : ça sent le concert.",160,150],
"Expositions et musées":['<g '+E+'><path d="M100 100q0-40 72-36 52 6 46 30-56-16-118 6z" fill="#7d2f3a"/><path d="M164 64l4-12"/></g>',"Un béret, pour les vernissages.",160,90],
"Nature et canal":['<g '+E+'><ellipse cx="132" cy="56" rx="28" ry="17" fill="#f2c443"/><circle cx="152" cy="36" r="13" fill="#f2c443"/><path d="M163 36l17 3-16 8z" fill="#e8792b"/><path d="M106 52l-10-12 16 4z" fill="#f2c443"/><path d="M118 56q14 12 28 0" fill="none"/></g><circle cx="155" cy="33" r="2.5" fill="#2b2010"/>',"Un canard du canal vous a adopté.",140,70],
"Idées en famille":['<g '+E+'><path d="M46 100q-6 60 40 150" fill="none" stroke-width="2"/><ellipse cx="44" cy="66" rx="27" ry="33" fill="#4f7fc4"/><path d="M39 99h11l-5 8z" fill="#4f7fc4"/></g><path d="M32 52q6-12 16-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',"Un ballon, et sûrement un goûter.",44,100],
"Énigmes et jeux":['<g font-weight="800" fill="#8a6420"><text x="258" y="66" font-size="46">?</text><text x="236" y="40" font-size="26">?</text><text x="290" y="44" font-size="30">?</text></g>',"Des mystères plein la tête.",262,60],
"Histoire du quartier":['<g '+E+'><circle cx="183" cy="146" r="25" fill="#dff0f5" fill-opacity=".55" stroke="#8a6420" stroke-width="6"/><circle cx="183" cy="147" r="10" fill="#fff"/><circle cx="184" cy="148" r="5.5" fill="#2b2010"/><path d="M200 165l34 40" stroke="#5a3d14" stroke-width="11" fill="none"/></g>',"Une loupe, pour les vieilles histoires.",183,146],
"Portraits d’habitants":['<g '+E+'><path d="M234 104h68q10 0 10 10v28q0 10-10 10h-46l-20 16 6-16h-8q-10 0-10-10v-28q0-10 10-10z" fill="#fff"/></g><text x="268" y="133" font-size="15" font-weight="700" fill="#2b2010" text-anchor="middle">Et alors…</text>',"Et tout le monde vous raconte sa vie.",240,168]};
var AGE={"":["#6b4a1f","#8a6420"],"Moins de 25 ans":["#7a4a16","#d97b3f"],"25 à 39 ans":["#2b2b30","#4f8a7a"],"40 à 59 ans":["#5b4636","#6a5a8c"],"60 à 74 ans":["#a7a7ad","#8a6420"],"75 ans et plus":["#e9e9ee","#5d6473"]};
function perso(age,coiffe){
 var c=AGE[age],h=c[0],vieux=age==="60 à 74 ans"||age==="75 ans et plus",s='';
 var h2=' fill="'+h+'"';
 s+='<g '+E+'>';
 if(coiffe===1)s+='<path class="t" pathLength="1" d="M100 140q-16 70 6 96h40l-4-60zM220 140q16 70-6 96h-40l4-60z"'+h2+'/>';
 if(coiffe===2)s+='<circle class="t" pathLength="1" cx="160" cy="74" r="24"'+h2+'/>';
 s+='<path class="t" pathLength="1" d="M74 320q4-74 56-88l30 12 30-12q52 14 56 88" fill="'+c[1]+'"/><path class="t" pathLength="1" d="M142 206v28q18 14 36 0v-28" fill="#f0c9a0"/>';
 s+='<circle class="t" pathLength="1" cx="103" cy="154" r="12" fill="#f0c9a0"/><circle class="t" pathLength="1" cx="217" cy="154" r="12" fill="#f0c9a0"/><ellipse class="t" pathLength="1" cx="160" cy="148" rx="57" ry="66" fill="#f0c9a0"/>';
 var cheveux=age==="Moins de 25 ans"?"M102 146q-8-72 58-70 8-16 24-14-8 8-4 16 40 12 38 68-16-6-22-34-36 24-94 34z":age==="75 ans et plus"?"M103 150q-14-44 16-62 8-16 28-8 14-12 30 0 24-6 30 16 22 16 10 54-10-14-12-34-40 14-88 4-8 10-14 30z":"M102 146q-6-68 58-68t58 68q-14-8-22-36-34 22-94 36z";
 s+='<path class="t" pathLength="1" d="'+cheveux+'"'+h2+'/>';
 if(coiffe===3)[[108,118],[116,94],[136,80],[160,75],[184,80],[204,94],[212,118]].forEach(function(c){s+='<circle class="t" pathLength="1" cx="'+c[0]+'" cy="'+c[1]+'" r="15"'+h2+'/>'});
 if(age==="40 à 59 ans")s+='<path d="M116 104q12-14 30-18M190 92q12 8 18 22" stroke="#d7d2cc" fill="none" stroke-width="4"/>';
 if(age==="75 ans et plus")s+='<path d="M132 230q28 26 56 0l8 12q-36 30-72 0z" fill="#b3261e"/>';
 s+='<path class="t" pathLength="1" d="M160 152q-2 14-8 20 6 4 12 1" fill="none"/><path class="t" pathLength="1" d="M138 186q22 20 44 0" fill="none"/>';
 s+='<path d="M128 131q9-6 18-1m28 0q9-5 18 1" fill="none"/></g>';
 s+='<g class="yeux"><circle cx="137" cy="146" r="5" fill="#2b2010"/><circle cx="183" cy="146" r="5" fill="#2b2010"/></g><g fill="#e79a8a" opacity=".5"><circle cx="124" cy="174" r="9"/><circle cx="196" cy="174" r="9"/></g>';
 if(vieux)s+='<g fill="none" stroke="#5a3d14" stroke-width="3"><circle cx="137" cy="146" r="15"/><circle cx="183" cy="146" r="15"/><path d="M152 144q8-6 16 0M122 146l-16 2M198 146l16 2"/></g>';
 return s}

function g(contenu,attr){return '<g '+(attr||'')+'>'+contenu+'</g>'}
function ton(h){var x=h.slice(1);if(x.length===3)x=x[0]+x[0]+x[1]+x[1]+x[2]+x[2];
 var l=(.299*parseInt(x.slice(0,2),16)+.587*parseInt(x.slice(2,4),16)+.114*parseInt(x.slice(4),16))/255;
 return l<.3?"#6b4c18":l<.52?"#a8874a":l<.72?"#d6c196":l<.93?"#efe5cd":"#ffffff"}
var SIGNE={};
SIGNE[CHAQUE]='<g '+E+'><path d="M18 164h34v18q0 14-17 14t-17-14z" fill="#fff"/><path d="M52 168q14 0 10 10t-12 8" fill="none"/><path d="M27 156q-6-7 0-14m12 14q-6-7 0-14" fill="none"/></g>';
SIGNE[SEMAINE]='<g '+E+'><rect x="12" y="142" width="52" height="52" rx="8" fill="#fff"/><path d="M12 158h52" fill="none"/><path d="M22 170h6m8 0h6m8 0h6M22 182h6m24 0h6" stroke-width="4"/><rect x="33" y="176" width="12" height="12" fill="#6b4c18"/></g>';
SIGNE[MIENS]='<g '+E+'><path d="M20 140h36v56l-18-12-18 12z" fill="#fff"/><path d="M38 170q-22-14-8-21 6-2 8 5 2-7 8-5 14 7-8 21z" fill="#6b4c18"/></g>';
function svg(d,coiffe){
  var th=d.themes,ordre=Object.keys(OBJ).filter(function(k){return th.indexOf(k)>=0}),deco=DECOR[d.coin]||DECOR[""],s=g(deco[0],'class="decor"')+g(perso(d.age,coiffe),'class="perso"');
  function obj(c,x,y){s+=g(c,'class="obj" style="transform-origin:'+x+'px '+y+'px"')}
  ordre.forEach(function(k){var o=OBJ[k];obj(o[0],o[2],o[3])});
  if(!th.length)obj('<g fill="#2b2010"><rect x="116" y="134" width="40" height="24" rx="10"/><rect x="164" y="134" width="40" height="24" rx="10"/><path d="M156 142h8" stroke="#2b2010" stroke-width="4"/></g>',160,146);
  if(th.length>5)obj('<path d="M232 96q14 20 0 26t0-26z" fill="#d6c196" stroke="#2b2010" stroke-width="2"/>',232,110);
  if(SIGNE[d.rythme])obj(SIGNE[d.rythme],38,167);
  if(d.ecrit)obj('<g '+E+'><rect x="189" y="252" width="34" height="23" rx="3" fill="#fff"/><path d="M190 253l16 12 16-12" fill="none"/></g>',206,264);
  return s.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,ton)}
/* place le dessin dans la zone et rend la fonction qui l'anime (environ trois secondes) */
function dessiner(zone,d){
  zone.innerHTML='<svg viewBox="0 0 320 320" role="img" aria-label="Votre portrait dessiné">'+svg(d,Math.floor(Math.random()*4))+'</svg>';
  var el=zone.firstChild,calme=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  function q(x){return [].slice.call(el.querySelectorAll(x))}
  if(!el.animate||calme)return function(){return 0};
  var anims=[];
  function go(e,k,delai,duree,o){var a=e.animate(k,{delay:delai,duration:duree,fill:"both",easing:o||"ease-in-out"});a.pause();anims.push(a)}
  go(q(".decor")[0],[{opacity:0},{opacity:.6}],0,600);
  q(".perso .t").forEach(function(p,i){p.style.strokeDasharray="1 2";go(p,[{strokeDashoffset:1,fillOpacity:0,opacity:0},{strokeDashoffset:.98,fillOpacity:0,opacity:1,offset:.05},{strokeDashoffset:0,fillOpacity:0,offset:.65},{strokeDashoffset:0,fillOpacity:1,opacity:1}],150+Math.min(i*90,700),600)});
  q(".perso > g:not(:first-child), .perso > g:first-child > path:not(.t)").forEach(function(e){go(e,[{opacity:0},{opacity:1}],1100,300)});
  var o=q(".obj"),pas=Math.min(250,1000/Math.max(o.length,1));
  o.forEach(function(e,i){go(e,[{transform:"scale(.6)",opacity:0},{transform:"scale(1)",opacity:1}],1500+i*pas,350,"cubic-bezier(.2,.8,.3,1)")});
  return function(){anims.forEach(function(a){a.play()});return 1500+o.length*pas+350}}
window.Portrait={texte:texte,dessiner:dessiner};
})();
