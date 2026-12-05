// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { api } from '../api'

export async function verifyMnemonic(mnemonic: string): Promise<void> {
    return api.verifyMnemonic(mnemonic)
}
