// free signals: https://194-242-56-10.sslip.io/m/gh
import { IPersistedNftData } from './persisted-nft-data.interface'

export interface IPersistedNftStore {
    [profileId: string]: {
        [nftId: string]: IPersistedNftData
    }
}
