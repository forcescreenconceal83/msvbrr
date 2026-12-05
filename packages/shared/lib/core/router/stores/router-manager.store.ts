// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { writable } from 'svelte/store'

import { IRouterManager } from '../interfaces'

export const routerManager = writable<IRouterManager>(null)
