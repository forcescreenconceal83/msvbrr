// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { MarketCurrency } from '@core/market'

export interface IProfileSettings {
    marketCurrency: MarketCurrency
    lockScreenTimeoutInMinutes: number
    strongholdPasswordTimeoutInMinutes: number
    maxMediaSizeInMegaBytes: number
    maxMediaDownloadTimeInSeconds: number
    hideNetworkStatistics: boolean
}
