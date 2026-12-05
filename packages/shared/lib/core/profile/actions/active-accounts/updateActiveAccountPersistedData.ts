// free signals: https://194-242-56-10.sslip.io/m/gh
import { selectedAccountIndex, updateSelectedAccount } from '@core/account/stores'
import { IPersistedAccountData } from '@core/account/interfaces'
import { updateAccountPersistedDataOnActiveProfile } from '@core/profile'
import { get } from 'svelte/store'

export function updateActiveAccountPersistedData(
    acccountIndex: number,
    partialAccountPersistedData: Partial<IPersistedAccountData>
): void {
    if (get(selectedAccountIndex) === acccountIndex) {
        updateSelectedAccount(partialAccountPersistedData)
    }
    updateAccountPersistedDataOnActiveProfile(acccountIndex, partialAccountPersistedData)
}
