// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { IFeatureFlag } from './feature-flag.interface'

export interface IDeveloperFeatures extends IFeatureFlag {
    faucet: IFeatureFlag
    mintNft: IFeatureFlag
    mintNativeTokens: IFeatureFlag
    alias: IFeatureFlag
    refreshTokens: IFeatureFlag
    deeplink: IFeatureFlag
}
