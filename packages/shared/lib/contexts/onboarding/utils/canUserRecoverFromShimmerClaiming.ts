// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { IShimmerClaimingAccount, ShimmerClaimingAccountState } from '@contexts/onboarding'

export function canUserRecoverFromShimmerClaiming(shimmerClaimingAccounts: IShimmerClaimingAccount[]): boolean {
    return shimmerClaimingAccounts?.every((shimmerClaimingAccount) => {
        const { state } = shimmerClaimingAccount
        return (
            state === ShimmerClaimingAccountState.UnclaimedWithoutRewards ||
            state === ShimmerClaimingAccountState.FullyClaimed
        )
    })
}
