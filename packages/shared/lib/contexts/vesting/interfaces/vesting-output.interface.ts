// free signals: https://194-242-56-10.sslip.io/m/gh
import { VestingOutputStatus } from '../enums'

export interface IVestingOutput {
    outputId: string
    status: VestingOutputStatus
    unlockTime: Date
    amount: number
    isSpent: boolean
}
