# La chambre des idées — Nuit de l’Info

Exploration en pixel art pensée pour **ordinateur** : la chambre occupe toute la fenêtre et ses objets ouvrent des histoires sur le logiciel libre. Les images et les routes du projet d’origine sont conservées.

## Démarrer

Utiliser Node.js 24.15 ou supérieur dans la branche 24, comme le Dockerfile existant. Réalisation vérifiée avec Node.js 24.23.0.

```bash
cd front
npm ci
npm start
```

Application locale : `http://localhost:4200`.

```bash
npm test -- --watch=false
npm run build
```

Le résultat de production est dans `dist/front/browser`. Le Dockerfile existant le sert avec Nginx et conserve le repli vers `index.html` pour les routes Angular.

## Explorer

- **La chambre** (`/`) : Go, Rust, le cœur du libre, Java, l’ordinateur, le téléphone vidéo, le train et la lune.
- **L’observatoire** (`/space`) et **le bureau** (`/computer`) prolongent l’exploration avec les deux autres décors existants.
- Un clic sur un objet ouvre une fiche : histoire, idée à retenir et sources officielles.
- **Indices** révèle les zones interactives. Le **Carnet** donne accès aux huit histoires, même si un bord du décor est recadré sur un écran très large.
- Les fiches se ferment par la croix, le bouton de retour, Échap ou le fond extérieur. Tab reste dans la fiche et le focus revient à l’objet après fermeture.
- La progression est sauvegardée uniquement dans le `localStorage` de ce navigateur. **Recommencer les découvertes** l’efface. Si le stockage est indisponible, l’exploration continue en mémoire.

## Organisation

- `src/data/scene-data.ts` : décors, dimensions natives et positions des objets/sprites.
- `src/data/room-content.ts` : huit histoires françaises et leurs sources.
- `src/components/scene` : canevas plein écran, carnet, indices et navigation.
- `src/components/item` : objet cliquable accessible et sprites en pixel art.
- `src/components/popup` : dialogue natif, navigation clavier et contenu narratif.
- `src/state/exploration-state.ts` : progression locale, validation et réinitialisation.

Le fond et les zones cliquables partagent le même canevas, dimensionné comme un `cover`. Ils restent alignés quand la fenêtre change de taille ; l’image n’est pas étirée. Les trois pages réutilisent les mêmes composants.

Les liens de sources s’ouvrent uniquement à la demande : aucune vidéo, police distante, mesure d’audience ou API externe n’est chargée pour afficher les histoires. Les visuels du dépôt ont été conservés. Le cœur à circuits n’est pas présenté comme le logo d’une organisation précise ; le bureau illustré n’est pas présenté comme une capture de Linux.

## Périmètre et publication

Le rendu **PC** est le périmètre demandé : aucune adaptation mobile n’est annoncée. L’application est statique ; le dossier `back` n’est pas utilisé et aucun backend n’est simulé.

La chaîne GitHub Actions existante construit l’image frontend, la publie dans GHCR et actualise la référence d’image utilisée par Argo CD. Les manifestes Kubernetes et le tunnel ne sont pas modifiés par cette réalisation.
