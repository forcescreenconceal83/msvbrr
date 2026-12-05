// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { DownloadErrorType, DownloadWarningType } from '../enums'

export interface NftDownloadMetadata {
    isLoaded: boolean
    error?: {
        type: DownloadErrorType
        message?: string
    }
    warning?: {
        type: DownloadWarningType
        message?: string
    }
}
