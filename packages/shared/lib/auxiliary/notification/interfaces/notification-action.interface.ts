// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { NotificationCallback } from '../types'

export interface INotificationAction {
    label: string
    isPrimary?: boolean
    callback?: NotificationCallback
}
