// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'
import { registeredProposalsForSelectedAccount } from '../stores'

export function isProposalAlreadyAddedForSelectedAccount(proposalId: string): boolean {
    return !!get(registeredProposalsForSelectedAccount)?.[proposalId]
}
