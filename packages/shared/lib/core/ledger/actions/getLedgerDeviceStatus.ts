// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'
import { getLedgerNanoStatus } from '@lib/core/profile-manager/api'
import { closePopup, popupState } from '@auxiliary/popup'
import { ledgerNanoStatus, updateLedgerNanoStatus } from '../stores'

export async function getLedgerDeviceStatus(
    onConnected = (): void => {},
    onDisconnected = (): void => {},
    onError = (): void => {}
): Promise<void> {
    try {
        const status = await getLedgerNanoStatus()
        updateLedgerNanoStatus(status)

        if (get(ledgerNanoStatus).connected) {
            const isLedgerNotConnectedPopupOpened = get(popupState).active && get(popupState).id === 'connectLedger'

            if (isLedgerNotConnectedPopupOpened) {
                closePopup()
            }

            onConnected()
        } else {
            onDisconnected()
        }
    } catch (err) {
        onError()
    }
}
