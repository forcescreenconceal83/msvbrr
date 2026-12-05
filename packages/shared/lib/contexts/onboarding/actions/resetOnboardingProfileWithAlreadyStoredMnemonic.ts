// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { setStrongholdPassword } from '@core/profile-manager'

import { onboardingProfile, updateOnboardingProfile } from '../stores'

import { initialiseProfileManagerFromOnboardingProfile } from './initialiseProfileManagerFromOnboardingProfile'
import { resetOnboardingProfile } from './resetOnboardingProfile'

export async function resetOnboardingProfileWithAlreadyStoredMnemonic(): Promise<void> {
    await resetOnboardingProfile()
    await initialiseProfileManagerFromOnboardingProfile()
    await setStrongholdPassword(get(onboardingProfile)?.strongholdPassword)
    updateOnboardingProfile({ hasStoredMnemonic: false })
}
