// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { NetworkHealth } from '../enums'

export interface INetworkStatus {
    messagesPerSecond?: number
    referencedRate?: number
    health?: NetworkHealth
    currentMilestone?: number
}
