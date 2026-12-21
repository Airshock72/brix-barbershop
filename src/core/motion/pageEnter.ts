/** How long the intro curtain stays closed on the first visit, in seconds. */
export const INTRO_DURATION = 1.5

/** The curtain needs this long to uncover the page once it starts to open. */
const OPENING_LEAD = 0.35

let visibleAt = performance.now() + (INTRO_DURATION + OPENING_LEAD) * 1000

/** Without the intro (reduced motion), nothing waits. */
export const skipIntro = (): void => {
  visibleAt = performance.now()
}

/** Delay for animations that are on screen when the page opens, so they do not play behind the curtain. */
export const getEnterDelay = (): number => Math.max(0, (visibleAt - performance.now()) / 1000)
