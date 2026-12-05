// free signals: https://194-242-56-10.sslip.io/m/gh
import { get } from 'svelte/store'

import { IWalletApiEventSubscriptionConfiguration } from '../interfaces'
import { profileManager as _profileManager } from '../stores'

export function subscribeToWalletApiEvents(configuration: IWalletApiEventSubscriptionConfiguration): void {
    const { eventMap, profileManager } = configuration
    const manager = profileManager ?? get(_profileManager)
    Object.entries(eventMap).forEach(([event, callback]) => {
        const eventId = Number(event)
        void manager.listen([eventId], callback)
    })
}
