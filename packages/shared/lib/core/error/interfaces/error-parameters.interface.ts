// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * Describes the available parameters to use when
 * creating or throwing an error.
 */
export interface IErrorParameters {
    type?: string
    message: string
    localizationKey?: string
    localizeMessage?: boolean
    logToConsole?: boolean
    saveToErrorLog?: boolean
    showNotification?: boolean
    originalError?: Error | unknown
}
