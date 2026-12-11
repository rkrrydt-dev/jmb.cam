/* =====================================================================
   NCEZC — données de la team (à modifier ici, la page se met à jour seule)
   ---------------------------------------------------------------------
   • Joueurs   : remplis role, agent, rang et infos pour chaque membre.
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
    { pseudo: "JMB",     role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Twisdoo", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Skici",   role: "", agent: "", rang: "", infos: "" },
    { pseudo: "LnTm39",  role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Dadoule", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Kiinza",  role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Maeriie", role: "", agent: "", rang: "", infos: "" },
    { pseudo: "Oli",     role: "", agent: "", rang: "", infos: "" }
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
