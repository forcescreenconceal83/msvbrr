// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { PARTICIPATE_TAG_HEX } from '../constants'
import { CommonOutput, Output, TagFeature, OutputType, FeatureType } from '@iota/sdk/out/types'

export function isParticipationOutput(output: Output): boolean {
    if (output.type === OutputType.Treasury) {
        return false
    }

    const commonOutput = output as CommonOutput
    const outputFeature = commonOutput?.features?.find((feature) => feature.type === FeatureType.Tag) as TagFeature
    return outputFeature?.tag === PARTICIPATE_TAG_HEX
}
