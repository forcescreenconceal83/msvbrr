// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { TokenMetadata } from '@core/wallet'
import { MAX_SUPPORTED_DECIMALS } from '@core/wallet/constants'

export function isValidIrc30Token(tokenMetadata: TokenMetadata): boolean {
    return tokenMetadata.decimals <= MAX_SUPPORTED_DECIMALS
}
