import { useReducer, useCallback } from 'react'
import { appReducer } from './reducer'
import { CAMPAIGNS_DATA } from '@/data/mockCampaigns'
import { JOBS_INITIAL } from '@/data/mockJobs'
import {
  simulateDelay,
  simulateError,
  OPTIMISTIC_API_DELAY_MS,
  SAVE_DELAY_MS,
  QUEUE_LATENCY_MS,
  JOB_PROGRESS_STEPS,
  JOB_FAIL_THRESHOLD,
  JOB_STEP_ERROR_RATE,
  STATUS_UPDATE_ERROR_RATE,
  POLL_STEP_DELAY,
} from '@/data/serviceLayer'
import type { AppState, AppAction, CampaignStatus, NotificationType, Campaign, Job } from '@/types'

const initialState: AppState = {
  campaigns: CAMPAIGNS_DATA,
  jobs: JOBS_INITIAL,
  notifications: [],
}

export function useAppStore() {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // ─── Notification helper ─────────────────────────────────────────────────
  const notify = useCallback(
    (msg: string, type: NotificationType = 'success') => {
      const id = Date.now().toString()
      const notification = { id, msg, type, ts: Date.now() }
      dispatch({ type: 'ADD_NOTIFICATION', notification })
      setTimeout(() => dispatch({ type: 'DISMISS_NOTIFICATION', id }), 4500)
    },
    []
  )

  // ─── Campaign actions ─────────────────────────────────────────────────────

  /** Optimistic status update with rollback on failure */
  const updateCampaignStatus = useCallback(
    async (ids: string[], newStatus: CampaignStatus): Promise<boolean> => {
      // Capture originals for rollback
      const originals = state.campaigns
        .filter((c) => ids.includes(c.id))
        .map((c) => ({ id: c.id, status: c.status }))

      // Optimistic update
      const optimisticStatus = (newStatus + '_optimistic') as CampaignStatus
      dispatch({ type: 'SET_CAMPAIGN_STATUS', ids, status: optimisticStatus })

      await simulateDelay(OPTIMISTIC_API_DELAY_MS)

      if (simulateError(STATUS_UPDATE_ERROR_RATE)) {
        // Rollback
        originals.forEach(({ id, status }) =>
          dispatch({ type: 'SET_CAMPAIGN_STATUS', ids: [id], status })
        )
        notify('Status update failed. Please try again.', 'error')
        return false
      }

      dispatch({ type: 'SET_CAMPAIGN_STATUS', ids, status: newStatus })
      notify(
        `${ids.length > 1 ? `${ids.length} campaigns` : 'Campaign'} updated to ${newStatus}`,
        'success'
      )
      return true
    },
    [state.campaigns, notify]
  )

  /** Save campaign fields */
  const updateCampaign = useCallback(
    async (id: string, data: Partial<Campaign>): Promise<boolean> => {
      await simulateDelay(SAVE_DELAY_MS)
      dispatch({ type: 'UPDATE_CAMPAIGN', id, data })
      notify('Campaign saved successfully', 'success')
      return true
    },
    [notify]
  )

  // ─── Job simulation engine ────────────────────────────────────────────────

  /**
   * Simulates full job lifecycle:
   * pending → processing → (per-step progress) → completed | failed
   *
   * The polling abstraction is entirely in this action creator.
   * UI components only read job state from the store — zero business logic.
   */
  const createJob = useCallback(
    async (name: string, campaignId: string): Promise<void> => {
      const id = 'j' + Date.now()
      const job: Job = {
        id, name, status: 'pending', progress: 0,
        createdAt: Date.now(), campaignId,
      }

      dispatch({ type: 'ADD_JOB', job })
      notify(`Job "${name}" queued`, 'info')

      // Queue latency simulation
      await simulateDelay(QUEUE_LATENCY_MS)
      dispatch({ type: 'UPDATE_JOB', id, data: { status: 'processing', progress: 5 } })

      // Progressive step polling
      for (const progress of JOB_PROGRESS_STEPS) {
        await simulateDelay(POLL_STEP_DELAY())

        // Only allow failure before the safe threshold
        if (simulateError(JOB_STEP_ERROR_RATE) && progress < JOB_FAIL_THRESHOLD) {
          dispatch({
            type: 'UPDATE_JOB',
            id,
            data: { status: 'failed', progress, error: 'Processing interrupted' },
          })
          notify(`Job "${name}" failed`, 'error')
          return
        }

        dispatch({ type: 'UPDATE_JOB', id, data: { progress } })
      }

      dispatch({ type: 'UPDATE_JOB', id, data: { status: 'completed', progress: 100 } })
      notify(`Job "${name}" completed`, 'success')
    },
    [notify]
  )

  return {
    state,
    dispatch: dispatch as React.Dispatch<AppAction>,
    notify,
    updateCampaignStatus,
    updateCampaign,
    createJob,
  }
}

export type AppStore = ReturnType<typeof useAppStore>
