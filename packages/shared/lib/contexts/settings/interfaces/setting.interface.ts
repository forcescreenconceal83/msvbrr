// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface ISetting {
    component: unknown
    childRoute: string
    requiresLogin?: boolean
    requiresLedgerProfile?: boolean
    requiresSoftwareProfile?: boolean
    props?: Record<string, unknown>
}
