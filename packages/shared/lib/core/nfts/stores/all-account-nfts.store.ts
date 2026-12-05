// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { writable } from 'svelte/store'

import { INft } from '../interfaces'

export const allAccountNfts = writable<INft[][]>([])
