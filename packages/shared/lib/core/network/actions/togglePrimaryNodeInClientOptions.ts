// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { INode, updateClientOptions } from '@core/network'
import { activeProfile } from '@core/profile'
import { get } from 'svelte/store'

export async function togglePrimaryNodeInClientOptions(node: INode): Promise<void> {
    const clientOptions = get(activeProfile)?.clientOptions
    const newPrimaryNode = node.url === clientOptions?.primaryNode?.url ? null : node
    await updateClientOptions({ primaryNode: newPrimaryNode })
}
