// free signals: https://194-242-56-10.sslip.io/m/gh
import { ExchangeRate } from '../enums'

export type ExchangeRates = {
    [key in ExchangeRate]: number
}
