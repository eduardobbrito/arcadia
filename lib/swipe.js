// Turns horizontal wheel events into swipes between spaces: one swipe, one space.
//
// Wheel events say nothing about where a gesture starts or ends, and a trackpad keeps
// sending them after the fingers lift (momentum), sometimes speeding up again as the
// fingers leave. So once a swipe has switched space, every further event in the same
// direction belongs to it until the events stop for a moment. Only a deliberate move
// the other way starts a new swipe before that.

export function swipeTracker({ quietMs = 140, reverseAt = 24 } = {}) {
  let x = 0; // distance moved in the current swipe
  let lock = 0; // direction of the swipe that just switched, while its tail is ignored
  let back = 0; // distance moved the other way since then
  let lastT = -Infinity;

  return {
    // One wheel event. Returns the distance moved in the current swipe, or null while
    // the tail of a finished swipe is being ignored.
    feed(dx, t) {
      if (t - lastT > quietMs) {
        x = 0;
        lock = 0;
        back = 0;
      }
      lastT = t;
      if (lock) {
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
    },
    // The fingers stopped without switching.
    reset() {
      x = 0;
      lock = 0;
      back = 0;
    },
  };
}
