// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { BigInteger } from 'big-integer'

export interface ILayer2Parameters {
    networkAddress: string
    senderAddress: string
    gasBudget?: BigInteger
}
