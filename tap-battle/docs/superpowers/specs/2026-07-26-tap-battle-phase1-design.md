# Tap Battle — Phase 1 Design Spec

## What we're building
Local split-screen tap game. 2 players, 1 device. Top half = P1 (rotated 180°). Bottom half = P2. Tap fast, win rounds, win tournament.

---

## Screens

```
Setup → Countdown (3-2-1-GO) → Playing → Round End Modal → (repeat or) → Tournament End
```

### Setup (`app/index.tsx`)
- P1 name, P2 name inputs
- Time limit picker: 20s / 30s / 60s
- Tournament picker: Best of 3 / Best of 5
- Start Game button

### Game (`app/game.tsx`)
- P1 half (top, rotated 180°) — coral `#FF6B6B`
- P2 half (bottom) — teal `#4ECDC4`
- Center bar (≤60px): live timer + score + progress bar + round tally
- Countdown overlay: full-screen 3→2→1→GO, blocks taps
- Round end modal: winner, tap counts, series score, "tap anywhere to continue"
- Tournament end: champion name, final series, Play Again / New Game

---

## File Structure

```
app/
  _layout.tsx          Stack navigator, no tabs
  index.tsx            Setup screen
  game.tsx             Game screen

components/game/
  tap-zone.tsx         Player tap area (Pressable, flex:1)
  center-bar.tsx       Timer + score + progress bar
  countdown-overlay.tsx  3-2-1-GO overlay
  round-result-modal.tsx  Round winner modal

hooks/
  use-game-engine.ts   ALL game logic (Phase 2 migration seam)

types/
  game.ts              Interfaces

constants/
  theme.ts             Extend with game palette
```

---

## `useGameEngine` — Phase 2 Contract

This hook is the **only** thing that changes in Phase 2. Components never know if state comes from local timers or sockets.

```typescript
type GamePhase = 'idle' | 'countdown' | 'playing' | 'round-end' | 'tournament-end';

interface GameConfig {
  p1Name: string;
  p2Name: string;
  timeLimit: 20 | 30 | 60;
  tournamentLength: 3 | 5;
}

interface GameEngine {
  phase: GamePhase;
  countdown: number | 'GO';       // 3, 2, 1, or 'GO'
  timeLeft: number;               // seconds remaining
  taps: { p1: number; p2: number };
  roundWins: { p1: number; p2: number };
  currentRound: number;
  roundWinner: 'p1' | 'p2' | 'draw' | null;
  tournamentWinner: 'p1' | 'p2' | null;
  handleTap: (player: 'p1' | 'p2') => void;
  startNextRound: () => void;     // called on "tap anywhere to continue"
  resetGame: () => void;          // tournament end → Play Again
}
```

**Phase 1:** pure local state + `Date.now()` timer  
**Phase 2:** replace hook internals with socket.io listeners. Same interface. Components untouched.

---

## Key Implementation Notes

**Timer:** Use `Date.now()` delta, not `setInterval` count. Prevents drift over 60s.
```typescript
const endTime = Date.now() + config.timeLimit * 1000;
// every 100ms: setTimeLeft(Math.ceil((endTime - Date.now()) / 1000))
```

**Win condition:** `winsNeeded = Math.ceil(tournamentLength / 2)`. Check after each round.

**Center bar:** `pointerEvents="none"` on non-interactive children. Keep ≤60px so players can't accidentally hit it.

**P1 rotation:** `transform: [{ rotate: '180deg' }]` on entire P1 View. Touch events map correctly on both iOS + Android.

**Haptics:** Light impact on each tap (`Haptics.impactAsync(ImpactFeedbackStyle.Light)`) + visual flash on tap zone.

---

## Theme

```
Background:  #FFFFFF
P1 color:    #FF6B6B  (coral)
P2 color:    #4ECDC4  (teal)
Center bar:  #F5F5F5
Timer text:  #1A1A1A  bold
Font:        system-ui (no custom fonts Phase 1)
```

---

## Phase 2 Migration Checklist (for later)

- [ ] Add landing screen: "Play Locally" vs "Play Online"
- [ ] Replace `useGameEngine` internals with socket.io listeners
- [ ] Full-screen single tap zone (not split) for online mode
- [ ] Server: room codes, game clock, batched tap updates (100ms flush)
- [ ] Reconnection logic on app close mid-game
