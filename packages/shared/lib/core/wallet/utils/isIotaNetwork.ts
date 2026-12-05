// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getEnabledNetworkFromFeatureFlags, NetworkId } from '../../network'

export function isIotaNetwork(): boolean {
    const NETWORK_ID = getEnabledNetworkFromFeatureFlags()
    return NETWORK_ID === NetworkId.Iota
}
