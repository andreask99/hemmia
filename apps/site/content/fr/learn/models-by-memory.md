---
title: Quels modèles d’IA tournent avec 8, 16, 24 ou 32 Go ?
metaTitle: Modèles d’IA locaux pour 8, 16, 24 et 32 Go de mémoire
description: Quels modèles d’IA locaux tournent avec 8, 16, 24 ou 32 Go de mémoire : taille et mémoire nécessaire des modèles Ollama populaires, liste tenue à jour.
nav: learn
order: 210
---

# Quels modèles d’IA tournent avec 8, 16, 24 ou 32 Go ?

Avec 8 Go de mémoire, tu peux utiliser de petits modèles jusqu’à environ 4 milliards de paramètres (4B), avec 16 Go des modèles d’environ 12B, et avec 32 Go des modèles de 26B à 35B. En règle générale, un modèle a besoin de sa taille de téléchargement plus 15 % plus 2 Go, et cela ne devrait pas dépasser environ 70 % de la mémoire de ton ordinateur.

| Ton ordinateur | Un bon premier choix | Téléchargement |
| --- | --- | --- |
| 8 Go | Qwen 3 4B (`qwen3:4b-instruct`) : réponses courtes et simples, pas de photos | 2,5 Go |
| 12 Go | Gemma 4 E2B (`gemma4:e2b`) : petit, comprend les photos | 4,6 Go |
| 16 ou 24 Go | Gemma 4 12B (`gemma4:12b`) : bonnes réponses, comprend les photos | 8 Go |
| 32 Go et plus | Gemma 4 26B (`gemma4:26b`) : le meilleur polyvalent à l’usage chez nous | 19 Go |

Ce sont les quatre modèles que Hemmia recommande par défaut. C’est notre choix après un usage quotidien, pas le résultat d’un test scientifique.

## Modèles populaires par taille d’ordinateur

Les listes montrent des modèles des familles les plus téléchargées chez Ollama dont le besoin estimé convient à cet ordinateur. Un ordinateur plus grand fait aussi tourner tout ce qui est listé pour les plus petits.

<!-- models table="memory" -->

## Quelle est leur vitesse ?

Nous avons mesuré ces modèles sur un seul ordinateur, un Mac mini avec 32 Go. Dix tokens font à peu près sept mots anglais, en français souvent un peu moins. Un modèle plus grand n’est pas toujours plus lent : Gemma 4 26B et Qwen 4 35B n’utilisent qu’une partie de leurs paramètres pour chaque mot et écrivent donc plus vite que Gemma 4 12B.

<!-- models table="speed" -->

## D’où viennent les chiffres

- **Téléchargement** : la taille exacte dans la bibliothèque d’Ollama.
- **Mémoire nécessaire** : une estimation, taille de téléchargement × 1,15 + 2 Gio. Cela laisse de la place pour une discussion d’environ 32 000 tokens, soit à peu près 20 000 mots. Pour Qwen 4 35B, qui ne charge qu’une partie de ses données, l’estimation part d’une mesure.
- **Taille de l’ordinateur** : la plus petite où le modèle ne prend pas plus d’environ 70 % de la mémoire, pour laisser de la place au système et aux autres programmes. Seule exception, Qwen 4 35B : il en prend plus, et avec 32 Go il fonctionne si peu d’autres choses sont ouvertes.
- La liste vient du catalogue que Hemmia met à jour chaque nuit.
- **Vitesse** : mesurée, pas estimée. Chaque modèle seul, chargé à neuf, trois passages, et c’est la valeur du milieu qui compte. **Lit** correspond à un texte d’environ 4 000 tokens, **écrit** à une réponse de 400 tokens au plus.
- **Mémoire (mesurée)** : la valeur qu’Ollama indique avec de la place pour une discussion de 8 192 tokens. L’estimation ci-dessus prévoit une discussion plus longue, elle est donc en général plus élevée. Quand Ollama n’a pas donné de valeur plausible, le tableau le dit.

Sur un Mac avec puce Apple, toute la mémoire compte, car le processeur et la partie graphique la partagent. Sur un PC avec carte graphique, un modèle n’est rapide que s’il tient dans la mémoire **de la carte** ; sinon il tourne aussi, mais nettement plus lentement.

## Ce que le tableau ne montre pas

- **La qualité.** Un modèle plus grand répond en général mieux, mais pas toujours. Essaies-en deux avec tes propres questions.
- **Plusieurs personnes à la fois.** Un modèle répond à une question après l’autre, sauf si tu lui donnes plus de mémoire.
- **Les longs documents.** Les longues discussions et les gros PDF demandent plus de mémoire que l’estimation.
- **Les autres ordinateurs.** Les vitesses viennent d’un seul Mac mini. Le tien peut être plus rapide ou plus lent, et les longues discussions ralentissent tous les modèles.
- **Les versions plus récentes.** Nous avons mesuré les versions installées ce jour-là. Depuis, Ollama a ajouté une partie à Qwen 3.8 27B (MLX) ; une version fraîchement téléchargée peut donc se comporter autrement.

## Télécharger les données

Tous les modèles sont dans un [fichier CSV](/data/local-ai-models.csv). Tu peux l’utiliser librement, même à des fins commerciales, en citant la source : « Hemmia, hemmia.app » ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

## En essayer un

Dans Hemmia, **Réglages → Modèles** montre ce qui convient à ton ordinateur et marque le modèle le plus adapté comme recommandé. Voir [Choisir des modèles d’IA](/fr/guides/models/) et [Installer Hemmia sur un Mac](/fr/guides/mac/).
