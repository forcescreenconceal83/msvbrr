// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Transaction } from '@iota/sdk/out/types'

import type { IAccountState } from '@core/account/interfaces'
import { addActivitiesToAccountActivitiesInAllAccountActivities } from '../stores'

import { generateActivities, preprocessOutgoingTransaction } from '.'

// We pass the account as a parameter,
// because logging out while transaction is pending,
// clears the the selectedAccount store at this point.
export async function processAndAddToActivities(transaction: Transaction, account: IAccountState): Promise<void> {
    const preprocessedTransaction = await preprocessOutgoingTransaction(transaction, account)
    const activities = await generateActivities(preprocessedTransaction, account)
    addActivitiesToAccountActivitiesInAllAccountActivities(account.index, activities)
}
