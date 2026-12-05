// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { OutputData } from '@iota/sdk/out/types'

export function sumTotalFromOutputs(outputs: OutputData[]): number {
    return outputs?.reduce((total: number, outputData: OutputData) => (total += Number(outputData?.output?.amount)), 0)
}
