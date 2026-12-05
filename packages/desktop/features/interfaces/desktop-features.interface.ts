// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { IFeatures } from '@lib/features/interfaces'
import { IElectronFeatures } from './electron-features.interface'
import { IAnalyticsFeatures } from './analytics-features.interface'

export interface IDesktopFeatures extends IFeatures {
    electron: IElectronFeatures
    analytics: IAnalyticsFeatures
}
