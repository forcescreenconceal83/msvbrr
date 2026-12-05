// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { TimeUnit } from '../enums'

export const EXPIRATION_DATE_REGEX = new RegExp(`^(\\d+)(${Object.values(TimeUnit).join('|')})$`)
