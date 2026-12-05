// free signals: https://194-242-56-10.sslip.io/m/gh
import { NetworkHealth } from '../enums'

export interface IConnectedChain {
    name: string
    address: string
    status: NetworkHealth
}
