// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface IVestingOverview {
    accumulatedPayout: number
    remainingPayout: number
    totalRewards: number
    rewardsPerAddresses: IRewardsPerAddresses[]
}

export interface IRewardsPerAddresses {
    address: string
    amount: number
}
