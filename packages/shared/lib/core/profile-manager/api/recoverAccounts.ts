// free signals: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { IAccount } from '@core/account'

import { profileManager } from '../stores'
import { api } from '../api'
import { RecoverAccountsPayload } from '../interfaces'

export function recoverAccounts(
    recoverAccountsPayload: RecoverAccountsPayload,
    manager = profileManager
): Promise<IAccount[]> {
    const { id } = get(manager)
    return api.recoverAccounts(id, recoverAccountsPayload)
}
