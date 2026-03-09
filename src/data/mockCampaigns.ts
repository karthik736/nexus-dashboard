import type { Campaign } from '@/types'

export const CAMPAIGNS_DATA: Campaign[] = [
  {
    id: 'c001', name: 'Q4 Brand Awareness Blitz', status: 'active',
    budget: 125000, spent: 87432, impressions: 4820000, clicks: 142300,
    conversions: 3840, ctr: 2.95, startDate: '2024-10-01', endDate: '2024-12-31',
    channel: 'Display', owner: 'Sarah Chen', tags: ['brand', 'awareness', 'Q4'],
  },
  {
    id: 'c002', name: 'Product Launch - Nova Series', status: 'processing',
    budget: 85000, spent: 12300, impressions: 920000, clicks: 38400,
    conversions: 1240, ctr: 4.17, startDate: '2024-11-15', endDate: '2025-01-15',
    channel: 'Search', owner: 'Marcus Webb', tags: ['launch', 'product'],
  },
  {
    id: 'c003', name: 'Holiday Retargeting Campaign', status: 'pending',
    budget: 45000, spent: 0, impressions: 0, clicks: 0,
    conversions: 0, ctr: 0, startDate: '2024-12-01', endDate: '2024-12-31',
    channel: 'Social', owner: 'Priya Nair', tags: ['holiday', 'retargeting'],
  },
  {
    id: 'c004', name: 'Lead Gen - Enterprise Segment', status: 'completed',
    budget: 200000, spent: 198240, impressions: 8340000, clicks: 284100,
    conversions: 12840, ctr: 3.41, startDate: '2024-07-01', endDate: '2024-09-30',
    channel: 'Email', owner: 'James Okafor', tags: ['lead-gen', 'enterprise'],
  },
  {
    id: 'c005', name: 'Summer Sale Push', status: 'failed',
    budget: 60000, spent: 23100, impressions: 1240000, clicks: 41200,
    conversions: 820, ctr: 3.32, startDate: '2024-06-15', endDate: '2024-07-15',
    channel: 'Display', owner: 'Elena Vasquez', tags: ['sale', 'seasonal'],
  },
  {
    id: 'c006', name: 'SMB Acquisition Drive', status: 'active',
    budget: 95000, spent: 67890, impressions: 3120000, clicks: 98400,
    conversions: 4210, ctr: 3.15, startDate: '2024-09-01', endDate: '2024-11-30',
    channel: 'Search', owner: 'David Kim', tags: ['acquisition', 'smb'],
  },
  {
    id: 'c007', name: 'Influencer Partnership - TechBeat', status: 'active',
    budget: 35000, spent: 22400, impressions: 2840000, clicks: 124000,
    conversions: 2180, ctr: 4.37, startDate: '2024-10-15', endDate: '2024-11-15',
    channel: 'Social', owner: 'Sarah Chen', tags: ['influencer', 'social'],
  },
  {
    id: 'c008', name: 'Newsletter Nurture Sequence', status: 'pending',
    budget: 18000, spent: 0, impressions: 0, clicks: 0,
    conversions: 0, ctr: 0, startDate: '2024-12-10', endDate: '2025-02-10',
    channel: 'Email', owner: 'Marcus Webb', tags: ['nurture', 'email'],
  },
  {
    id: 'c009', name: 'Competitor Conquest - Keyword Targeting', status: 'processing',
    budget: 72000, spent: 34200, impressions: 1840000, clicks: 72300,
    conversions: 2940, ctr: 3.93, startDate: '2024-10-20', endDate: '2025-01-20',
    channel: 'Search', owner: 'Priya Nair', tags: ['conquest', 'search'],
  },
  {
    id: 'c010', name: 'Video Brand Story - YouTube', status: 'active',
    budget: 150000, spent: 98700, impressions: 12400000, clicks: 186000,
    conversions: 3920, ctr: 1.5, startDate: '2024-08-01', endDate: '2024-12-31',
    channel: 'Video', owner: 'James Okafor', tags: ['video', 'brand', 'youtube'],
  },
  {
    id: 'c011', name: 'App Install Campaign - iOS', status: 'completed',
    budget: 55000, spent: 54890, impressions: 6200000, clicks: 124000,
    conversions: 18400, ctr: 2.0, startDate: '2024-05-01', endDate: '2024-07-31',
    channel: 'Mobile', owner: 'Elena Vasquez', tags: ['app', 'ios', 'mobile'],
  },
  {
    id: 'c012', name: 'Black Friday Preview Push', status: 'pending',
    budget: 110000, spent: 0, impressions: 0, clicks: 0,
    conversions: 0, ctr: 0, startDate: '2024-11-20', endDate: '2024-11-30',
    channel: 'Display', owner: 'David Kim', tags: ['black-friday', 'promotion'],
  },
]
