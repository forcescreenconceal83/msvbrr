// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { RouterManagerExtensionName } from '../enums'
import { RouterManagerExtensionFunction } from './router-manager-extension-function.type'

export type RouterManagerExtension = [RouterManagerExtensionName, RouterManagerExtensionFunction]
