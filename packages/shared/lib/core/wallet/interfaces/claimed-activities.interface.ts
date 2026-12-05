// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export interface IClaimedActivitiesPerProfile {
    [profileId: string]: {
        [accountIndex: string]: {
            [transactionId: string]: IClaimedActivities
        }
    }
}

export interface IClaimedActivities {
    id: string
    claimingTransactionId: string
    claimedTimestamp: number
}
