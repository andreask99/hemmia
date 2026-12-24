---
title: Combien coûte l’IA pour une famille ?
metaTitle: Combien coûte l’IA pour une famille de quatre ?
description: Le coût mensuel de l’IA pour une famille de quatre : abonnements, modèles cloud avec ta clé ou modèles locaux à la maison, avec calcul, sources et électricité.
nav: learn
order: 260
---

# Combien coûte l’IA pour une famille ?

Pour une famille de quatre, des abonnements payants coûtent environ 80 $ par mois. La même famille paie environ 0,50 à 10 $ par mois avec sa propre clé pour des modèles cloud, ou environ 1 € d’électricité avec des modèles locaux sur un ordinateur qui reste allumé. Le plus gros coût est l’ordinateur lui-même, si tu n’en as pas encore.

## L’exemple

Quatre personnes posent chacune 10 questions par jour. Cela fait 1 200 questions en 30 jours. En moyenne, chaque question envoie 1 500 tokens (la question et la discussion jusque-là) et reçoit une réponse de 500 tokens, soit un peu plus de 300 mots.

| Solution | Calcul | Par mois |
| --- | --- | --- |
| Quatre abonnements | 4 × 20 $ (abonnement standard d’Anthropic pour une personne, payé au mois) | **80 $** |
| Ta clé, petit modèle cloud | 1,8 million de tokens envoyés × 0,10 $ + 0,6 million reçus × 0,50 $ (Claude Haiku 5.5) | **0,48 $** |
| Ta clé, grand modèle cloud | 1,8 million de tokens envoyés × 2 $ + 0,6 million reçus × 10 $ (Claude Sonnet 5.6) | **9,60 $** |
| Modèles locaux sur un Mac mini | 3,5 kWh × 0,28 € | **1,00 €** |

Prix au 24 décembre 2026, hors taxes pour les abonnements et les modèles. Les fournisseurs ont aussi des offres gratuites avec des limites, et les abonnements payés à l’année sont moins chers.

## D’où vient le chiffre de l’électricité

Apple indique pour le Mac mini avec M6 4 watts au repos et 70 watts au maximum. Nous supposons qu’il tourne tout le mois et travaille à pleine puissance pendant 30 secondes par question :

- Au repos : 4 W × 720 heures = 2,9 kWh
- Pour répondre : 66 W de plus × 10 heures = 0,7 kWh

À la moyenne européenne de 0,283 € par kWh, cela fait environ 1 € par mois ; en France (0,249 €), environ 0,90 €. D’autres ordinateurs diffèrent : un PC avec une carte graphique consomme en général plus.

## Ce que l’exemple ne compte pas

- **L’ordinateur.** Les modèles locaux demandent 16 Go de mémoire ou plus. Si tu as un tel ordinateur, il ne coûte rien de plus. Si tu en achètes un pour cela, compare son prix aux abonnements économisés.
- **Ce que tu obtiens.** Les modèles cloud les plus puissants répondent mieux aux questions difficiles qu’un modèle à la maison. Les abonnements comprennent aussi des extras qu’une clé seule ne donne pas.
- **Ton usage.** Les longs documents, les photos et les longues discussions utilisent bien plus de tokens. Fixe une limite mensuelle chez le fournisseur ; Hemmia peut aussi s’arrêter à une [limite par personne](/fr/guides/models/).

## Ce que coûte Hemmia

Hemmia est gratuit, avec des modèles locaux comme avec ta clé ; tu paies directement le fournisseur, et nous n’ajoutons rien. Le seul extra en option est Hemmia Connect, pour joindre le hub depuis ton téléphone : gratuit pendant la bêta, puis 29 € par an et par hub. Tailscale fait la même chose si tu le configures toi-même.

## Calcule pour ta famille

Multiplie : personnes × questions par jour × 30. Pour 1 000 questions de cette taille, compte environ 0,40 $ avec le petit modèle et 8 $ avec le grand.

## Sources

- [Anthropic : abonnements](https://claude.com/pricing) et [prix des modèles](https://platform.claude.com/docs/en/about-claude/pricing), consultés le 24 décembre 2026
- [Apple : consommation du Mac mini](https://support.apple.com/en-us/103253), 21 septembre 2026
- [Euronews, chiffres d’Eurostat](https://www.euronews.com/2026/11/12/eu-household-electricity-and-gas-prices-fell-in-the-first-half-of-2026-who-pays-the-most) : prix de l’électricité pour les ménages, taxes comprises, premier semestre 2026

Ensuite : [utiliser l’IA en famille, en privé](/fr/learn/private-ai-for-families/), [obtenir une clé API avec une limite](/fr/guides/api-keys/), ou [voir quels modèles tournent sur ton ordinateur](/fr/learn/models-by-memory/).
