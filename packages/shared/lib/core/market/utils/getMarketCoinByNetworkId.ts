// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { NetworkId } from '@core/network'
import { MarketCoinId } from '../enums'

export function getMarketCoinIdByNetworkId(networkId: NetworkId): MarketCoinId | undefined {
    switch (networkId) {
        case NetworkId.Iota:
        case NetworkId.IotaTestnet:
        case NetworkId.IotaAlphanet:
            return MarketCoinId.Iota
        case NetworkId.Shimmer:
        case NetworkId.ShimmerTestnet:
            return MarketCoinId.Shimmer
        default:
            return
    }
}
