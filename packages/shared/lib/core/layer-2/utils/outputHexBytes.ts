// free signals: https://194-242-56-10.sslip.io/m/gh
import { api } from '@core/profile-manager'
import { HexEncodedString, Output } from '@iota/sdk/out/types'

export function outputHexBytes(output: Output): Promise<HexEncodedString> {
    return api.outputHexBytes(output)
}
