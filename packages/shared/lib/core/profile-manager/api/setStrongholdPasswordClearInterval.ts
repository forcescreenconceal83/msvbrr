// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'
import { profileManager } from '../stores'

export async function setStrongholdPasswordClearInterval(intervalInSeconds: number): Promise<void> {
    const manager = get(profileManager)
    await manager.setStrongholdPasswordClearInterval(intervalInSeconds * 1000)
}
