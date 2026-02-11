# rally 🎯

A TARS-style hype man CLI for when you need to lock in.

Built for interview prep, big presentations, or any moment where you need to remind yourself that you've done hard things before.

```
$ rally

  ____      _    _     _  __   __
 |  _ \    / \  | |   | | \ \ / /
 | |_) |  / _ \ | |   | |  \ V /
 |  _ <  / ___ \| |___| |___| |
 |_| \_\/_/   \_\_____|_____|_|

  TARS honesty level: 90%

  1. They need you more than you need them. Act like it.

  2. Confidence isn't 'I'll definitely get this.' It's 'I'll be fine either way.'

  3. You've debugged production at 3 AM. An interview is a vacation.

  Now go be dangerous.
```

## Install

```bash
# Clone and link globally
git clone https://github.com/adamkwolf/rally.git
cd rally
npm install
npm link

# Now available anywhere
rally
```

Or run directly:

```bash
npx github:adamkwolf/rally
```

## Commands

### `rally hype` (or just `rally`)

Get 3 random TARS-style pep talks. Shows your most recent logged win if you have any.

### `rally breathe`

Guided box breathing (4-4-4 pattern). Calms the nervous system before high-stakes moments.

```bash
rally breathe           # 3 cycles (default)
rally breathe -c 5      # 5 cycles
```

### `rally checklist`

Pre-interview checklist. Water, camera, WiFi backup, questions for them, etc.

### `rally win`

Track your wins. Because impostor syndrome has a short memory, and you shouldn't.

```bash
rally win --add "Shipped the new API under deadline"
rally win                # Show last 5 wins
rally win --all          # Show all wins
```

### `rally debrief`

Post-interview reflection prompts. Saves responses to `~/.rally/debriefs/` as markdown.

### `rally full`

The complete pre-interview ritual:
1. Checklist
2. Box breathing (3 cycles)
3. Hype

Run this 10 minutes before showtime.

## Data

Everything is stored in `~/.rally/`:

- `wins.json` - Your logged wins
- `debriefs/` - Post-interview reflections

## Philosophy

This isn't toxic positivity. It's not "you're amazing no matter what!" garbage.

It's TARS-style honesty:
- You've done hard things before
- This is just a conversation
- Worst case, you get free practice
- The fact that you're nervous means you care

The point isn't to eliminate nerves. It's to channel them.

## Why?

Because everyone needs a hype man sometimes, and the best hype man tells you the truth.

---

Built with 🤖 by TARS

*"I have a cue light I can use to show you when I'm joking, if you want."*
