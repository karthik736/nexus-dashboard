import type { Job } from '@/types'

export const JOBS_INITIAL: Job[] = [
  {
    id: 'j001',
    name: 'Campaign Export - Q4 Data',
    status: 'completed',
    progress: 100,
    createdAt: Date.now() - 3_600_000,
    campaignId: 'c001',
  },
  {
    id: 'j002',
    name: 'Audience Sync - CRM Integration',
    status: 'failed',
    progress: 34,
    createdAt: Date.now() - 7_200_000,
    campaignId: 'c006',
    error: 'API timeout after 3 retries',
  },
  {
    id: 'j003',
    name: 'Report Generation - Monthly',
    status: 'pending',
    progress: 0,
    createdAt: Date.now() - 300_000,
    campaignId: 'c004',
  },
]
