// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Transaction } from '@iota/sdk/out/types'

import { IAccount } from '@core/account'

import { ShimmerClaimingAccountState } from '../enums'

export interface IShimmerClaimingAccount extends IAccount {
    twinAccount: IAccount
    state: ShimmerClaimingAccountState
    claimedRewards: number
    unclaimedRewards: number
    claimingTransaction?: Transaction
}
