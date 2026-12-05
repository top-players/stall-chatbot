---
name: chat-ui-animations
description: >-
  GPU-friendly chat UI animation patterns (spring-out message entrance, staggered
  typing dots, card pop-ins, and tactile quick-reply pills) based on ChatDemo.tsx.
---

# Chat UI Animations Skill

Use these patterns when animating chat interfaces in React (CSS keyframes or Framer Motion) so animations feel snappy on mobile devices while staying GPU-friendly (`transform` and `opacity` only).

## 1. Spring-Out Message Entrance (`msgIn`)
- **Easing**: `cubic-bezier(0.16, 1, 0.3, 1)` (fast initial acceleration, smooth deceleration).
- **Duration**: `0.35s – 0.4s` for messages, `0.22s` for quick replies.
- **Transform**: `translateY(10px) scale(0.96)` → `translateY(0) scale(1)` with `opacity: 0` → `1`.

## 2. Three-Dot Typing Wave (`typingDot`)
- **Duration**: `1.2s` infinite `ease-in-out`.
- **Stagger**: `0ms`, `180ms`, `360ms` across the 3 dots.
- **Keyframes**: `0%, 60%, 100%` at `opacity: 0.25; transform: translateY(0)` and `30%` at `opacity: 1; transform: translateY(-4px)`.

## 3. Staggered Card & Quick-Reply Reveals
- Stagger item rows inside structured cards (`0.04s` per item, capped) and quick-reply pills (`0.045s` per pill).
- Always wrap with `<MotionConfig reducedMotion="user">` and `@media (prefers-reduced-motion: reduce)` so low-motion preferences are respected.
