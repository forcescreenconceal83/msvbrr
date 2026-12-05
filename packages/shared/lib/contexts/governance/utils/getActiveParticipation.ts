// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'
import type { TrackedParticipationOverview } from '@iota/sdk/out/types'
import { participationOverviewForSelectedAccount } from '../stores/participation-overviews.store'

export function getActiveParticipation(proposalId: string): TrackedParticipationOverview {
    const overview = get(participationOverviewForSelectedAccount)
    const participationsForProposal: TrackedParticipationOverview[] = Object.values(
        overview?.participations?.[proposalId] ?? {}
    )
    return participationsForProposal.find((participation) => participation?.endMilestoneIndex === 0)
}
