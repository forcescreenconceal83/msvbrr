// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { BaseError } from '@core/error'

export class OnboardingProfileManagerAlreadyInitializedError extends BaseError {
    constructor() {
        super({
            message: 'The profile manager was already initialized.',
            logToConsole: true,
        })
    }
}
