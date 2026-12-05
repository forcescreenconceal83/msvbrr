// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { appSettings } from '@core/app'
import { activeProfile } from '@core/profile'

export function formatCurrency(
    value: number | undefined,
    currency: string | undefined = undefined,
    grouped: boolean = false
): string {
    if (value === undefined || Number.isNaN(value)) {
        return ''
    }

    const appLanguage = get(appSettings).language

    if (!currency) {
        currency = get(activeProfile)?.settings?.marketCurrency
    }

    if (value < 1) {
        value = Number(value.toPrecision(2))
    } else {
        value = Number(value.toFixed(2))
    }

    const formatter = Intl.NumberFormat(appLanguage, {
        style: 'currency',
        currency: currency ?? 'USD',
        currencyDisplay: 'symbol',
        minimumFractionDigits: 2,
        maximumFractionDigits: 20,
        useGrouping: grouped,
    })

    return formatter.format(value)
}
