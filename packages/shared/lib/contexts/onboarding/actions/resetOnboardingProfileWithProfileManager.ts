// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { onboardingProfile, updateOnboardingProfile } from '../stores'

import { resetOnboardingProfile } from './resetOnboardingProfile'

export async function resetOnboardingProfileWithProfileManager(): Promise<void> {
    if (!get(onboardingProfile)?.hasInitialisedProfileManager) {
        return
    } else {
        await resetOnboardingProfile()
        updateOnboardingProfile({
            type: null,
            restoreProfileType: null,
            hasInitialisedProfileManager: false,
            shimmerClaimingAccounts: [],
        })
    }
}
