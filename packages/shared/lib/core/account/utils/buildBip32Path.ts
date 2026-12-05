// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function buildBip32Path(coinType: number, accountIndex: number): string {
    return `44'/${coinType}'/${accountIndex}'/0/0`
}
