// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'
import type { ParticipationEventId, ParticipationEventWithNodes } from '@iota/sdk/out/types'
import { selectedAccount } from '@core/account/stores'

export function getVotingEvent(eventId: ParticipationEventId): Promise<ParticipationEventWithNodes> {
    const account = get(selectedAccount)
    return account.getParticipationEvent(eventId)
}
