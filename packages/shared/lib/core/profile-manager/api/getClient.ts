// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Client } from '@iota/sdk/out/client'
import { api } from './api'
import { get } from 'svelte/store'
import { profileManager } from '../stores'

export function getClient(manager = profileManager): Promise<Client> {
    const { id } = get(manager)
    return api.getClient(id)
}
