// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {
    AliasActivity,
    ConsolidationActivity,
    FoundryActivity,
    GovernanceActivity,
    NftActivity,
    TransactionActivity,
    VestingActivity,
} from './activities'

export type Activity =
    | TransactionActivity
    | AliasActivity
    | FoundryActivity
    | NftActivity
    | GovernanceActivity
    | ConsolidationActivity
    | VestingActivity
