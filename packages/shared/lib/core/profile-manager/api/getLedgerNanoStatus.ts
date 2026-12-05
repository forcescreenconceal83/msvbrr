// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { LedgerNanoStatus } from '@iota/sdk/out/types'
import { get } from 'svelte/store'
import { profileManager as _profileManager } from '@core/profile-manager/stores'

export function getLedgerNanoStatus(profileManager = _profileManager): Promise<LedgerNanoStatus> {
    const manager = get(profileManager)
    return manager.getLedgerNanoStatus()
}
