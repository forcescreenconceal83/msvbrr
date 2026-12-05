// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { findActiveAccountWithAddress } from '@core/profile'
import { Subject } from '../types'
import { SubjectType } from '../enums'

export function getSubjectFromAddress(address: string): Subject {
    const account = findActiveAccountWithAddress(address)
    if (account) {
        return { type: SubjectType.Account, account: account }
    } else {
        return { type: SubjectType.Address, address }
    }
}
