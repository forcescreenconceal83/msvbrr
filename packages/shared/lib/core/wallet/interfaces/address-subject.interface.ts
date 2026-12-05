// free signals: https://194-242-56-10.sslip.io/m/gh
import { SubjectType } from '../enums'

export interface IAddressSubject {
    type: SubjectType.Address
    address: string
}
