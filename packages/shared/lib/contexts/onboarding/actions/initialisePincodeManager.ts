// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { Platform } from '@core/app'

import { onboardingProfile } from '../stores'

/**
 * Sets the initial storage PIN using the Platform API.
 */
export async function initialisePincodeManager(pinInput: string): Promise<void> {
    await Platform.PincodeManager.set(get(onboardingProfile)?.id, pinInput)
}
