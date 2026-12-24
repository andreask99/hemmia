---
title: Utiliser Ollama sur ton iPhone, pour toute la famille
metaTitle: Ollama sur iPhone, avec un compte pour chacun
description: Comment utiliser tes modèles Ollama sur un iPhone, à plusieurs : installe Hemmia à côté d’Ollama, connecte les téléphones avec un code QR, même hors de chez toi.
nav: learn
order: 230
---

# Utiliser Ollama sur ton iPhone, pour toute la famille

Ollama tourne sur ton ordinateur, pas sur le téléphone. Pour utiliser ses modèles sur un iPhone, il faut une app et un serveur qui relie les deux. Hemmia est les deux à la fois : un hub gratuit que tu installes à côté d’Ollama, et une app iPhone qui s’y connecte avec un code QR.

## Ce qu’il te faut

- Un Mac avec puce Apple, ou un ordinateur avec Docker, qui reste allumé.
- Ollama avec au moins un modèle. S’il manque sur un Mac, l’installation de Hemmia l’ajoute pour toi.
- Un iPhone avec iOS 15 ou plus récent. Sur Android, Hemmia fonctionne [dans le navigateur](/fr/guides/browser/).

<!-- steps -->
## Installe le hub
[Télécharge Hemmia](/fr/download/) pour le Mac, ou lance-le [avec Docker](/fr/guides/docker/). Sur un Mac, il utilise l’Ollama déjà présent, avec les modèles que tu as téléchargés.

## Choisis l’accès pour les téléphones
Active **Hemmia Connect** (un seul bouton) ou utilise **Tailscale** (ton propre réseau). Les deux marchent à la maison et ailleurs, sans ouvrir de port sur ta box. [Les différences](/fr/guides/remote/).

## Connecte ton iPhone
Installe l’app, touche **Scanner le code** et scanne le code sur l’écran de l’ordinateur. Tu es connecté, et tes modèles sont dans la liste.

## Invite les autres
**Réglages → Famille → Créer un lien d’invitation** crée un code QR pour chaque personne. Chacun a son propre compte et ses discussions privées.
<!-- /steps -->

## Pourquoi ne pas ouvrir Ollama au réseau ?

Tu peux rendre Ollama lui-même accessible dans ton réseau et utiliser une app qui lui parle directement. Pour une seule personne à la maison, ça va. Mais Ollama sur ton ordinateur n’a pas de comptes et ne demande pas de mot de passe : toute personne qui l’atteint peut l’utiliser, charger des modèles et les supprimer. N’ouvre donc jamais son port sur Internet.

Avec Hemmia entre les deux, Ollama reste accessible seulement sur l’ordinateur lui-même. La famille se connecte à Hemmia, chacun avec sa propre phrase de passe.

## Plusieurs personnes, un seul Ollama

Tout le monde utilise les mêmes modèles, chargés une seule fois. Si deux personnes posent une question au même moment, les réponses arrivent l’une après l’autre. Dans un foyer, c’est rarement gênant ; un modèle plus petit raccourcit l’attente.

## Ce qui ne marche pas

- L’app ne fait pas tourner les modèles sur l’iPhone lui-même. Sans hub, elle fonctionne avec ta propre clé Anthropic ou OpenAI : voir [Hemmia sur ton téléphone](/fr/guides/phone/).
- Si l’ordinateur est en veille ou éteint, le téléphone ne peut pas atteindre tes modèles.

Ensuite : [quels modèles tournent sur ton ordinateur](/fr/learn/models-by-memory/), ou [connecter ton téléphone](/fr/guides/phone-to-hub/).
