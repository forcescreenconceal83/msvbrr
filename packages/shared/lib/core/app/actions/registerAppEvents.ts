// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { registerAppUpdateEvents } from './registerAppUpdateEvents'
import { registerNftDownloadEvents } from './registerNftDownloadEvents'

/**
 * Registers all event handlers for the application.
 */
export function registerAppEvents(): void {
    registerAppUpdateEvents()
    registerNftDownloadEvents()
}
