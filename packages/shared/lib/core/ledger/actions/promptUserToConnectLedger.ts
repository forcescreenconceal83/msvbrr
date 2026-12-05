// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { popupState } from '@auxiliary/popup'

import { openLedgerNotConnectedPopup } from '../utils'

import { getLedgerDeviceStatus } from './getLedgerDeviceStatus'
import { pollLedgerNanoStatus } from './pollLedgerNanoStatus'

export function promptUserToConnectLedger(
    onConnected = (): void => {},
    onCancel = (): void => {},
    overridePopup: boolean = false
): void {
    function onDisconnected(): void {
        if (!get(popupState).active || overridePopup) {
            openLedgerNotConnectedPopup(onCancel, () => pollLedgerNanoStatus(), overridePopup)
        }
    }

    void getLedgerDeviceStatus(onConnected, onDisconnected, onCancel)
}
