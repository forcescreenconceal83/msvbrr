// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { destroyProfileManager, profileManager } from '@core/profile-manager'
import { removeProfileFolder } from '@core/profile'

export async function cleanupOnboardingProfileManager(): Promise<void> {
    if (!get(profileManager)) {
        return
    }

    const { id } = get(profileManager)

    await destroyProfileManager()
    await removeProfileFolder(id)
}
