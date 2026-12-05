// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { INotificationData } from '../interfaces'

import { showNotification } from './showNotification'

export function showAppNotification(notificationData: INotificationData): string {
    return showNotification(notificationData, false)
}
