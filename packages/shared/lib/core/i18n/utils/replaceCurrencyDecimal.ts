// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getDecimalSeparator } from './getDecimalSeparator'

export function replaceCurrencyDecimal(value: string, currency: string | undefined = undefined): string {
    return value.replace('.', getDecimalSeparator(currency))
}
