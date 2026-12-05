// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { IFeatureFlag } from '@lib/features/interfaces'

export interface IElectronFeatures {
    developerTools: IFeatureFlag
    autoUpdate: IFeatureFlag & {
        win32: IFeatureFlag
        linux: IFeatureFlag
        darwin: IFeatureFlag
    }
}
