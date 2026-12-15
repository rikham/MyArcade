# My arcade

A GitHub Pages website for your HTML games. Every game has a short gameplay clip as its thumbnail, and there's an admin page for adding more games.

## What's in here

| File / folder | What it is |
|---|---|
| `index.html` | The front page: newest game up top, all games below |
| `play.html` | The page where a game is played (`play.html?g=snake`) |
| `admin.html` | Add, edit and delete games |
| `games.json` | The list of games (the admin page updates it for you) |
| `games/` | One `.html` file per game |
| `clips/` | Gameplay clips used as thumbnails |
| `covers/` | Optional pictures used as thumbnails |
| `style.css`, `common.js` | Shared look and code |

## 1. Put it on GitHub (once)

1. Create a new repository on GitHub, for example `my-arcade`.
2. Click **Add file → Upload files**, drag in everything from this folder (keep the folders), and click **Commit changes**.
3. Go to **Settings → Pages**. Under **Source** choose **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
4. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/my-arcade/`.

## 2. Make an admin token (once)

1. Open https://github.com/settings/personal-access-tokens/new
2. Name it "Arcade admin" and choose how long it should last.
3. **Repository access** → **Only select repositories** → pick your arcade repo.
4. **Permissions → Repository permissions → Contents** → **Read and write**.
5. Click **Generate token** and copy it.

## 3. Add a game

Open `https://YOUR-USERNAME.github.io/my-arcade/admin.html` (there's also an "Admin" link at the bottom of the front page) and follow the four steps:

1. **Connect**: your username and repo are filled in for you. Paste the token and click Connect.
2. **Pick the game file**: drag in your `.html` file, or paste the code.
3. **Describe it**: a name, a short description, the controls and a category.
4. **Make a clip**: click **Record 6 seconds**, then click into the game and play. That recording becomes the thumbnail. You can also upload your own video or GIF, use a picture, or skip it.

Press **Publish game**. It shows up on the site about a minute later.

## Good to know

- **Recording clips** works for games that draw on a `<canvas>` (most HTML games do), in Chrome or Edge. For other games, upload a short video or GIF instead.
- **Games with no clip** show a coloured tile. On a computer, a live mini-version of the game plays when you hover over it.
- **Each game has its own link** you can share: `…/play.html?g=GAME-ID`, or the raw file at `…/games/GAME-ID.html`.
- **The admin page is safe to leave public.** Nobody can change anything without your token. The token is only sent to GitHub, and it's stored only in your own browser if you tick "Remember me".
- **Games with extra files** (images, sounds): upload those into the `games/` folder on GitHub yourself, and use relative paths in the game.
