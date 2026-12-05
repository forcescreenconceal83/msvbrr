// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { api } from '@core/profile-manager'
import { TransactionId, OutputId } from '@iota/sdk/out/types'

export function computeOutputId(id: TransactionId, index: number): Promise<OutputId> {
    return api.computeOutputId(id, index)
}
