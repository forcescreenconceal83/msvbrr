// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { BaseError, DEFAULT_APP_ERROR_PARAMETERS } from '@core/error'

export class UnableToGetBoundAccountError extends BaseError {
    constructor() {
        super({
            message: 'error.account.cannotGetBoundAccount',
            ...DEFAULT_APP_ERROR_PARAMETERS,
        })
    }
}
