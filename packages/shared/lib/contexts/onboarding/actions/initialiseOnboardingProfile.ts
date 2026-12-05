// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { stopPollingLedgerNanoStatus } from '@core/ledger'
import { destroyProfileManager, profileManager } from '@core/profile-manager'
import { get } from 'svelte/store'
import { OnboardingProfileManagerAlreadyInitializedError } from '../errors'
import { buildInitialOnboardingProfile } from '../helpers'
import { isOnboardingLedgerProfile, onboardingProfile } from '../stores'

/**
 * Builds a new onboarding profile and sets the Svelte store accordingly.
 */
export async function initialiseOnboardingProfile(
    isDeveloperProfile: boolean,
    destroyPreviousManager = false
): Promise<void> {
    if (get(profileManager)) {
        if (destroyPreviousManager) {
            if (get(isOnboardingLedgerProfile)) {
                stopPollingLedgerNanoStatus()
            }
            await destroyProfileManager()
        } else {
            throw new OnboardingProfileManagerAlreadyInitializedError()
        }
    }

    const _newProfile = buildInitialOnboardingProfile(isDeveloperProfile)
    onboardingProfile.set(_newProfile)
}
