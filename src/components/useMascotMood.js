import { useEffect, useState } from 'react';

const SLEEP_AFTER = 20000;
const ACTIVITY = ['pointermove', 'pointerdown', 'keydown', 'scroll'];

/** 'awake' until nobody has touched the page for a while, then 'asleep', then a short 'waking'. */
export function useDrowsiness(enabled) {
  const [state, setState] = useState('awake');

  useEffect(() => {
    if (!enabled) return undefined;
    let asleep = false;
    let dozeTimer;
    let wakeTimer;
    const doze = () => {
      asleep = true;
      setState('asleep');
    };
    const onActivity = () => {
      clearTimeout(dozeTimer);
      dozeTimer = setTimeout(doze, SLEEP_AFTER);
      if (!asleep) return;
      asleep = false;
      setState('waking');
      wakeTimer = setTimeout(() => setState('awake'), 900);
    };
    dozeTimer = setTimeout(doze, SLEEP_AFTER);
    ACTIVITY.forEach((name) => window.addEventListener(name, onActivity, { passive: true }));
    return () => {
      clearTimeout(dozeTimer);
      clearTimeout(wakeTimer);
      ACTIVITY.forEach((name) => window.removeEventListener(name, onActivity));
    };
  }, [enabled]);

  return enabled ? state : 'awake';
}

/** Blinks now and then, and in the idle pose waves once in a while. */
export function useFidgets(pose) {
  const [blink, setBlink] = useState(false);
  const [waving, setWaving] = useState(false);

  useEffect(() => {
    let timer;
    let count = 0;
    const next = () => {
      timer = setTimeout(() => {
        setBlink(true);
        timer = setTimeout(() => {
          setBlink(false);
          count += 1;
          if (pose === 'idle' && count % 3 === 0) {
            setWaving(true);
            timer = setTimeout(() => {
              setWaving(false);
              next();
            }, 1600);
          } else {
            next();
          }
        }, 140);
      }, 2400 + Math.random() * 2200);
    };
    next();
    return () => {
      clearTimeout(timer);
      setBlink(false);
      setWaving(false);
    };
  }, [pose]);

  return { blink, waving };
}
