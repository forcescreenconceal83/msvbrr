// free signals: https://194-242-56-10.sslip.io/m/gh
import { IAsset } from './asset.interface'

export type AccountAssets = {
    // [networkId: string] | [chainId: number]
    [id: number | string]: IAccountAssetsPerNetwork
}

export interface IAccountAssetsPerNetwork {
    baseCoin: IAsset | undefined
    nativeTokens: IAsset[]
}
