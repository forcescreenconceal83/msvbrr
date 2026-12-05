// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {
    AssetFilterUnit,
    DateFilterUnit,
    NumberFilterUnit,
    SelectionFilterUnit,
} from '@core/utils/interfaces/filter/filter-unit.interface'

export interface ActivityFilter {
    amount: NumberFilterUnit
    status: SelectionFilterUnit
    type: SelectionFilterUnit
    direction: SelectionFilterUnit
    internalExternal: SelectionFilterUnit
    asset: AssetFilterUnit
    date: DateFilterUnit
    showRejected: SelectionFilterUnit
    showHidden: SelectionFilterUnit
    showValueless: SelectionFilterUnit
}
