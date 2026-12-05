// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseError } from '@core/error'
import { localize } from '@core/i18n'

export class InsufficientFundsForStorageDepositError extends BaseError {
    constructor() {
        super({
            message: localize('error.send.insufficientFundsStorageDeposit'),
            logToConsole: false,
        })
    }
}
