// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface IPincodeManager {
    set(id: string, pin: string): Promise<void>
    remove(id: string): Promise<boolean>
    verify(id: string, pin: string): Promise<boolean>
}
