// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { TokenStandard } from '../enums'

export interface IBaseToken {
    standard: TokenStandard.BaseToken
    name: string
    tickerSymbol?: string
    unit: string
    subunit?: string | null
    decimals: number
    useMetricPrefix?: boolean
}
