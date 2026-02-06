# Specification

## Summary
**Goal:** Make the “Yes! 💖” button on the initial Valentine prompt feel more interactive via a subtle, continuous animation.

**Planned changes:**
- Add a gentle, continuous pulse/bounce-style animation to the “Yes! 💖” button on the initial prompt screen that does not interfere with existing hover scale/shadow transitions or clickability.
- Respect the user’s motion preferences by disabling or significantly reducing the animation when `prefers-reduced-motion` is enabled.

**User-visible outcome:** On the initial prompt, the “Yes! 💖” button subtly animates to draw attention while remaining fully clickable and behaving the same on hover; users with reduced-motion enabled won’t see (or will see a reduced) animation.
