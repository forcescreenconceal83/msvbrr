// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'
import { profileManager } from '../stores'

export function isStrongholdUnlocked(): Promise<boolean> {
    const manager = get(profileManager)
    return manager.isStrongholdPasswordAvailable()
}
