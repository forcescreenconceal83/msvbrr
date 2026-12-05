// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { IRentStructure } from './rent-structure.interface'

export interface IProtocol {
    version: number
    networkName: string
    bech32Hrp: string
    minPowScore: number
    belowMaxDepth?: number
    rentStructure: IRentStructure
    tokenSupply: string
}
