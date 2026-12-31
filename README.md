# Climb the Cinacina

![Climb the Cinacina title screen](docs/cover.png)

**Climb the Cinacina** is a 2D web game for practicing English. It was developed as the undergraduate thesis project (*proyecto de grado*) at the [School of Engineering](https://www.fing.edu.uy/) (Facultad de Ingeniería) of the [Universidad de la República](https://udelar.edu.uy/) (Udelar), Uruguay.

**[Play online](https://aperezcastagnino.github.io/climb-the-cinacina/)**

## The game

Players explore a map and talk to characters who ask for things in English: "I need one cherry", "Can you help me find three tiny frogs?". To move forward, they have to understand the request, find the right items and deliver the requested quantity.

There are 9 levels covering vocabulary for fruit, animals and everyday objects. Use the arrow keys to move and the space bar to talk and drop items.

## Architecture

The repository has two independent parts:

| Folder | What it does | Technologies |
| --- | --- | --- |
| [`frontend/`](frontend) | The game, which runs entirely in the browser | Phaser 3, TypeScript, Vite |
| [`backend/`](backend) | API that generates AI paraphrases of the dialogs | Python, FastAPI, Gemini |

```mermaid
flowchart LR
    subgraph Browser
        JSON["Dialogs (JSON)"] --> Game["Game (Phaser)"]
        Maps["Map generator"] --> Game
        Game <--> LS[("localStorage")]
    end
    Author["Content author"] -->|original dialogs| API["API (FastAPI)"]
    API <--> Gemini
    API -->|paraphrases| Author
    Author -->|edits| JSON
```

- **Maps:** generated procedurally. The space is recursively split into partitions, a room is placed in each one, and the rooms are then connected.
- **Levels:** each one is defined by a configuration (`frontend/src/scenes/levels/`) and a dialog file (`frontend/public/assets/data/`).
- **Progress:** stored in the browser's `localStorage`.
- **Paraphrases:** `POST /api/v1/gemini` takes the dialogs of a quest and returns variations of each sentence. The game does not call the API during play: it is a tool for preparing content.

## Running it

### Game

Requires Node.js 20.

```bash
cd frontend
npm install
npm start
```

The game will be available at <http://localhost:5173/>.

### API (optional)

Requires Docker and a Gemini API key.

```bash
cp backend/.env.example backend/.env   # fill in GEMINI_API_KEY
docker compose up backend
```

Interactive documentation will be available at <http://localhost:8050/docs>.

## Authors

[@aperezcastagnino](https://github.com/aperezcastagnino), [@nicolas968](https://github.com/nicolas968) and [@paulacianelli](https://github.com/paulacianelli)
