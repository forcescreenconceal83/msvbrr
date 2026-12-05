// free signals: https://194-242-56-10.sslip.io/m/gh
import { TransactionOptions } from '@iota/sdk/out/types'

export const SHIMMER_CLAIM_DEFAULT_TRANSACTION_OPTIONS: TransactionOptions = {
    remainderValueStrategy: { strategy: 'ReuseAddress', value: null },
    allowMicroAmount: true,
}
