// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ProposalStatus } from '../enums'

export function isProposalActive(status: string): boolean {
    switch (status) {
        case ProposalStatus.Holding:
            return true
        case ProposalStatus.Commencing:
        case ProposalStatus.Upcoming:
        case ProposalStatus.Ended:
            return false
    }
}
