# Fittest demo site

The test site for **evolve-page**, a Claude Code skill that improves a web page through evolutionary A/B testing (CPSC 298 final project). Each run of the skill is one round: it keeps the best version of the page, rewrites the other two as modified copies of it, logs the round, and opens a pull request. Fittest is a made-up product.

## What's here

| File | What it is |
|---|---|
| `index.html` | The home page, the page under test (version A) |
| `home-b.html`, `home-c.html` | Versions B and C, written by the skill |
| `home.evolve-log.md` | The skill's log: the goal, what each version changed, and each round's winner |
| `how-it-works.html`, `pricing.html`, `signup.html` | The rest of the site |
| `styles.css`, `site.js` | Shared styles and the signup form script |

The skill itself isn't in this repo. It's a set of instructions in `~/.claude/skills/evolve-page/SKILL.md`, included in the project's build packet.

## How it was tested

Three rounds in **test mode**, each opened as a pull request by the skill and merged by hand after review:

- [#4](https://github.com/kallenlonbom/cpsc298-demo/pull/4) Round 1: two new versions of the hero section
- [#5](https://github.com/kallenlonbom/cpsc298-demo/pull/5) Round 2: C won; new final "Try for free" sections
- [#6](https://github.com/kallenlonbom/cpsc298-demo/pull/6) Round 3: B won; new "One loop, on repeat" sections

Test mode skips PostHog. Each version is its own page, and a person picks the winner instead of the skill reading visitor data. Live mode would need the site hosted with real traffic, which this demo doesn't have.

## Viewing it

Plain HTML and CSS, with no build step. Clone the repo and open `index.html`, `home-b.html`, or `home-c.html` in a browser to compare the three current versions.
