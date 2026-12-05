// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { IFeatureFlag } from '@lib/features/interfaces'

export interface IAnalyticsFeatures extends IFeatureFlag {
    appStart: IFeatureFlag
    onboardingRoute: IFeatureFlag
    loginRoute: IFeatureFlag
    dashboardRoute: IFeatureFlag
    strongholdMigration: IFeatureFlag
}
