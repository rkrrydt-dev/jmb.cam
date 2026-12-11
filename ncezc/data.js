/* =====================================================================
   NCEZC — données de la team (à modifier ici, la page se met à jour seule)
   ---------------------------------------------------------------------
   Stats relevées sur tracker.gg le 11/12/2026 (saison V26 : Acte 6, compétitif).
   • joueurs  : joue: false = membre de la team qui ne joue pas (section à part).
                rang, meilleur rang (peak), rôle, agent principal, stats de la
                saison (saison), score de combat moyen en Premier (acsPremier),
                image (portrait dans le dossier joueurs/), tracker (lien).
   • equipe   : l'équipe Premier.
   • tournois : un bloc { ... } par tournoi.
   • matchs   : un bloc { ... } par match. resultat : "V" ou "D".
                stats : k = kills, d = morts, a = assists (acs optionnel).
   Dates au format "AAAA-MM-JJ".
   ===================================================================== */
window.NCEZC = {
  jeu: "Valorant",
  majLe: "2026-12-11",

  equipe: {
    nom: "NCEC Corp", tag: "#NCEC", region: "France", division: "Advanced 2",
    classement: "#42", score: 275, creee: "2026-11-08",
    lien: "https://tracker.gg/valorant/premier/teams/7dc6baf2-a9e2-4d31-b798-fe3a08187a87"
  },

  joueurs: [
    { pseudo: "JMB", image: "joueurs/JMB.webp", joue: false },
    { pseudo: "Twisdoo", riot: "Twisdoo#MATE", image: "joueurs/Twisdoo.webp",
      rang: "Ascendant 1", peak: "Ascendant 2", role: "Duelliste", agent: "Reyna",
      saison: { matchs: 23, v: 13, d: 10, kd: 1.37, acs: 273.6, hs: "18.9 %", kast: "73.5 %", win: "56.5 %" },
      acsPremier: 326.2,
      tracker: "https://tracker.gg/valorant/profile/riot/Twisdoo%23MATE/overview" },
    { pseudo: "Skici", riot: "Skicii#40726", image: "joueurs/Skici.webp",
      rang: "Non classé", peak: "Gold 1", role: "Duelliste", agent: "Hush",
      saison: { matchs: 63, v: 26, d: 33, kd: 0.94, acs: 210.6, hs: "20.4 %", kast: "65.8 %", win: "41.3 %" },
      acsPremier: 166.5,
      tracker: "https://tracker.gg/valorant/profile/riot/Skicii%2340726/overview" },
    { pseudo: "LnTm39", riot: "LnTm39#EUW", image: "joueurs/LnTm39.webp",
      rang: "Diamond 2", peak: "Diamond 2", role: "Sentinelle", agent: "Killjoy",
      saison: { matchs: 19, v: 11, d: 8, kd: 1.02, acs: 209.7, hs: "14.8 %", kast: "71.3 %", win: "57.9 %" },
      acsPremier: 247.5,
      tracker: "https://tracker.gg/valorant/profile/riot/LnTm39%23EUW/overview" },
    { pseudo: "Dadoule", riot: "Dadoule#3727", image: "joueurs/Dadoule.webp",
      rang: "Gold 3", peak: "Platinum 1", role: "Initiatrice", agent: "KAY/O",
      saison: { matchs: 53, v: 31, d: 22, kd: 0.79, acs: 171.4, hs: "22.8 %", kast: "68.0 %", win: "58.5 %" },
      acsPremier: 148.7,
      tracker: "https://tracker.gg/valorant/profile/riot/Dadoule%233727/overview" },
    { pseudo: "Kiinza", image: "joueurs/Kiinza.webp?v=2", joue: false },
    { pseudo: "Maeriie", image: "joueurs/Maeriie.webp", joue: false },
    { pseudo: "Oli", riot: "oli22#666", image: "joueurs/Oli.webp",
      rang: "Platinum 1", peak: "Platinum 2", role: "Contrôleur", agent: "Clove",
      saison: { matchs: 43, v: 22, d: 21, kd: 0.87, acs: 192.6, hs: "15.4 %", kast: "73.1 %", win: "51.2 %" },
      acsPremier: 179.9,
      tracker: "https://tracker.gg/valorant/profile/riot/oli22%23666/overview" },
    { pseudo: "Atlaas06", image: "joueurs/Atlaas06.webp", riot: "Ncec Atlaas06#1809",
      rang: "Silver 1", peak: "Silver 2", role: "Duelliste", agent: "Neon",
      saison: { matchs: 133, v: 58, d: 73, kd: 0.61, acs: 145.1, hs: "15.1 %", kast: "61.6 %", win: "43.6 %" },
      acsPremier: 126.1,
      tracker: "https://tracker.gg/valorant/profile/riot/Ncec%20Atlaas06%231809/overview" }
  ],

  tournois: [
    { nom: "Premier — NCEC Corp", debut: "2026-11-08", statut: "en cours",
      format: "Ligue Premier France, division Advanced 2",
      classement: "42e · 275 points · 2 victoires, 4 défaites",
      lien: "https://tracker.gg/valorant/premier/teams/7dc6baf2-a9e2-4d31-b798-fe3a08187a87" }
  ],

  matchs: [
    { date: "2026-11-26", tournoi: "Premier", adversaire: "9LEAVES", carte: "Abyss", score: "9-13", resultat: "D",
      stats: { Oli: { k: 13, d: 16, a: 8 }, Atlaas06: { k: 9, d: 20, a: 7 }, Dadoule: { k: 11, d: 18, a: 8 }, LnTm39: { k: 17, d: 17, a: 5 }, Twisdoo: { k: 18, d: 17, a: 1 } } },
    { date: "2026-11-25", tournoi: "Premier", adversaire: "SHINRAI RONIN", carte: "Abyss", score: "4-13", resultat: "D",
      stats: { Atlaas06: { k: 12, d: 13, a: 1 }, Dadoule: { k: 3, d: 14, a: 4 }, Skici: { k: 5, d: 16, a: 4 }, LnTm39: { k: 9, d: 16, a: 6 }, Twisdoo: { k: 18, d: 15, a: 4 } } },
    { date: "2026-11-19", tournoi: "Premier", adversaire: "仙人抚我顶", carte: "Summit", score: "2-13", resultat: "D",
      stats: { Oli: { k: 9, d: 13, a: 2 }, Atlaas06: { k: 3, d: 14, a: 5 }, Skici: { k: 6, d: 13, a: 4 }, LnTm39: { k: 11, d: 15, a: 1 }, Twisdoo: { k: 14, d: 14, a: 4 } } },
    { date: "2026-11-19", tournoi: "Premier", adversaire: "SHINRAI RONIN", carte: "Summit", score: "13-6", resultat: "V",
      stats: { Oli: { k: 13, d: 12, a: 8 }, Dadoule: { k: 11, d: 15, a: 9 }, Skici: { k: 14, d: 14, a: 6 }, LnTm39: { k: 22, d: 11, a: 4 }, Twisdoo: { k: 15, d: 13, a: 6 } } },
    { date: "2026-11-12", tournoi: "Premier", adversaire: "BastardKombucha", carte: "Haven", score: "13-11", resultat: "V",
      stats: { Atlaas06: { k: 12, d: 20, a: 8 }, Skici: { k: 14, d: 15, a: 4 }, LnTm39: { k: 15, d: 18, a: 10 }, Twisdoo: { k: 33, d: 13, a: 5 } } },
    { date: "2026-11-12", tournoi: "Premier", adversaire: "LesGgBg", carte: "Haven", score: "10-13", resultat: "D",
      stats: { Atlaas06: { k: 14, d: 17, a: 4 }, Skici: { k: 7, d: 16, a: 6 }, LnTm39: { k: 20, d: 19, a: 11 }, Twisdoo: { k: 25, d: 17, a: 5 } } }
  ]
};
