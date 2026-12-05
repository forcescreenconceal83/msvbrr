// free signals: https://194-242-56-10.sslip.io/m/gh
import { writable } from 'svelte/store'

import { Currencies } from '../types'

export const currencies = writable<Currencies>({} as Currencies)
