// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Platform } from '@core/app'
import { get } from 'svelte/store'
import { downloadingNftId, resetNftDownloadQueue } from '../stores'

export async function stopDownloadingNftMediaFromQueue(): Promise<void> {
    resetNftDownloadQueue()
    await Platform.cancelNftDownload(get(downloadingNftId))
    downloadingNftId.set(undefined)
}
