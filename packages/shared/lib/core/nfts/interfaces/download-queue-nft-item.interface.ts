// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { INft } from './nft.interface'

export interface DownloadQueueNftItem {
    nft: INft
    downloadUrl: string
    path: string
    accountIndex: number
}
