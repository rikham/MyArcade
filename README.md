# My arcade

A small GitHub Pages site for hosting HTML games, with an admin page for adding more.

## Files

- `index.html` – the arcade (reads `games.json`, each card links to its game file)
- `admin.html` – add, edit and delete games (commits to this repo via the GitHub API)
- `games.json` – the list of games
- `games/` – one `.html` file per game
- `covers/` – optional cover images
- `style.css` – shared styles

## Setup (once)

1. Create a new GitHub repository (for example `my-arcade`) and upload all these files to it, keeping the folders.
2. In the repo, go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, and save.
3. After a minute your site is live at `https://YOUR-USERNAME.github.io/my-arcade/`.

## Make an admin token (once)

1. Go to GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Under **Repository access**, pick **Only select repositories** and choose your arcade repo.
3. Under **Permissions → Repository permissions**, set **Contents** to **Read and write**.
4. Generate and copy the token.

## Adding games

1. Open `https://YOUR-USERNAME.github.io/my-arcade/admin.html` (there's also an "Admin" link in the footer).
2. Owner and repo fill in automatically on github.io. Paste your token and click **Connect**. Tick "Remember on this device" if it's your own computer.
3. Fill in a title, description and category, upload your `.html` game (or paste its code), optionally add a cover image, and click **Add game**.
4. The game appears on the site after GitHub Pages rebuilds, usually within a minute.

Each game gets its own link, e.g. `https://YOUR-USERNAME.github.io/my-arcade/games/snake.html`, which you can share directly.

## Notes

- The admin page is public, but it can't change anything without your token. The token is only sent to `api.github.com` and, if you choose "Remember", stored in that browser only.
- Games work best as a single self-contained `.html` file. If a game needs extra files (images, sounds, scripts), upload those into the `games/` folder on GitHub yourself and use relative paths.
- You can also edit `games.json` by hand on GitHub if you prefer.
