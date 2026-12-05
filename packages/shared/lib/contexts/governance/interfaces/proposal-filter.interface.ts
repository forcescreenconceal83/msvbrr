// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { OrderFilterUnit, SelectionFilterUnit } from '@core/utils/interfaces/filter/filter-unit.interface'

export interface IProposalFilter {
    phase: SelectionFilterUnit
    type: SelectionFilterUnit
    participated: SelectionFilterUnit
    order: OrderFilterUnit
}
