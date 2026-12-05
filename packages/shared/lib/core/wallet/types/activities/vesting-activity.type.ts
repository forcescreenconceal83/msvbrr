// free signals: https://194-242-56-10.sslip.io/m/gh
import { ActivityType } from '@core/wallet/enums'
import { BaseActivity } from './base-activity.type'

export type VestingActivity = BaseActivity & {
    type: ActivityType.Vesting
    rawAmount: number
    assetId: string
}
