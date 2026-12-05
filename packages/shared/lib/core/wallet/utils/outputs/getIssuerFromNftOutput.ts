// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Address, FeatureType, IssuerFeature, NftOutput } from '@iota/sdk/out/types'

export function getIssuerFromNftOutput(output: NftOutput): Address {
    const metadata = output.immutableFeatures?.find((feature) => feature.type === FeatureType.Issuer) as IssuerFeature
    return metadata?.address
}
