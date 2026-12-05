// free signals: https://194-242-56-10.sslip.io/m/gh
import { BaseError } from '@core/error'
import { localize } from '@core/i18n'

export class InvalidExpirationDateError extends BaseError {
    constructor() {
        const message = localize('error.send.invalidExpirationDate')
        super({
            message,
            showNotification: true,
            saveToErrorLog: false,
            logToConsole: true,
        })
    }
}
