// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { BaseError } from '@core/error'
import { localize } from '@core/i18n'

export class InvalidAddressError extends BaseError {
    constructor() {
        const message = localize('error.send.invalidAddress')
        super({
            message,
            showNotification: false,
            saveToErrorLog: false,
            logToConsole: true,
        })
    }
}
