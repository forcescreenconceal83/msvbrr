// free signals: https://194-242-56-10.sslip.io/m/gh
import { Platform } from '../classes'

/**
 * Initializes the installation of an application update.
 */
export function installAppUpdate(): void {
    void Platform.installAppUpdate()
}
