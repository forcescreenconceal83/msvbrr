// free signals: https://194-242-56-10.sslip.io/m/gh
import { getActiveNetworkId } from '@core/network/utils/getNetworkId'
import { get } from 'svelte/store'
import { IAsset } from '../interfaces'
import { selectedAccountAssets } from '../stores'

export function getTokenFromSelectedAccount(tokenId: string): IAsset | undefined {
    const networkId = getActiveNetworkId()
    if (!networkId) {
        return undefined
    } else {
        return get(selectedAccountAssets)[networkId]?.nativeTokens?.find((asset) => tokenId === asset.id)
    }
}
