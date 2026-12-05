// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ActivityType } from '@core/wallet/enums'
import { BaseActivity } from './base-activity.type'

export type TransactionActivity = BaseActivity & {
    type: ActivityType.Basic
    rawAmount: number
    assetId: string
    publicNote: string
    isShimmerClaiming: boolean
}
