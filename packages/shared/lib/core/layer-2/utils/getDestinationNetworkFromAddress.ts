// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { getActiveProfile } from '@core/profile/stores'

export function getDestinationNetworkFromAddress(networkAddress: string | undefined): string {
    const { network } = getActiveProfile() ?? {}
    if (!networkAddress) {
        return network?.name
    }

    const foundDestinationNetwork = network?.chains?.find((chain) => chain?.aliasAddress === networkAddress)
    return foundDestinationNetwork?.name ?? networkAddress
}
