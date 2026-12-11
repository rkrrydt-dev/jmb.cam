/* Aide au code — permis moto (A1, A2, A) : leçons et questions.
   Utilisé par /cours-moto/ et /code-moto/. Règles vérifiées en décembre 2026. */
window.MOTO_S = {
  motoint:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#d7141a"/><circle cx="50" cy="50" r="35" fill="#fff"/><g fill="#111"><circle cx="32" cy="62" r="9"/><circle cx="68" cy="62" r="9"/></g><circle cx="32" cy="62" r="4" fill="#fff"/><circle cx="68" cy="62" r="4" fill="#fff"/><path d="M32 62 L46 48 H58 L68 62 M46 48 L42 40 H34 M58 48 L62 40" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  gravillons:`<svg viewBox="0 0 100 100"><polygon points="50,8 96,90 4,90" fill="#d7141a"/><polygon points="50,25 81,80 19,80" fill="#fff"/><g fill="#111"><circle cx="40" cy="70" r="3"/><circle cx="48" cy="66" r="2.5"/><circle cx="56" cy="71" r="3"/><circle cx="62" cy="64" r="2.5"/><circle cx="44" cy="58" r="2"/><circle cx="52" cy="56" r="2.5"/><circle cx="35" cy="64" r="2"/></g><path d="M34 52 Q50 40 66 52" stroke="#111" stroke-width="4" fill="none"/></svg>`,
  virage:`<svg viewBox="0 0 100 100"><polygon points="50,8 96,90 4,90" fill="#d7141a"/><polygon points="50,25 81,80 19,80" fill="#fff"/><path d="M42 78 V58 Q42 46 54 44 L62 42" stroke="#111" stroke-width="7" fill="none"/><polygon points="58,34 70,42 58,50" fill="#111"/></svg>`,
  casque:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#0b4ea2"/><path d="M24 62 Q22 28 52 26 Q78 26 78 54 L78 66 H40 Q30 66 24 62Z" fill="#fff"/><path d="M48 44 H76 V56 H50 Q46 56 46 50Z" fill="#0b4ea2"/></svg>`,
  feux:`<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#0b4ea2"/><path d="M30 34 Q14 50 30 66 Q44 66 44 50 Q44 34 30 34Z" fill="#fff"/><g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M52 40 L80 46"/><path d="M52 50 L80 56"/><path d="M52 60 L80 66"/></g></svg>`
};

window.MOTO_Q = [
/* Le permis moto */
{t:"Le permis",q:"Quel examen théorique faut-il réussir pour passer le permis moto ?",o:["Le code voiture (ETG)","L'épreuve théorique moto (ETM)","Aucun, seulement la pratique"],a:[1],e:"Depuis le 1er mars 2020, les candidats aux permis A1, A2 et A passent l'ETM, un code spécifique à la moto, distinct du code voiture."},
{t:"Le permis",q:"Pour réussir l'ETM, il faut au moins :",o:["30 bonnes réponses sur 40","35 bonnes réponses sur 40","38 bonnes réponses sur 40"],a:[1],e:"L'ETM compte 40 questions : il faut 35 bonnes réponses, soit 5 fautes au maximum."},
{t:"Le permis",q:"Une fois réussie, l'ETM est valable :",o:["1 an","3 ans","5 ans"],a:[2],e:"Le résultat favorable est valable 5 ans, dans la limite de 5 présentations à l'épreuve pratique."},
{t:"Le permis",q:"Le permis A1 permet de conduire, dès 16 ans :",o:["Une moto de 125 cm³ maximum et 11 kW maximum","Toutes les motos","Une moto de 35 kW"],a:[0],e:"Le A1 s'obtient dès 16 ans et concerne les motos légères : 125 cm³ et 11 kW au maximum."},
{t:"Le permis",q:"Le permis A2 s'obtient à partir de :",o:["16 ans","18 ans","21 ans"],a:[1],e:"Le permis A2 est accessible dès 18 ans, pour des motos de 35 kW au maximum."},
{t:"Le permis",q:"Avec un permis A2, la puissance de la moto est limitée à :",o:["11 kW","35 kW","Aucune limite"],a:[1],e:"Le A2 limite la puissance à 35 kW. Beaucoup de motos plus puissantes existent en version « bridée » A2."},
{t:"Le permis",q:"Pour passer du permis A2 au permis A (toutes motos), il faut :",o:["Repasser tout le permis","2 ans de permis A2 et une formation de 7 heures","Attendre 6 mois seulement"],a:[1],e:"Après 2 ans de A2, une formation de 7 heures en moto-école permet d'obtenir le permis A, sans nouvel examen."},
{t:"Le permis",q:"Le taux d'alcool maximal pour un motard en permis probatoire est de :",o:["0,2 g/l de sang","0,5 g/l de sang","0,8 g/l de sang"],a:[0],e:"En permis probatoire, la limite est de 0,2 g/l de sang, ce qui revient à ne pas boire du tout."},
/* Équipement */
{t:"Équipement",s:"casque",q:"Pour le conducteur et le passager d'une moto, le casque est :",o:["Conseillé","Obligatoire, et il doit être attaché","Obligatoire seulement hors agglomération"],a:[1],e:"Conducteur et passager doivent porter un casque homologué, attaché."},
{t:"Équipement",q:"Les gants à moto sont :",o:["Facultatifs l'été","Obligatoires et certifiés CE, pour le conducteur et le passager","Obligatoires seulement pour le conducteur"],a:[1],e:"Depuis 2016, conducteur et passager doivent porter des gants certifiés CE."},
{t:"Équipement",q:"Rouler sans gants certifiés expose à :",o:["Un simple rappel à l'ordre","Une amende de 68 € et le retrait d'1 point","Une amende de 11 €"],a:[1],e:"L'absence de gants certifiés CE est sanctionnée d'une amende de 68 € et d'un retrait d'1 point."},
{t:"Équipement",q:"Le gilet de haute visibilité doit être :",o:["Porté en permanence","Sur moi ou rangé sur la moto, et porté en cas d'arrêt d'urgence","Seulement dans la voiture"],a:[1],e:"Le motard doit avoir un gilet certifié CE sur lui ou dans un rangement, et le porter s'il quitte sa moto immobilisée sur la chaussée ou ses abords."},
{t:"Équipement",q:"Parmi ces équipements, lesquels ne sont pas obligatoires mais fortement recommandés ?",o:["Blouson, pantalon renforcé, bottes et airbag","Casque et gants","Le gilet à bord"],a:[0],e:"Seuls le casque, les gants et le gilet à bord sont obligatoires. Blouson, pantalon, bottes et airbag protègent pourtant beaucoup en cas de chute."},
{t:"Équipement",q:"Un casque homologué doit comporter :",o:["Des autocollants rétroréfléchissants","Une visière teintée","Un intercom"],a:[0],e:"Le casque homologué porte des éléments rétroréfléchissants pour être vu la nuit."},
{t:"Équipement",q:"Écouter de la musique avec des écouteurs sous le casque est :",o:["Autorisé","Interdit, seuls les dispositifs intégrés au casque sont tolérés","Autorisé à faible volume"],a:[1],e:"Écouteurs et oreillettes sont interdits ; seuls les systèmes intégrés au casque sont admis."},
{t:"Équipement",q:"Après une chute avec choc sur le casque, je dois :",o:["Le garder s'il n'a pas de fissure visible","Le remplacer","Le repeindre"],a:[1],e:"Après un choc, la coque peut être abîmée à l'intérieur sans que cela se voie : il faut changer de casque."},
{t:"Équipement",q:"Des vêtements clairs ou fluorescents à moto permettent surtout :",o:["D'avoir moins chaud","D'être mieux vu par les autres usagers","De rouler plus vite"],a:[1],e:"Le motard est petit dans le trafic : être visible réduit le risque qu'on lui coupe la route."},
/* La moto */
{t:"La moto",s:"feux",q:"De jour, à moto, les feux de croisement sont :",o:["Interdits","Obligatoires","Facultatifs"],a:[1],e:"Les motos doivent circuler avec les feux de croisement allumés, de jour comme de nuit."},
{t:"La moto",q:"La pression des pneus se vérifie :",o:["À froid","Après un long trajet","Peu importe"],a:[0],e:"Les pneus chauffent en roulant : la pression se contrôle à froid pour être juste."},
{t:"La moto",q:"Un pneu de moto sous-gonflé :",o:["Améliore la tenue de route","Rend la moto lourde et instable, surtout en virage","Ne change rien"],a:[1],e:"Un pneu sous-gonflé chauffe, s'use vite et rend la direction lourde et imprécise."},
{t:"La moto",q:"Une chaîne de transmission doit être :",o:["Le plus tendue possible","Correctement tendue et graissée régulièrement","Jamais touchée"],a:[1],e:"Une chaîne trop tendue ou trop lâche s'use vite et peut casser : on vérifie sa tension et on la graisse."},
{t:"La moto",q:"Avant de partir, je vérifie notamment :",o:["Pneus, freins, éclairage et rétroviseurs","Seulement le niveau d'essence","Rien si la moto a roulé la veille"],a:[0],e:"Un tour de la moto avant de partir évite bien des pannes et des chutes."},
{t:"La moto",q:"Le contrôle technique des motos :",o:["N'existe pas","Existe, comme pour les voitures","Ne concerne que les motos de course"],a:[1],e:"Le contrôle technique est devenu obligatoire pour les deux-roues motorisés."},
{t:"La moto",q:"Une plaque d'immatriculation inclinée ou relevée sur une moto est :",o:["Autorisée","Interdite","Autorisée seulement sur circuit"],a:[1],e:"La plaque doit être lisible, fixe et non modifiée : une plaque non conforme est sanctionnée."},
{t:"La moto",q:"Un pot d'échappement modifié et trop bruyant est :",o:["Autorisé","Interdit","Autorisé hors agglomération"],a:[1],e:"Le bruit est réglementé : un échappement non homologué est interdit."},
/* Position et trajectoire */
{t:"Trajectoire",q:"En ligne droite, je me place plutôt :",o:["Collé au trottoir","Dans la partie gauche de ma voie, pour être vu et voir loin","Sur la ligne médiane"],a:[1],e:"Rouler dans le tiers gauche de sa voie permet d'être vu dans les rétroviseurs et de mieux voir devant, sans mordre sur la voie d'en face."},
{t:"Trajectoire",s:"virage",q:"Avant un virage, je dois :",o:["Freiner dans le virage","Adapter ma vitesse avant d'entrer dans le virage","Accélérer fort avant"],a:[1],e:"On freine en ligne droite, avant le virage. Freiner fort en courbe peut faire chuter."},
{t:"Trajectoire",q:"Dans un virage, mon regard doit se porter :",o:["Sur la roue avant","Loin, vers la sortie du virage","Sur l'obstacle à éviter"],a:[1],e:"La moto va là où l'on regarde : on regarde loin, vers la sortie du virage."},
{t:"Trajectoire",q:"Dans un virage à droite, la trajectoire de sécurité consiste à :",o:["Se coller à droite","Rester plutôt vers l'extérieur pour voir loin, sans déborder sur l'autre voie","Couper le virage"],a:[1],e:"Rester à l'extérieur du virage donne une meilleure visibilité ; on ne mord jamais sur la voie d'en face."},
{t:"Trajectoire",q:"Dans un virage à gauche, je dois faire attention :",o:["À ma tête qui peut dépasser sur la voie d'en face en penchant","À rien de particulier","Aux piétons à droite seulement"],a:[0],e:"En penchant à gauche, le buste peut empiéter sur l'autre voie : on garde de la marge avec la ligne médiane."},
{t:"Trajectoire",q:"Je dois dépasser un camion. Je fais attention :",o:["À son angle mort et au souffle d'air","À rien, une moto est rapide","À le dépasser par la droite"],a:[0],e:"On ne reste pas dans l'angle mort du camion, et on se méfie du souffle qui peut déstabiliser la moto."},
{t:"Trajectoire",q:"Les autocollants « angles morts » sur les camions et les bus indiquent :",o:["Une décoration","Les zones où le conducteur ne me voit pas","Une interdiction de dépasser"],a:[1],e:"Ils signalent les zones invisibles pour le chauffeur. À moto, on n'y reste pas."},
/* Freinage */
{t:"Freinage",q:"Pour freiner efficacement à moto, j'utilise :",o:["Seulement le frein arrière","Les deux freins","Seulement le frein moteur"],a:[1],e:"On utilise les deux freins ensemble. Le frein avant fournit la plus grande partie de la puissance de freinage."},
{t:"Freinage",q:"Le frein qui freine le plus fort sur une moto est :",o:["Le frein arrière","Le frein avant","Le frein moteur"],a:[1],e:"Au freinage, le poids passe sur l'avant : c'est le frein avant qui est le plus efficace."},
{t:"Freinage",q:"Avec l'ABS, en freinage d'urgence, je dois :",o:["Freiner fort et franchement sans relâcher","Pomper sur le frein","Ne pas freiner"],a:[0],e:"L'ABS empêche les roues de se bloquer : on freine fort et on maintient la pression."},
{t:"Freinage",q:"Sur route mouillée, la distance de freinage :",o:["Diminue","Augmente nettement","Ne change pas"],a:[1],e:"L'adhérence baisse sous la pluie : il faut plus de distance pour s'arrêter, donc rouler moins vite et plus loin des autres."},
{t:"Freinage",q:"La distance de sécurité minimale avec le véhicule de devant correspond à :",o:["Au moins 2 secondes","1 mètre","1 longueur de moto"],a:[0],e:"Comme en voiture, on garde au moins 2 secondes, et davantage sous la pluie."},
{t:"Freinage",q:"Freiner fort sur une bande blanche mouillée peut :",o:["Améliorer le freinage","Faire glisser la moto","Ne rien changer"],a:[1],e:"Peinture, plaques d'égout et rails sont glissants quand ils sont mouillés : on évite de freiner ou de pencher dessus."},
/* Inter-files */
{t:"Inter-files",q:"La circulation inter-files est autorisée en France :",o:["Partout, même en ville","Depuis janvier 2025, sous conditions, sur certaines routes","Jamais"],a:[1],e:"Depuis le 11 janvier 2025, la circulation inter-files est autorisée dans toute la France, mais seulement sur certaines routes et à certaines conditions."},
{t:"Inter-files",q:"L'inter-files est possible sur :",o:["Les autoroutes et routes à chaussées séparées d'au moins 2 voies, limitées à 70 km/h ou plus","Toutes les routes à double sens","Les rues en ville"],a:[0],e:"Elle est réservée aux autoroutes et routes à chaussées séparées par un terre-plein, d'au moins 2 voies, limitées à 70 km/h ou plus."},
{t:"Inter-files",q:"En inter-files, ma vitesse ne doit pas dépasser :",o:["30 km/h","50 km/h","70 km/h"],a:[1],e:"La vitesse est limitée à 50 km/h, et à 30 km/h si l'une des files est à l'arrêt."},
{t:"Inter-files",q:"En inter-files, si l'une des deux files est à l'arrêt, je roule au maximum à :",o:["30 km/h","50 km/h","20 km/h"],a:[0],e:"Quand une file est arrêtée, la limite descend à 30 km/h."},
{t:"Inter-files",q:"En inter-files, je circule entre :",o:["N'importe quelles files","Les deux files les plus à gauche","La file de droite et la bande d'arrêt d'urgence"],a:[1],e:"On circule entre les deux files les plus à gauche, jamais sur la bande d'arrêt d'urgence."},
{t:"Inter-files",q:"Quand la circulation redevient fluide (plus de 50 km/h), je dois :",o:["Continuer en inter-files","Reprendre ma place dans une file","Accélérer"],a:[1],e:"Dès que le trafic dépasse 50 km/h sur une des files, le motard reprend sa place dans le flux normal."},
{t:"Inter-files",q:"L'inter-files est interdite quand :",o:["Une voie est en travaux, enneigée ou verglacée","Il fait nuit","Il y a des camions"],a:[0],e:"Elle est interdite si une des voies est en travaux ou couverte de neige ou de verglas."},
{t:"Inter-files",q:"Rouler entre les files sur la bande d'arrêt d'urgence est :",o:["Autorisé en cas de bouchon","Interdit","Autorisé à 30 km/h"],a:[1],e:"La bande d'arrêt d'urgence est réservée aux arrêts d'urgence et aux secours."},
/* Autres usagers */
{t:"Autres usagers",q:"Un automobiliste attend pour sortir d'une rue à droite. À moto, je dois :",o:["Accélérer pour passer vite","Me méfier : il peut ne pas me voir et me couper la route","Klaxonner en continu"],a:[1],e:"La moto est fine et souvent mal estimée : on anticipe le refus de priorité et on se prépare à freiner."},
{t:"Autres usagers",q:"Un véhicule devant moi met son clignotant à gauche. Je dois :",o:["Le dépasser par la gauche","Ne pas le dépasser par la gauche","Klaxonner"],a:[1],e:"Il va tourner à gauche : on ne le dépasse pas de ce côté. Le dépassement par la droite est alors possible s'il s'est décalé et s'il y a la place."},
{t:"Autres usagers",q:"En ville, je remonte une file de voitures arrêtées au feu. Je fais surtout attention :",o:["Aux portières qui s'ouvrent et aux piétons qui traversent entre les voitures","À rien","Aux camions seulement"],a:[0],e:"Une portière ou un piéton peut surgir : on roule doucement et on se tient prêt à freiner."},
{t:"Autres usagers",q:"Je dépasse un cycliste hors agglomération. Je laisse au moins :",o:["50 cm","1 m","1,50 m"],a:[2],e:"Hors agglomération, l'écart latéral minimal avec un cycliste est de 1,50 m (1 m en ville)."},
{t:"Autres usagers",q:"Je roule en groupe. La bonne pratique est :",o:["Rouler en quinconce, chacun à son rythme et avec ses distances","Coller le motard devant","Faire la course"],a:[0],e:"Chacun garde ses distances et roule à son niveau. Suivre de trop près un motard plus rapide pousse à la faute."},
/* Signalisation */
{t:"Signalisation",s:"motoint",q:"Ce panneau signifie :",o:["Accès interdit aux motos","Parking pour motos","Fin de route pour motos"],a:[0],e:"Rond à bord rouge avec une moto : l'accès est interdit aux motocyclettes."},
{t:"Signalisation",s:"gravillons",q:"Ce panneau annonce :",o:["Un passage d'animaux","Des projections de gravillons","Une route en terre"],a:[1],e:"Danger de gravillons : adhérence réduite et projections, on ralentit et on évite de freiner ou pencher fort."},
{t:"Signalisation",s:"virage",q:"Ce panneau annonce :",o:["Un virage à droite","Un virage à gauche","Une route sinueuse"],a:[0],e:"Il annonce un virage dangereux à droite : on adapte sa vitesse avant d'y entrer."},
{t:"Signalisation",s:"stop",q:"Au STOP, à moto, je dois :",o:["Ralentir seulement","M'arrêter complètement, pied au sol, puis céder le passage","M'arrêter seulement si quelqu'un arrive"],a:[1],e:"Arrêt complet obligatoire à la ligne, même sans personne, puis on cède le passage."},
{t:"Signalisation",s:"lim",n:80,q:"En permis probatoire, sur une route limitée à 80 km/h, je peux rouler à :",o:["80 km/h","70 km/h","90 km/h"],a:[0],e:"Sur les routes à 80 km/h, la limite est la même pour les jeunes conducteurs."},
{t:"Signalisation",s:"lim",n:130,q:"En permis probatoire, sur autoroute (130 km/h), ma vitesse maximale est de :",o:["130 km/h","110 km/h","90 km/h"],a:[1],e:"Pendant la période probatoire, on est limité à 110 km/h sur autoroute."},
/* Conditions difficiles */
{t:"Météo",q:"Les premières gouttes de pluie après une période sèche rendent la route :",o:["Plus adhérente","Très glissante","Identique"],a:[1],e:"L'eau se mélange à la poussière et aux traces d'huile : la route devient très glissante au début de la pluie."},
{t:"Météo",q:"Par vent latéral fort, à moto :",o:["Je roule plus vite pour être stable","Je ralentis et je tiens fermement le guidon, surtout en sortie de pont ou de forêt","Je ne fais rien de particulier"],a:[1],e:"Les rafales peuvent déporter la moto : on ralentit et on anticipe les zones découvertes."},
{t:"Météo",q:"Des gravillons dans un virage. Je dois :",o:["Freiner fort et pencher","Redresser et passer doucement, sans freiner brutalement","Accélérer"],a:[1],e:"Sur les gravillons, on évite les actions brusques : moins d'angle, pas de freinage fort."},
{t:"Météo",q:"La nuit, à moto, je suis :",o:["Plus visible","Moins visible, je dois adapter ma vitesse et ma position","Aussi visible que de jour"],a:[1],e:"Un seul phare et une silhouette fine : les autres usagers évaluent mal la distance et la vitesse d'une moto la nuit."},
{t:"Météo",q:"En cas de grosse chaleur, à moto :",o:["Je retire mes gants et mon blouson","Je garde mon équipement et je bois régulièrement","Je roule plus vite pour avoir de l'air"],a:[1],e:"Les gants restent obligatoires ; il existe des équipements ventilés. On boit souvent et on fait des pauses."},
/* Passager et chargement */
{t:"Passager",q:"Mon passager doit porter :",o:["Un casque seulement","Un casque attaché et des gants certifiés","Rien s'il a plus de 18 ans"],a:[1],e:"Le passager a les mêmes obligations que le conducteur : casque attaché et gants certifiés CE."},
{t:"Passager",q:"Un enfant de moins de 5 ans transporté à moto doit être :",o:["Assis devant le conducteur","Installé dans un siège adapté et attaché","Transporté sans obligation"],a:[1],e:"En dessous de 5 ans, l'enfant doit être installé dans un siège conçu pour cela, avec un système de retenue."},
{t:"Passager",q:"Avec un passager, la moto :",o:["Freine plus vite","Est plus lourde : les distances de freinage augmentent","Ne change pas de comportement"],a:[1],e:"Le poids en plus allonge le freinage et rend la moto moins vive : on adapte sa conduite et on règle suspensions et pneus."},
{t:"Passager",q:"Je conseille à mon passager de :",o:["Bouger beaucoup dans les virages","Suivre mes mouvements et garder les pieds sur les repose-pieds","Se pencher à l'inverse des virages"],a:[1],e:"Le passager suit le mouvement du conducteur et garde les pieds sur les repose-pieds, même à l'arrêt."},
{t:"Passager",q:"Avec un chargement lourd (bagages), je dois :",o:["Ajuster la pression des pneus et le réglage des suspensions","Rien de spécial","Rouler plus vite"],a:[0],e:"Le constructeur indique la pression et les réglages pour rouler chargé."},
/* Comportement */
{t:"Comportement",q:"La fatigue au guidon d'une moto :",o:["Est sans danger","Diminue la vigilance et les réflexes","Se combat en roulant plus vite"],a:[1],e:"On fait une pause au moins toutes les 2 heures ; à moto la fatigue vient plus vite (vent, bruit, position)."},
{t:"Comportement",q:"Tenir son téléphone en main en conduisant une moto est puni de :",o:["135 € et 3 points","Rien à l'arrêt","Un avertissement"],a:[0],e:"Comme en voiture : 135 € et 3 points."},
{t:"Comportement",q:"Après avoir consommé de l'alcool, à moto, le risque d'accident :",o:["Baisse","Augmente fortement","Ne change pas"],a:[1],e:"L'alcool réduit l'équilibre, la vision et les réflexes, indispensables à moto."},
{t:"Comportement",q:"Faire un « wheeling » (rouler sur la roue arrière) sur la route est :",o:["Autorisé","Interdit et dangereux","Toléré le dimanche"],a:[1],e:"C'est une manœuvre dangereuse, interdite sur la voie publique."},
{t:"Comportement",q:"Le cannabis au guidon :",o:["Améliore la concentration","Altère la vigilance et les réflexes, et c'est un délit","Est autorisé en petite quantité"],a:[1],e:"Conduire après avoir consommé des stupéfiants est un délit (retrait de 6 points, amende, suspension possible)."},
/* Secourisme */
{t:"Secourisme",q:"Un motard est blessé et inconscient après une chute. Son casque :",o:["Je le retire tout de suite","Je ne le retire pas, sauf geste de secours indispensable par une personne formée","Je le retire pour qu'il respire mieux"],a:[1],e:"Retirer le casque peut aggraver une lésion de la colonne : on le laisse, sauf nécessité vitale et geste maîtrisé."},
{t:"Secourisme",q:"Sur un accident, l'ordre des actions est :",o:["Alerter, Protéger, Secourir","Protéger, Alerter, Secourir","Secourir, Alerter, Protéger"],a:[1],e:"On retient PAS : Protéger (éviter le sur-accident), Alerter (112, 15, 18 ou 17), puis Secourir."},
{t:"Secourisme",q:"Le numéro d'urgence européen est :",o:["15","112","18"],a:[1],e:"Le 112 fonctionne dans toute l'Europe, même depuis un téléphone sans carte SIM."},
{t:"Secourisme",q:"Après un accident de moto, le gilet de haute visibilité :",o:["Reste rangé","Doit être enfilé avant de quitter la chaussée ou de s'en approcher","Est inutile de jour"],a:[1],e:"Le gilet permet d'être vu par les autres usagers et évite le sur-accident."}
];

window.MOTO_LES = [
{t:"Le permis",n:"Le permis moto et l'ETM",s:[
 {h:"Trois catégories de permis moto",p:"<ul><li><strong>A1</strong> dès 16 ans : motos légères, 125 cm³ et 11 kW au maximum.</li><li><strong>A2</strong> dès 18 ans : motos de 35 kW au maximum.</li><li><strong>A</strong> : toutes les motos, après 2 ans de A2 et une formation de 7 heures.</li></ul>",c:"Le A2 est le permis moto le plus passé : il ouvre ensuite la porte au A."},
 {h:"L'épreuve théorique moto (ETM)",p:"<p>Depuis 2020, les motards passent un code à eux : l'<strong>ETM</strong>. Elle compte <strong>40 questions</strong> (dont une dizaine en vidéo) et il faut <strong>35 bonnes réponses</strong>. Le résultat est valable <strong>5 ans</strong>.</p>",c:"5 fautes maximum : il faut réviser tous les thèmes, y compris la mécanique et l'équipement."},
 {h:"Le permis probatoire",p:"<p>Comme pour la voiture, le jeune permis commence avec un capital réduit de points, des limitations de vitesse plus basses (110 km/h sur autoroute, 100 sur 2×2 voies, 80 sur route) et un taux d'alcool limité à <strong>0,2 g/l</strong>.</p>",c:"0,2 g/l : en pratique, zéro verre."}
]},
{t:"Équipement",n:"L'équipement du motard",s:[
 {k:'casque',h:"Le casque",p:"<p>Obligatoire pour le conducteur et le passager, <strong>homologué et attaché</strong>. Il porte des autocollants rétroréfléchissants. Après un choc, il doit être remplacé.</p>",c:"Seuls les systèmes audio intégrés au casque sont tolérés, les écouteurs sont interdits."},
 {h:"Les gants",p:"<p>Obligatoires depuis 2016 pour le conducteur et le passager, <strong>certifiés CE</strong>. Sans gants : <strong>68 € et 1 point</strong>.</p>",c:"Même en été et pour un petit trajet."},
 {h:"Le gilet de haute visibilité",p:"<p>Il doit être sur toi ou rangé sur la moto, et tu dois l'<strong>enfiler en cas d'arrêt d'urgence</strong> si tu quittes la moto sur la chaussée ou ses abords.</p>",c:"Pas de gilet à bord : amende. Gilet non porté après un arrêt d'urgence : amende plus lourde."},
 {h:"Les équipements recommandés",p:"<p>Blouson et pantalon renforcés, bottes montantes, dorsale et gilet airbag ne sont pas obligatoires, mais ils réduisent fortement les blessures. Les couleurs claires aident à être vu.</p>",c:"À l'ETM, il faut savoir distinguer l'obligatoire du recommandé."}
]},
{t:"La moto",n:"Connaître et entretenir sa moto",s:[
 {k:'feux',h:"Les feux",p:"<p>À moto, les <strong>feux de croisement sont obligatoires de jour comme de nuit</strong>. Vérifie aussi les clignotants et le feu stop.</p>",c:"Être vu, c'est la première protection du motard."},
 {h:"Les pneus",p:"<p>Vérifie l'usure et la <strong>pression à froid</strong>. Un pneu sous-gonflé rend la moto lourde et instable ; il faut augmenter la pression avec un passager ou des bagages, selon les indications du constructeur.</p>",c:"Les pneus sont le seul contact avec la route : 2 petites surfaces seulement."},
 {h:"La chaîne et les freins",p:"<p>La chaîne doit être <strong>tendue correctement et graissée</strong>. Les freins doivent réagir franchement ; contrôle aussi le niveau du liquide.</p>",c:"Un tour de la moto avant de partir : pneus, freins, éclairage, rétros."},
 {h:"Papiers et règles",p:"<p>Assurance obligatoire, carte grise, contrôle technique. La plaque doit être fixe et lisible, et l'échappement homologué.</p>",c:"Plaque inclinée ou pot non homologué : sanctionnés."}
]},
{t:"Trajectoire",n:"Position et virages",s:[
 {h:"Bien se placer dans sa voie",p:"<p>En ligne droite, roule plutôt dans la <strong>partie gauche de ta voie</strong> : tu es vu dans les rétroviseurs et tu vois plus loin, sans mordre sur la voie d'en face.</p>",c:"Évite de rester dans les angles morts des voitures et des camions."},
 {k:'virage',h:"Aborder un virage",p:"<ul><li><strong>Avant</strong> : on ralentit en ligne droite.</li><li><strong>Pendant</strong> : on regarde loin, vers la sortie, et on garde un filet de gaz.</li><li><strong>Trajectoire de sécurité</strong> : rester vers l'extérieur pour voir loin, sans jamais déborder sur l'autre voie.</li></ul>",c:"La moto va là où tu regardes."},
 {h:"Virage à gauche",p:"<p>En penchant, ton buste et ta tête peuvent dépasser sur la voie d'en face : garde une marge avec la ligne médiane.</p>",c:"Un véhicule en face peut lui aussi couper le virage."}
]},
{t:"Freinage",n:"Freiner et s'arrêter",s:[
 {h:"Les deux freins",p:"<p>On freine avec <strong>les deux freins ensemble</strong>. Le <strong>frein avant</strong> est le plus puissant, car le poids passe sur l'avant au freinage.</p>",c:"Freiner fort, c'est en ligne droite, moto droite."},
 {h:"L'ABS",p:"<p>L'ABS empêche les roues de bloquer. En urgence, freine <strong>fort et sans relâcher</strong>.</p>",c:"L'ABS aide, mais ne raccourcit pas la distance sur sol glissant."},
 {h:"Distances",p:"<p>Garde au moins <strong>2 secondes</strong> avec le véhicule de devant, davantage sous la pluie. La distance d'arrêt augmente fortement avec la vitesse et sur route mouillée.</p>",c:"Bandes blanches, plaques d'égout et rails mouillés : on évite d'y freiner."}
]},
{t:"Inter-files",n:"La circulation inter-files",s:[
 {h:"Autorisée depuis 2025",p:"<p>Depuis le <strong>11 janvier 2025</strong>, la circulation inter-files est autorisée dans toute la France, mais seulement :</p><ul><li>sur les <strong>autoroutes</strong> et routes à <strong>chaussées séparées</strong> d'au moins 2 voies,</li><li>limitées à <strong>70 km/h ou plus</strong>,</li><li>entre les <strong>deux files les plus à gauche</strong>.</li></ul>",c:"Jamais en ville, jamais sur une route à double sens, jamais sur la bande d'arrêt d'urgence."},
 {h:"Les vitesses",p:"<p><strong>50 km/h maximum</strong>, et <strong>30 km/h</strong> si l'une des files est à l'arrêt. Dès que le trafic dépasse 50 km/h sur une des files, tu reprends ta place.</p>",c:"Interdite aussi quand une voie est en travaux, enneigée ou verglacée."}
]},
{t:"Autres usagers",n:"Partager la route",s:[
 {h:"Être vu et anticiper",p:"<p>La moto est fine : les automobilistes évaluent mal sa vitesse et peuvent te couper la route. Anticipe les refus de priorité, surtout aux intersections et sorties de parking.</p>",c:"Un clignotant ne garantit rien : observe les roues et le regard du conducteur."},
 {h:"Camions, bus et angles morts",p:"<p>Ne reste pas dans les angles morts signalés par les autocollants. En dépassant un camion, méfie-toi du souffle d'air.</p>",c:"Si tu ne vois pas ses rétroviseurs, il ne te voit pas."},
 {h:"Cyclistes, piétons, portières",p:"<p>Écart de <strong>1 m en ville et 1,50 m hors agglomération</strong> pour dépasser un cycliste. En remontant une file arrêtée, attention aux portières et aux piétons.</p>",c:"Roule au pas entre les voitures arrêtées."},
 {h:"Rouler en groupe",p:"<p>En <strong>quinconce</strong>, jamais de front, chacun avec ses distances et à son rythme.</p>",c:"Ne cherche pas à suivre un motard plus rapide."}
]},
{t:"Signalisation",n:"Panneaux utiles au motard",s:[
 {k:'motoint',h:"Interdit aux motos",p:"<p>Rond à bord rouge avec une moto : l'accès est interdit aux motocyclettes.</p>",c:"Rond rouge = interdiction."},
 {k:'gravillons',h:"Gravillons",p:"<p>Projections et perte d'adhérence : ralentis, garde tes distances, évite de freiner fort ou de trop pencher.</p>",c:"Très dangereux en virage."},
 {k:'virage',h:"Virages",p:"<p>Le triangle annonce un virage dangereux : adapte ta vitesse <strong>avant</strong>.</p>",c:"Freiner dans le virage peut faire chuter."}
]},
{t:"Météo",n:"Pluie, vent et nuit",s:[
 {h:"La pluie",p:"<p>Les <strong>premières gouttes</strong> sont les plus dangereuses : l'eau se mélange à la poussière et à l'huile. Freine plus tôt, évite peintures et plaques.</p>",c:"Sous la pluie : plus doux, plus lent, plus loin."},
 {h:"Le vent",p:"<p>Les rafales déportent la moto, surtout en sortie de forêt, de pont ou en croisant un camion. Ralentis et garde le guidon souple mais ferme.</p>",c:"Anticipe les zones découvertes."},
 {h:"La nuit",p:"<p>Un seul phare : les autres estiment mal ta distance. Réduis ta vitesse et porte des éléments réfléchissants.</p>",c:"Visière propre, sans rayures."}
]},
{t:"Passager",n:"Passager et chargement",s:[
 {h:"Le passager",p:"<p>Casque attaché et gants certifiés obligatoires. Il garde les pieds sur les <strong>repose-pieds</strong> et suit tes mouvements. Un enfant de <strong>moins de 5 ans</strong> doit être dans un siège adapté avec un système de retenue.</p>",c:"Explique au passager comment se tenir avant de partir."},
 {h:"Le chargement",p:"<p>Plus de poids = freinage plus long et moto moins vive. Adapte la pression des pneus et les suspensions selon le constructeur.</p>",c:"Répartis les bagages bas et au centre."}
]},
{t:"Secourisme",n:"En cas d'accident",s:[
 {h:"Protéger, Alerter, Secourir",p:"<p>D'abord <strong>Protéger</strong> (gilet, signaler l'accident), puis <strong>Alerter</strong> (112, 15, 18 ou 17), enfin <strong>Secourir</strong>.</p>",c:"Le 112 marche dans toute l'Europe."},
 {h:"Le casque du motard blessé",p:"<p><strong>On ne retire pas le casque</strong> d'un motard blessé : on risque d'aggraver une lésion de la colonne. Seul un geste vital, fait par une personne formée, peut le justifier.</p>",c:"Parle-lui, couvre-le, ne le bouge pas."}
]}
];
