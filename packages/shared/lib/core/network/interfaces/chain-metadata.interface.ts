// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ChainType } from '../enums'

export interface IBaseChainMetadata {
    type: ChainType
    chainId: number
    name: string
    explorerUrl?: string
}

export interface IIscpChainMetadata extends IBaseChainMetadata {
    type: ChainType.Iscp
    aliasAddress: string
    iscpEndpoint: string
    archiveEndpoint: string
}
