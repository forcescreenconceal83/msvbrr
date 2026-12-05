// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { writable } from 'svelte/store'

export const selectedSendOptionIndex = writable<number>(0)

export function resetSendOptionIndex(): void {
    selectedSendOptionIndex.set(0)
}
