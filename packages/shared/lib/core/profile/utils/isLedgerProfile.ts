// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ProfileType } from '@core/profile'

export function isLedgerProfile(profileType: ProfileType): boolean {
    return profileType === ProfileType.Ledger
}
