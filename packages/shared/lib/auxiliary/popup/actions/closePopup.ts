// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { modifyPopupState } from '../helpers'

export function closePopup(forceClose: boolean = false): void {
    modifyPopupState(
        {
            active: false,
            id: null,
            hideClose: false,
            preventClose: false,
            fullScreen: false,
            props: null,
            overflow: false,
            relative: false,
        },
        forceClose
    )
}
