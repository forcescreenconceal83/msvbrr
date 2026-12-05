// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import {
    SelectingInputsProgress,
    GeneratingRemainderDepositAddressProgress,
    PreparedTransactionProgress,
    PreparedTransactionEssenceHashProgress,
    SigningTransactionProgress,
    PerformingPowProgress,
    BroadcastingProgress,
} from '@iota/sdk/out/types'

export type TransactionProgressEventPayload =
    | SelectingInputsProgress
    | GeneratingRemainderDepositAddressProgress
    | PreparedTransactionProgress
    | PreparedTransactionEssenceHashProgress
    | SigningTransactionProgress
    | PerformingPowProgress
    | BroadcastingProgress
