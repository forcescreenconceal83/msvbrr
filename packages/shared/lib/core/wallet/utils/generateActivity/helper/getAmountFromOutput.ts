// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Output } from '@iota/sdk/out/types'

export function getAmountFromOutput(output: Output): number {
    return Number(output?.amount ?? 0)
}
