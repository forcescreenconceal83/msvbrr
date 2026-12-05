// free signals: https://194-242-56-10.sslip.io/m/gh
import { NativeTokenAmount } from '@core/token'

export interface ILayer2AssetAllowance {
    baseTokens: string
    nativeTokens: NativeTokenAmount[]
    nfts: string[]
}
