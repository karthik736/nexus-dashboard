export type CampaignStatus =
  | 'active'
  | 'pending'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'active_optimistic'
  | 'pending_optimistic'
  | 'processing_optimistic'

export type Channel = 'Display' | 'Search' | 'Social' | 'Email' | 'Video' | 'Mobile'

export interface Campaign {
  id: string
  name: string
  status: CampaignStatus
  budget: number
  spent: number
  impressions: number
  clicks: number
  conversions: number
  ctr: number
  startDate: string
  endDate: string
  channel: Channel
  owner: string
  tags: string[]
}

export type JobStatus = 'pending' | 'processing' | 'completed' | 'failed'

export interface Job {
  id: string
  name: string
  status: JobStatus
  progress: number
  createdAt: number
  campaignId: string
  error?: string
}

export type NotificationType = 'success' | 'error' | 'info' | 'warning'

export interface Notification {
  id: string
  msg: string
  type: NotificationType
  ts: number
}

export interface PerformancePoint {
  date: string
  impressions: number
  clicks: number
  conversions: number
  spend: number
}

export type NavSection = 'campaigns' | 'jobs' | 'analytics' | 'settings'

export type SortDirection = 'asc' | 'desc'

export interface AppState {
  campaigns: Campaign[]
  jobs: Job[]
  notifications: Notification[]
}

export type AppAction =
  | { type: 'SET_CAMPAIGN_STATUS'; ids: string[]; status: CampaignStatus }
  | { type: 'UPDATE_CAMPAIGN'; id: string; data: Partial<Campaign> }
  | { type: 'ADD_JOB'; job: Job }
  | { type: 'UPDATE_JOB'; id: string; data: Partial<Job> }
  | { type: 'ADD_NOTIFICATION'; notification: Notification }
  | { type: 'DISMISS_NOTIFICATION'; id: string }
