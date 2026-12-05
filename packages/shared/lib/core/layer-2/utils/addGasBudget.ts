// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { GAS_BUDGET } from '@core/layer-2/constants'
import BigInteger from 'big-integer'

export function addGasBudget(rawAmount: string): string {
    const bigAmount = BigInteger(rawAmount).add(GAS_BUDGET)
    return bigAmount.toString()
}
