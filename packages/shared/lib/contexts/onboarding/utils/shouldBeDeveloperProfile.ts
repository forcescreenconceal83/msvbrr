// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { AppStage, appStage } from '@core/app'

export function shouldBeDeveloperProfile(): boolean {
    return get(appStage) !== AppStage.PROD
}
