// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { IAccountState } from '@core/account'
import { SubjectType } from '../enums'

export interface IAccountSubject {
    type: SubjectType.Account
    account: IAccountState
}
