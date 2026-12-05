// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { allAccountNfts } from '../stores'
import { INft } from '../interfaces'

export function setAccountNftsInAllAccountNfts(accountIndex: number, accountNfts: INft[]): void {
    allAccountNfts.update((state) => {
        state[accountIndex] = accountNfts
        return state
    })
}
