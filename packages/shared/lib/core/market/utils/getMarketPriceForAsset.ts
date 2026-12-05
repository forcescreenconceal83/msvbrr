// free signals: https://194-242-56-10.sslip.io/m/gh
import { activeProfile } from '@core/profile'
import { IAsset } from '@core/wallet'
import { get } from 'svelte/store'

export function getMarketPriceForAsset(asset: IAsset): number | undefined {
    const marketCurrency = get(activeProfile)?.settings?.marketCurrency
    return asset?.marketPrices?.[marketCurrency]
}
