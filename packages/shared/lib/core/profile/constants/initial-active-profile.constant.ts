// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { writable } from 'svelte/store'
import { IProfile } from '../interfaces'

export const INITIAL_ACTIVE_PROFILE: Partial<IProfile> = {
    hasLoadedAccounts: writable<boolean>(false),
    isStrongholdLocked: writable<boolean>(true),
    shouldOpenProfileModal: writable<boolean>(false),
    loggedIn: writable<boolean>(false),
    lastActiveAt: writable<Date>(new Date()),
    internalTransfersInProgress: writable<{
        [key: string]: {
            from: string
            to: string
        }
    }>({}),
    showHiddenAccounts: false,
}
