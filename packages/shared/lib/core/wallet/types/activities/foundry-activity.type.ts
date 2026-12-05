// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ActivityType } from '@core/wallet/enums'
import { BaseActivity } from './base-activity.type'

export type FoundryActivity = BaseActivity & {
    type: ActivityType.Foundry
    rawAmount: number
    assetId: string
    aliasAddress: string
    mintedTokens: string
    meltedTokens: string
    maximumSupply: string
}
