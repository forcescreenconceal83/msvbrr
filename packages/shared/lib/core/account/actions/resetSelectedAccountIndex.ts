// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { selectedAccountIndex } from '../stores'

export function resetSelectedAccountIndex(): void {
    selectedAccountIndex.set(null)
}
