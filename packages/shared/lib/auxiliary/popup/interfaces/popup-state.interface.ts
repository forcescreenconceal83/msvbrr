// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { PopupId } from '../enums'
import { PopupProps } from '../types'

export interface IPopupState {
    active: boolean
    id: PopupId
    hideClose?: boolean
    preventClose?: boolean
    fullScreen?: boolean
    transition?: boolean
    props?: PopupProps
    overflow?: boolean
    relative?: boolean
}
