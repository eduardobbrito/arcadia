// Turns horizontal wheel events into swipes between spaces.
//
// Wheel events say nothing about where a gesture starts or ends, and a trackpad keeps
// sending them after the fingers lift (momentum), slowing as it goes. So after a
// switch, the rest of that swipe is ignored, and a new swipe is recognised when the
// events stop for a moment, change direction, or speed up again after slowing down.
// (A swipe may still be speeding up when it switches; that is the same swipe.)

export function swipeTracker({ quietMs = 160 } = {}) {
  let x = 0; // distance moved in the current swipe
  let lock = 0; // direction of the swipe that just switched, while its tail is ignored
  let peak = 0; // fastest speed of that swipe
  let floor = Infinity; // slowest speed since that peak
  let lastT = -Infinity;
  let lastV = 0;

  return {
    // One wheel event. Returns the distance moved in the current swipe, or null while
    // the tail of a finished swipe is being ignored.
    feed(dx, t) {
      const gap = t - lastT;
      lastT = t;
      if (gap > quietMs) {
        x = 0;
        lock = 0;
        floor = Infinity;
      }
      const v = Math.abs(dx) / Math.max(Math.min(gap, 50), 8); // pixels per millisecond
      lastV = v;
      if (lock) {
        const reversed = Math.sign(dx) === -lock;
        const slowed = floor < peak * 0.6;
        const pushedAgain = slowed && v > floor * 2.5 && v > floor + 0.25;
        if (!reversed && !pushedAgain) {
          if (!slowed && v > peak) peak = floor = v; // still speeding up: the same swipe
          else floor = Math.min(floor, v);
          return null;
        }
        lock = 0;
        floor = Infinity;
        x = 0;
      }
      x += dx;
      return x;
    },
    // The swipe so far switched space: ignore its tail.
    switched() {
      lock = Math.sign(x) || 1;
      peak = floor = lastV;
      x = 0;
    },
    // The fingers stopped without switching.
    reset() {
      x = 0;
      lock = 0;
      floor = Infinity;
    },
  };
}
