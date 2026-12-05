// free signals: https://194-242-56-10.sslip.io/m/gh
import { EXPLORER_URLS } from '../constants'
import { NetworkId } from '../enums'

export function getOfficialExplorerUrl(networkId: NetworkId): string {
    return EXPLORER_URLS?.[networkId] ?? ''
}
