// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ILayer2AssetAllowance } from './layer2-asset-allowance.interface'

export interface ILayer2SmartContractCallData extends ILayer2AssetAllowance {
    senderContract: string
    targetContract: string
    contractFunction: string
    gasBudget: string
}
