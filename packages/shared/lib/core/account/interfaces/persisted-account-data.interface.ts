// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { AccountAddress, ParticipationEventId } from '@iota/sdk/out/types'

export interface IPersistedAccountData {
    name: string
    color: string
    hidden: boolean
    shouldRevote: boolean
    removedProposalIds?: ParticipationEventId[]
    knownAddresses: AccountAddress[]
}
