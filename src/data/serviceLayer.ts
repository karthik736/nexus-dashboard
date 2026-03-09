/**
 * Service Layer — all simulated async behavior lives here.
 * Components never call setTimeout directly; they use these primitives.
 */

export const simulateDelay = (ms = 800): Promise<void> =>
  new Promise((res) => setTimeout(res, ms))

export const simulateError = (rate = 0.15): boolean =>
  Math.random() < rate

/** Simulate progressive polling steps for a job */
export const JOB_PROGRESS_STEPS = [15, 28, 42, 57, 71, 84, 93, 100] as const

/** Failure-safe upper bound: jobs won't fail after 84% progress */
export const JOB_FAIL_THRESHOLD = 84

export const POLL_STEP_DELAY = (): number =>
  400 + Math.random() * 600

export const QUEUE_LATENCY_MS = 1500
export const OPTIMISTIC_API_DELAY_MS = 900
export const SAVE_DELAY_MS = 600
export const CHART_LOAD_DELAY_MS = 1200

export const STATUS_UPDATE_ERROR_RATE = 0.12
export const JOB_STEP_ERROR_RATE = 0.18
export const CHART_ERROR_RATE = 0.15
