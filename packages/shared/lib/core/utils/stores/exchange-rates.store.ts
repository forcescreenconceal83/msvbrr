// free signals: https://194-242-56-10.sslip.io/m/gh
import { writable } from 'svelte/store'

import { DEFAULT_EXCHANGE_RATES } from '../constants'
import { ExchangeRates } from '../types'

export const exchangeRates = writable<ExchangeRates>(DEFAULT_EXCHANGE_RATES)
