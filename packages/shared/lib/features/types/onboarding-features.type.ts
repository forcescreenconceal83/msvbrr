// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { NetworkId } from '@core/network'
import { IFeatureFlag, IOnboardingFeaturesForNetwork } from '../interfaces'

export type OnboardingFeatures = {
    [key in NetworkId]?: IOnboardingFeaturesForNetwork & IFeatureFlag
} & { strongholdVersionCheck: IFeatureFlag } & IFeatureFlag
