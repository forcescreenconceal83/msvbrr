// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { IRouterEvent } from './router-event.interface'

export interface IRouter {
    next(event?: IRouterEvent): void
    previous(): void

    reset?(): void

    hasHistory(): boolean
}
