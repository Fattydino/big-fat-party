# Big Fat Party

A party board game for hungry people. Roll the dice, waddle round the island, answer the questions, win the sumo, and get to the Mega Feast before your cousins do.

**[Play it here](https://fattydino.github.io/big-fat-party/)**

It runs in any web browser from the last six years or so: iPhone, iPad, Mac, Windows, Android. Nothing to install.

**Seeing "There isn't a GitHub Pages site here"?** That is GitHub saying the address was typed wrong. It is all small letters, with two dashes: `fattydino.github.io/big-fat-party`. Tapping the link above is easier, and the **Share** button on the front page sends it to somebody else.

## How to play together

1. Everybody opens the same web address. The **Share** button sends it to them.
2. One person taps **Host a party** and reads out the four-letter code.
3. Everybody else types their name and the code. That's it.

You can also play on your own against the computer, with a difficulty slider from 1% to 100%.

## What's in it

- 1 v 1, 1 v 1 v 1, everybody for themselves, teams, and 1 v 2. Up to 8 players.
- Three lengths: a Snack (about 20 minutes), a Meal (about 30) or a Feast (about 45).
- Nobody gets rushed: every screen stays up until everybody has tapped **Next**. The host can change that, and the time to answer, in Settings or in the Menu during a game.
- 34 quiz topics and more than 18,000 questions. Each device remembers what it has been asked, so questions don't come round again for a very long time.
- 26 mini-games: 18 silly ones, with sumo, frantic tapping, perfect timing and plenty of eating, and 8 brainy ones, from Quiz Derby on space hoppers to splatting countries on a map. They get harder as they go. You can have only the silly ones, only the brainy ones, or both.
- 16 powers, a wheel of fortune and a rude toilet space.
- A final boss: 2018 Anna, who is gigantic, furious, eats planets with mustard on, and drags whoever gets to the end off to her evil lair. Five questions, all five right, or back you go.

## Putting it online

It is a plain website: no build step and no server to look after. On GitHub, go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and press **Save**.

After changing anything, run `node tools/stamp.js` before you upload. It puts a new version number on the files, so nobody is left playing an old copy.

Players' devices talk to each other directly. The host's device runs the game, so the host should keep the page open. If a device can't connect directly, the game passes encrypted messages through a public relay instead.

## Where things are

| Folder | What it holds |
| --- | --- |
| `js/engine.js`, `js/rules.js` | The rules, turns, powers and spaces |
| `js/bank.js`, `js/content/` | The questions. To add one, copy a line in `js/content/more.js` |
| `js/games/`, `js/brain.js` | The mini-games, and what the brainy ones ask |
| `js/gfx/` | The 3D characters, islands and food |
| `js/audio.js`, `js/tunes.js` | Every sound and tune, made by the game itself. The few recorded words are in `js/clips.js`, and everything 2018 Anna screams is in `js/anna-voice.js` |
| `js/net.js`, `js/room.js` | Joining by code |
| `js/start.js`, `js/old.js`, `404.html` | Getting going: old Macs, lost files and addresses typed nearly right |
| `tools/` | Robots that play the game to test it. The website doesn't need them |

Thanks and licences are in [CREDITS.txt](CREDITS.txt). The questions from Open Trivia DB are CC BY-SA 4.0 and the live ones from The Trivia API are CC BY-NC 4.0, so please don't sell the game.
