// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ActivityType } from '@core/wallet/enums'
import { BaseActivity } from './base-activity.type'

export type ConsolidationActivity = BaseActivity & {
    type: ActivityType.Consolidation
    amountConsolidatedInputs: number
}
