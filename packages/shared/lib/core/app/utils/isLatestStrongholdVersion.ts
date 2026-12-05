// free signals: https://194-242-56-10.sslip.io/m/gh
import { STRONGHOLD_VERSION } from '@core/stronghold/constants'
import { StrongholdVersion } from '@core/stronghold/enums'

export function isLatestStrongholdVersion(strongholdVersion: StrongholdVersion): boolean {
    return strongholdVersion === STRONGHOLD_VERSION
}
