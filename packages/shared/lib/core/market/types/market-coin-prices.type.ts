// free signals: https://194-242-56-10.sslip.io/m/gh
import { MarketCoinId } from '../enums'
import { MarketPrices } from './market-prices.type'

export type MarketCoinPrices = { [key in MarketCoinId]?: MarketPrices }
