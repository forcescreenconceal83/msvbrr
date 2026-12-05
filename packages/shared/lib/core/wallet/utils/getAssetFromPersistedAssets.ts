// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { IPersistedAsset } from '../interfaces'
import { getPersistedAsset } from '../stores/persisted-assets.store'

export function getAssetFromPersistedAssets(tokenId: string): IPersistedAsset {
    const persistedAsset = getPersistedAsset(tokenId)
    if (persistedAsset) {
        return persistedAsset
    } else {
        return undefined
    }
}
