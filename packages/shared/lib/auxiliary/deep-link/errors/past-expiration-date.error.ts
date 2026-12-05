// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { BaseError } from '@core/error'
import { localize } from '@core/i18n'

export class PastExpirationDateError extends BaseError {
    constructor() {
        const message = localize('error.send.pastExpirationDate')
        super({
            message,
            showNotification: true,
            saveToErrorLog: false,
            logToConsole: true,
        })
    }
}
