// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { SubjectType } from '../enums'
import { Subject } from '../types'

export function isSubjectInternal(subject: Subject | undefined): boolean {
    return subject?.type === SubjectType.Account
}
