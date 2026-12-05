// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { CrashReporting, DeepLinks, Language, Notifications, Theme } from '.'
import { GeneralSettingsRoute } from '@core/router'

export const GENERAL_SETTINGS = [
    { component: Theme, childRoute: GeneralSettingsRoute.Theme },
    { component: Language, childRoute: GeneralSettingsRoute.Language },
    { component: Notifications, childRoute: GeneralSettingsRoute.Notifications },
    { component: DeepLinks, childRoute: GeneralSettingsRoute.DeepLinks },
    { component: CrashReporting, childRoute: GeneralSettingsRoute.CrashReporting },
]
