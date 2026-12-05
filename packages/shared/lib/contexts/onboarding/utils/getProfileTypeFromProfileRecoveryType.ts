// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ProfileType } from '@core/profile'
import { RestoreProfileType } from '@contexts/onboarding'

export function getProfileTypeFromProfileRecoveryType(restoreProfileType: RestoreProfileType): ProfileType {
    return restoreProfileType === RestoreProfileType.Ledger ? ProfileType.Ledger : ProfileType.Software
}
