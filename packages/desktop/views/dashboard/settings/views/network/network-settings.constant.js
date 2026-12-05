// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { NetworkSettingsRoute } from '@core/router'
import { NetworkInformation, LocalProofOfWork, ConfigureNodeList } from './'

export const NETWORK_SETTINGS = [
    { component: NetworkInformation, childRoute: NetworkSettingsRoute.NetworkInformation },
    { component: ConfigureNodeList, childRoute: NetworkSettingsRoute.ConfigureNodeList },
    { component: LocalProofOfWork, childRoute: NetworkSettingsRoute.LocalProofOfWork },
]
