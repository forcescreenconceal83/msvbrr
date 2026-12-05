// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { IOnboardingProfile } from '../interfaces'

export function sanitizeOnboardingProfile(onboardingProfile: Partial<IOnboardingProfile>): Partial<IOnboardingProfile> {
    if (!onboardingProfile) {
        return undefined
    }

    delete onboardingProfile?.importFile
    delete onboardingProfile?.importFilePath
    delete onboardingProfile?.mnemonic
    delete onboardingProfile?.strongholdPassword

    return onboardingProfile
}
