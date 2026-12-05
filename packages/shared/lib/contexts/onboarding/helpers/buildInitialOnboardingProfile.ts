// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { generateRandomId } from '@core/utils'
import { IOnboardingProfile } from '../interfaces'

/**
 * Builds a blank onboarding profile with only an ID and a boolean flag indicating
 * if it is a developer profile.
 */
export function buildInitialOnboardingProfile(isDeveloperProfile: boolean): Partial<IOnboardingProfile> {
    return {
        id: generateRandomId(),
        isDeveloperProfile,
    }
}
