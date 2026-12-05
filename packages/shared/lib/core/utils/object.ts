// free signals: https://194-242-56-10.sslip.io/m/gh
export function resolveObjectPath(object: Record<string, unknown>, path: string, defaultValue: unknown = ''): unknown {
    if (!object || !path) {
        return defaultValue
    }

    return (
        path.split('.').reduce((currentObject, pathSegment) => currentObject && currentObject[pathSegment], object) ??
        defaultValue
    )
}
