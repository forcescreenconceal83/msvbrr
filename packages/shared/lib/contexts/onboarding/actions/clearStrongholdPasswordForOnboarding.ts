// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { clearStrongholdPassword } from '@core/profile-manager'

import { onboardingProfile, updateOnboardingProfile } from '../stores'

export async function clearStrongholdPasswordForOnboarding(): Promise<void> {
    if (get(onboardingProfile)?.strongholdPassword) {
        await clearStrongholdPassword()
        updateOnboardingProfile({ strongholdPassword: null })
    }
}
