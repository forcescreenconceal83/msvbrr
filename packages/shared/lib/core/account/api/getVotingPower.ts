// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getBalance } from '@core/account/api'

export async function getVotingPower(index?: number): Promise<string> {
    const balance = await getBalance(index)
    return balance.baseCoin.votingPower
}
