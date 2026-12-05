// free signals: https://194-242-56-10.sslip.io/m/gh
import { get, Writable } from 'svelte/store'

import { api } from '../api'
import { IProfileManager } from '../interfaces'
import { profileManager } from '../stores'

export async function destroyProfileManager(
    _profileManager: Writable<IProfileManager> = profileManager
): Promise<void> {
    const manager = get(_profileManager)
    if (!manager) return

    _profileManager.set(null)
    api.deleteWallet(manager?.id)
    await manager.destroy()
}
