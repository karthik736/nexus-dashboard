import type { AppState, AppAction } from '@/types'

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CAMPAIGN_STATUS':
      return {
        ...state,
        campaigns: state.campaigns.map((c) =>
          action.ids.includes(c.id) ? { ...c, status: action.status } : c
        ),
      }

    case 'UPDATE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.map((c) =>
          c.id === action.id ? { ...c, ...action.data } : c
        ),
      }

    case 'ADD_JOB':
      return { ...state, jobs: [action.job, ...state.jobs] }

    case 'UPDATE_JOB':
      return {
        ...state,
        jobs: state.jobs.map((j) =>
          j.id === action.id ? { ...j, ...action.data } : j
        ),
      }

    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.notification, ...state.notifications].slice(0, 5),
      }

    case 'DISMISS_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.id),
      }

    default:
      return state
  }
}
