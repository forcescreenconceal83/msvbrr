// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { IAuth } from './auth.interface'

export interface INode {
    url: string
    auth?: IAuth
    disabled?: boolean
}
