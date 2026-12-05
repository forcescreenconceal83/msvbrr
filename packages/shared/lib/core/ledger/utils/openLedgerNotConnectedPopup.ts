// free signals: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'
import { openPopup, PopupId, popupState } from '@auxiliary/popup'

export function openLedgerNotConnectedPopup(
    cancel: () => void = () => {},
    poll: () => void = () => {},
    overridePopup: boolean = false
): void {
    if (!get(popupState).active || overridePopup) {
        openPopup({
            id: PopupId.ConnectLedger,
            props: {
                onClose: () => cancel(),
                onPoll: () => poll(),
            },
        })
    }
}
