// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { activeProfile, INITIAL_ACTIVE_PROFILE, IPersistedProfile, IProfile } from '@core/profile'
import { activeProfileId } from '@core/profile/stores'

export function setActiveProfile(persistedProfile: IPersistedProfile): void {
    activeProfile?.set(<IProfile>{ ...INITIAL_ACTIVE_PROFILE, ...persistedProfile })
    activeProfileId?.set(persistedProfile.id)
}
