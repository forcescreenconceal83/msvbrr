// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Subject } from '../types'

export function getAddressFromSubject(subject: Subject): string {
    if (subject.type === 'account') {
        return subject.account.depositAddress
    } else {
        return subject.address
    }
}
