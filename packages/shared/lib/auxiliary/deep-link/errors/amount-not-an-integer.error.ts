// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseError } from '@core/error'
import { localize } from '@core/i18n'

export class AmountNotAnIntegerError extends BaseError {
    constructor(amount: string) {
        const message = localize('notifications.deepLinkingRequest.invalidAmount', { values: { amount } })
        super({
            message,
            showNotification: true,
            saveToErrorLog: true,
            logToConsole: true,
        })
    }
}
