---
title: Hemmia 0.5.6 : premières réponses plus rapides et sécurité
metaTitle: Hemmia 0.5.6 : réponses plus rapides et sécurité
description: Hemmia 0.5.6 charge ton modèle à l’ouverture de l’app, le garde prêt plus longtemps et corrige des failles de sécurité. Nous conseillons la mise à jour.
nav: news
order: 313
date: 2026-12-28
---

# Hemmia 0.5.6 : premières réponses plus rapides et sécurité

*28 décembre 2026*

La version 0.5.6 du hub répond plus tôt et corrige des failles de sécurité. Nous conseillons cette mise à jour à toutes les familles. Les changements les plus importants :

- **Première réponse plus rapide :** Hemmia charge ton modèle par défaut dès que tu ouvres l’app. Si tu écris avant qu’il soit prêt, une barre montre la progression. Un admin peut désactiver cela dans **Réglages → Modèles**.
- **Prêt plus longtemps :** un modèle reste en mémoire 15 minutes après sa dernière utilisation, au lieu de 5.
- **Sécurité :** nous avons fait examiner tout le code et l’avons fait attaquer lors de tests. L’examen a été fait par des agents IA, pas par une entreprise externe. Ils n’ont trouvé aucun moyen de lire les discussions d’une autre personne. Ce qu’ils ont trouvé est corrigé : un fichier Office piégé pouvait remplir la mémoire de l’ordinateur, et une page web piégée pouvait bloquer le hub un moment.

## Mettre à jour

Sur un Mac, télécharge le nouveau paquet depuis la [page de téléchargement](/fr/download/) et ouvre-le. Avec Docker, lance `git pull` et `./start.sh` dans `packaging/docker`. Tes données restent. Plus d’infos : [Mettre à jour et désinstaller](/fr/guides/updates/).

Tous les changements sont dans les [notes de version sur GitHub](https://github.com/andreask99/hemmia/releases/tag/v0.5.6) (en anglais).
