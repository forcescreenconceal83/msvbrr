// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { STRONGHOLD_REGEX } from '../constants'
import { UnsupportedBackupFileError } from '../errors'

export function validateBackupFile(filename: string): void {
    if (!STRONGHOLD_REGEX.test(filename)) {
        throw new UnsupportedBackupFileError()
    }
}
