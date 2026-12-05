// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { IPersistedProfile, profiles, setActiveProfile } from '@core/profile'
import { get } from 'svelte/store'

export function loadPersistedProfileIntoActiveProfile(profileId: string): void {
    const persistedProfile = get(profiles).find((_persistedProfile) => _persistedProfile.id === profileId)
    if (persistedProfile) {
        setActiveProfile(persistedProfile as IPersistedProfile)
    }
}
