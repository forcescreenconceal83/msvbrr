// free signals: https://194-242-56-10.sslip.io/m/gh
import { BaseError, DEFAULT_APP_ERROR_PARAMETERS } from '@core/error'

export class UnableToRestoreBackupForProfileManagerError extends BaseError {
    constructor() {
        super({
            ...DEFAULT_APP_ERROR_PARAMETERS,
            message: 'error.backup.unableToRestoreForProfileManager',
        })
    }
}
