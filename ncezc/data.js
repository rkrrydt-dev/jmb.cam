/* =====================================================================
   NCEZC — données de la team (à modifier ici, la page se met à jour seule)
   ---------------------------------------------------------------------
   • Joueurs   : remplis role, agent, rang et infos pour chaque membre.
                 image : son portrait (dans le dossier joueurs/).
   • Tournois  : ajoute un bloc { ... } par tournoi.
   • Matchs    : ajoute un bloc { ... } par match joué.
                 resultat : "V" (victoire) ou "D" (défaite)
                 stats    : optionnel, les chiffres de chaque joueur
                            (k = kills, d = morts, a = assists, acs = score de combat moyen)
   Les victoires, le pourcentage et le classement des membres sont
   calculés automatiquement à partir des matchs.
   Dates au format "AAAA-MM-JJ".
   ===================================================================== */
window.NCEZC = {
  jeu: "Valorant",

  joueurs: [
    { pseudo: "JMB",     image: "joueurs/JMB.webp", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Twisdoo", image: "joueurs/Twisdoo.webp", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Skici",   image: "joueurs/Skici.webp", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "LnTm39",  image: "joueurs/LnTm39.webp", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Dadoule", image: "joueurs/Dadoule.webp", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Kiinza",  image: "joueurs/Kiinza.webp", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Maeriie", image: "joueurs/Maeriie.webp", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Oli",     image: "joueurs/Oli.webp", role: "", agent: "", rang: "", infos: "" }
  ],

  tournois: [
    /* Exemple (enlève les /* et * / pour l'activer) :
    { nom: "Coupe d'hiver", debut: "2026-12-14", fin: "2026-12-21",
      statut: "en cours",            // "en cours", "à venir" ou "terminé"
      format: "5v5, élimination directe",
      prochainMatch: "Quart de finale le 15/12 à 20 h",
      classement: "",                // ex. "Demi-finaliste" une fois terminé
      lien: "" },
    */
  ],

  matchs: [
    /* Exemple :
    { date: "2026-12-10", tournoi: "Coupe d'hiver", adversaire: "Team Alpha",
      carte: "Ascent", score: "13-9", resultat: "V",
      stats: {
        "JMB":     { k: 21, d: 12, a: 6, acs: 265 },
        "Twisdoo": { k: 17, d: 14, a: 9, acs: 221 }
      } },
    */
  ]
};
