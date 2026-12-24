/**
 * Light vibration in the phone app (nothing in a browser). Switches, tabs, checkboxes and choices
 * vibrate by themselves; other controls worth it (send, stop) carry `data-haptic`. The phone's own
 * setting for system haptics applies.
 */
const FEELS =
  'input[type="checkbox"], [role="switch"], [role="tab"], [role="radio"], [role="menuitemradio"], [aria-pressed], [data-haptic]';

let fire: (() => void) | null = null;

/** Once at the start of the app: `vibrate` gives one light tap. */
export function installHaptics(vibrate: () => void): void {
  if (!fire) {
    // Before the click does its work, so the tap is felt at once.
    document.addEventListener(
      'click',
      (e) => {
        const control = e.target instanceof Element ? e.target.closest(FEELS) : null;
        if (control && !control.matches(':disabled, [aria-disabled="true"]')) haptic();
      },
      { capture: true },
    );
  }
  fire = vibrate;
}

/** One light tap, for a gesture that isn't a click. */
export function haptic(): void {
  fire?.();
}
