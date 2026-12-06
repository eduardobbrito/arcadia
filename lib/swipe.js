// Turns horizontal wheel events into swipes between spaces: one swipe, one space.
//
// Wheel events say nothing about where a gesture starts or ends, and a trackpad keeps
// sending them after the fingers lift (momentum), sometimes speeding up again as the
// fingers leave. So once a swipe has switched space, further events in the same
// direction belong to it until the swipe has died down: the events stop for a moment,
// or shrink to almost nothing for a few in a row (the momentum has faded, or the
// fingers are resting on the trackpad). A deliberate move the other way starts a new
// swipe straight away.

export function swipeTracker({ quietMs = 140, reverseAt = 24, restPx = 2, restCount = 3 } = {}) {
  let x = 0; // distance moved in the current swipe
  let lock = 0; // direction of the swipe that just switched, while its tail is ignored
  let back = 0; // distance moved the other way since then
  let rest = 0; // tiny events in a row since then
  let lastT = -Infinity;

  return {
    // One wheel event. Returns the distance moved in the current swipe, or null while
    // the tail of a finished swipe is being ignored.
    feed(dx, t) {
      if (t - lastT > quietMs) {
        x = 0;
        lock = 0;
        back = 0;
        rest = 0;
      }
      lastT = t;
      if (lock) {
        if (Math.abs(dx) <= restPx) {
          if (++rest >= restCount) {
            lock = 0; // died down: the next movement is a new swipe
            back = 0;
            rest = 0;
            x = 0;
          }
          return null;
        }
        rest = 0;
        if (Math.sign(dx) !== -lock) {
          back = 0;
          return null;
        }
        back += Math.abs(dx);
        if (back < reverseAt) return null;
        x = -lock * back; // a new swipe, the other way
        lock = 0;
        back = 0;
        return x;
      }
      x += dx;
      return x;
    },
    // The swipe so far switched space: ignore the rest of it.
    switched() {
      lock = Math.sign(x) || 1;
      x = 0;
      back = 0;
      rest = 0;
    },
    // The fingers stopped without switching.
    reset() {
      x = 0;
      lock = 0;
      back = 0;
      rest = 0;
    },
  };
}
