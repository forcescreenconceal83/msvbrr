// free signals: https://194-242-56-10.sslip.io/m/gh
import { IProposalFilter } from '@contexts/governance/interfaces/proposal-filter.interface'
import { ActivityFilter } from '@core/wallet/interfaces/activity-filter.interface'
import { AssetFilter } from '@core/wallet/interfaces/asset-filter.interface'

export type Filter = ActivityFilter | AssetFilter | IProposalFilter
