---
title: Un chat IA auto-hébergé pour plusieurs personnes
metaTitle: Chat IA auto-hébergé avec un compte chiffré par personne
description: Ce qu’il faut à un chat IA auto-hébergé pour plusieurs personnes, et ce que le chiffrement par personne protège ou non : admin, sauvegardes, vol de l’ordinateur.
nav: learn
order: 240
---

# Un chat IA auto-hébergé pour plusieurs personnes

Un chat IA auto-hébergé tourne sur ton propre ordinateur, et chacun s’y connecte avec son compte. Le premier point à vérifier est de savoir qui peut lire les discussions : dans beaucoup de programmes auto-hébergés, la personne qui gère le serveur peut ouvrir la base de données. Hemmia chiffre les discussions de chacun avec une clé issue de sa propre phrase de passe, donc l’admin ne peut pas les y lire.

## Ce que protège le chiffrement par personne

| Situation | Les discussions enregistrées sont-elles protégées ? |
| --- | --- |
| Un autre membre de la famille se connecte avec son compte | Oui |
| L’admin regarde les réglages ou la base de données | Oui, le contenu est chiffré |
| L’ordinateur ou son disque est volé | Oui, sans la phrase de passe le contenu est illisible |
| Quelqu’un obtient une copie de la sauvegarde | Oui, comme pour le disque |
| Quelqu’un contrôle entièrement l’ordinateur **pendant** que tu écris | Non. Le hub doit déchiffrer un message pour y répondre |
| Tu choisis un modèle cloud | Le fournisseur reçoit cette discussion, car c’est lui qui écrit la réponse |
| Ta phrase de passe est faible ou connue d’autres personnes | Non |

Certaines choses ne sont pas secrètes pour l’admin : quels comptes et appareils existent, et quand ils ont servi pour la dernière fois. La liste de courses de la famille est commune, elle est donc chiffrée avec une clé de famille gardée sur le hub et non avec une phrase de passe personnelle. [Tous les détails](/fr/privacy/).

**Le prix à payer :** si quelqu’un oublie sa phrase de passe et perd son code de récupération, personne ne peut récupérer ses discussions.

## Ce qu’il faut vérifier dans tout chat IA auto-hébergé

- **Comptes :** chacun a-t-il le sien, ou en partagez-vous un seul ?
- **Lecture par d’autres :** l’admin peut-il ouvrir les discussions des autres ?
- **Accès de l’extérieur :** faut-il ouvrir un port sur ta box ? Mieux vaut l’éviter.
- **Téléphones :** y a-t-il une app, ou une page web qui marche bien sur un téléphone ?
- **Sauvegardes :** existe-t-il une façon éprouvée de les restaurer ?
- **Mises à jour :** qui les installe, et comment en es-tu averti ?
- **Code source :** d’autres peuvent-ils vérifier comment ça marche ?

## Comment fait Hemmia

- Un compte par personne, sur invitation par code QR ; des comptes ado avec des limites.
- Des modèles locaux via Ollama ou LM Studio, des modèles cloud avec ta propre clé.
- Les téléphones se connectent par [Hemmia Connect ou Tailscale](/fr/guides/remote/), sans port ouvert.
- Une app iPhone, et [n’importe quel navigateur](/fr/guides/browser/) pour le reste.
- [Des sauvegardes avec un guide de restauration](/fr/guides/backup/), et un message quand une nouvelle version existe.
- [Le code source](https://github.com/andreask99/hemmia) sous licence AGPL.

## Ses limites

Hemmia est fait pour un foyer. Il n’a pas de connexion d’entreprise, pas de groupes ni de rôles en dehors d’admin, membre et compte ado, et pas de catalogue d’extensions. Si tu en as besoin, d’autres projets auto-hébergés te conviendront mieux : voir [Hemmia est-il fait pour toi ?](/fr/learn/is-hemmia-for-you/)

Ensuite : installe-le [avec Docker](/fr/guides/docker/) ou [sur un Mac](/fr/guides/mac/).
