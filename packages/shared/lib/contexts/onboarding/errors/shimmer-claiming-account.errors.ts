// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseError, DEFAULT_APP_ERROR_PARAMETERS } from '@core/error'

export class CannotInitialiseShimmerClaimingAccountError extends BaseError {
    constructor() {
        super({
            message: 'error.shimmerClaiming.cannotInitialiseAccount',
            ...DEFAULT_APP_ERROR_PARAMETERS,
        })
    }
}

export class MissingShimmerClaimingAccountError extends BaseError {
    constructor() {
        super({
            message: 'error.shimmerClaiming.missingAccount',
            ...DEFAULT_APP_ERROR_PARAMETERS,
        })
    }
}
