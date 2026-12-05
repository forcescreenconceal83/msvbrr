// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { AppContext } from '@core/app'
import { AppRoute } from '@core/router'

export function getAppRouteForContext(context: AppContext): AppRoute {
    switch (context) {
        case AppContext.Dashboard:
            return AppRoute.Dashboard
        case AppContext.Login:
            return AppRoute.Login
        case AppContext.Onboarding:
            return AppRoute.Onboarding
        default:
            return undefined
    }
}
