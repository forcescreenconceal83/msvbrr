// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Writable } from 'svelte/store'
import { IPersistedProfile } from './persisted-profile.interface'

export interface IProfile extends IPersistedProfile {
    hasLoadedAccounts: Writable<boolean>
    isStrongholdLocked: Writable<boolean>
    shouldOpenProfileModal: Writable<boolean>
    internalTransfersInProgress: Writable<{
        [key: string]: {
            from: string
            to: string
        }
    }>
    loggedIn: Writable<boolean>
    lastActiveAt: Writable<Date>
    showHiddenAccounts: boolean
}
