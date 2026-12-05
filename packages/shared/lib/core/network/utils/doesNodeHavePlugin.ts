// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
enum NodePlugin {
    Participation = 'Participation',
    ProofOfWork = 'PoW',
}

export function doesNodeHavePlugin(plugin: NodePlugin): boolean {
    return Object.keys(NodePlugin).includes(plugin)
    // return get(networkStatus).nodePlugins.includes(plugin)
}
