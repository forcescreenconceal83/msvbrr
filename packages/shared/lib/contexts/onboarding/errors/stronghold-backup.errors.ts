// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseError } from '@core/error'
import { localize } from '@core/i18n'

export class UnsupportedBackupFileError extends BaseError {
    constructor() {
        super({
            message: localize('error.backup.invalid'),
            showNotification: true,
        })
    }
}

export class CannotRestoreWithMismatchedCoinTypeError extends BaseError {
    constructor(isClaiming: boolean = false) {
        super({
            message: isClaiming
                ? localize('notifications.restoreFromStrongholdBackup.wrongProtocolForClaiming')
                : localize('notifications.restoreFromStrongholdBackup.wrongProtocol'),
            localizeMessage: false,
        })
    }
}
