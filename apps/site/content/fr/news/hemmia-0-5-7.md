---
title: Hemmia 0.5.7 : de nouvelles idées sur l’écran d’accueil
metaTitle: Hemmia 0.5.7 : de nouvelles idées à l’accueil
description: Hemmia 0.5.7 ajoute un bouton « Nouvelles idées », laisse ton IA locale écrire des idées quand elle est libre et charge ton modèle plus sûrement.
nav: news
order: 314
date: 2026-12-31
---

# Hemmia 0.5.7 : de nouvelles idées sur l’écran d’accueil

*31 décembre 2026*

La version 0.5.7 du hub aide quand tu ne sais pas quoi demander. Les changements les plus importants :

- **Nouvelles idées :** l’écran d’accueil montre trois idées de question. Touche **Nouvelles idées** en dessous pour en voir trois autres. Il y a maintenant 60 idées intégrées par langue, au lieu de 24.
- **Des idées de ta propre IA :** quand un modèle local est chargé et que personne ne l’utilise, il écrit d’autres idées. Pour cela, il ne reçoit rien de vos discussions ni de vos profils, et un message de la famille passe toujours en premier.
- **Ton modèle est prêt plus souvent :** si quelqu’un de la famille utilise un autre modèle, celui-ci pouvait empêcher le tien de se charger à l’ouverture de l’app. Maintenant, un modèle laisse la place quand personne ne l’a utilisé ni chargé depuis 5 minutes.
- **Un écran d’accueil plus calme :** moins d’espace vide et des idées sans flèches.

Les idées de l’IA et le chargement à l’avance ont un seul réglage : un admin peut désactiver les deux dans **Réglages → Modèles**. Les idées intégrées restent.

## Mettre à jour

Sur un Mac, télécharge le nouveau paquet depuis la [page de téléchargement](/fr/download/) et ouvre-le. Avec Docker, lance `git pull` et `./start.sh` dans `packaging/docker`. Tes données restent. Plus d’infos : [Mettre à jour et désinstaller](/fr/guides/updates/).

Tous les changements sont dans les [notes de version sur GitHub](https://github.com/andreask99/hemmia/releases/tag/v0.5.7) (en anglais).
