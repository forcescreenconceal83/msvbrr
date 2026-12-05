// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { IAccountState } from '@core/account'
import { ActivityAction, EMPTY_HEX_ID, IProcessedTransaction } from '@core/wallet'
import { Activity, type AliasActivity } from '@core/wallet/types'
import { generateSingleAliasActivity } from './generateSingleAliasActivity'
import { AliasOutput, OutputType } from '@iota/sdk/out/types'

export async function generateActivitiesFromAliasOutputs(
    processedTransaction: IProcessedTransaction,
    account: IAccountState
): Promise<Activity[]> {
    const outputs = processedTransaction.outputs
    const activities: AliasActivity[] = []

    const aliasOutputs = outputs.filter((output) => output.output.type === OutputType.Alias)
    for (const aliasOutput of aliasOutputs) {
        const output = aliasOutput.output as AliasOutput
        const activity = await generateSingleAliasActivity(account, {
            action: output.aliasId === EMPTY_HEX_ID ? ActivityAction.Mint : ActivityAction.Send,
            processedTransaction,
            wrappedOutput: aliasOutput,
        })
        activities.push(activity)
    }
    return activities
}
