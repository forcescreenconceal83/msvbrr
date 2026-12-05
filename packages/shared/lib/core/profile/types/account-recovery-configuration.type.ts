// free signals: https://194-242-56-10.sslip.io/m/gh
import { ProfileType } from '@core/profile'

export type AccountRecoveryProfileConfiguration = {
    initialAccountRange: number
    accountGapLimit: number
    numberOfRoundsBetweenBreadthSearch: number
    addressGapLimit: number
}

export type AccountRecoveryConfiguration = {
    [key in ProfileType]: AccountRecoveryProfileConfiguration
}
