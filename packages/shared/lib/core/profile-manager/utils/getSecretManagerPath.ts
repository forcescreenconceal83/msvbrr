// free signals: https://194-242-56-10.sslip.io/m/gh
export function getSecretManagerPath(profileDirectory: string): string {
    return `${profileDirectory}/wallet.stronghold`
}
