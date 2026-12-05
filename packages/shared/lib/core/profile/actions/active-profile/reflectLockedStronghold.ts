// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { activeProfile, clearTimeStrongholdLastUnlocked } from '@core/profile'
import { get } from 'svelte/store'

export function reflectLockedStronghold(): void {
    const { isStrongholdLocked } = get(activeProfile)
    isStrongholdLocked?.set(true)
    clearTimeStrongholdLastUnlocked()
}
