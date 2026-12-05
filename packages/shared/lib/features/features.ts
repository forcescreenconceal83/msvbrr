// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/* eslint-disable no-undef */
import { IFeatures } from './interfaces'

// @ts-expect-error: This value is replaced by Webpack DefinePlugin
const featuresObject: IFeatures = typeof features === 'string' ? JSON.parse(features) : features

export default featuresObject
