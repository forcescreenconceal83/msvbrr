// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { LedgerAppName } from '../enums'
import { ledgerNanoStatus } from '../stores'

export function isLedgerAppOpen(appName: LedgerAppName): boolean {
    return get(ledgerNanoStatus)?.app?.name === appName
}
