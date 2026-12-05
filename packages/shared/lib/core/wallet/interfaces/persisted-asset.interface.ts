// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { AssetVerification } from '../types'
import { TokenMetadata } from '../types/token-metadata.type'

export interface IPersistedAsset {
    id: string
    standard: string
    metadata?: TokenMetadata
    hidden: boolean
    verification: AssetVerification
}
