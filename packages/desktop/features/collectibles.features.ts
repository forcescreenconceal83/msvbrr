// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ICollectiblesFeatures } from '@lib/features/interfaces'

const collectiblesFeatures: ICollectiblesFeatures = {
    enabled: true,
    useCaching: {
        enabled: true, // If this is set to false, `https://*` needs to be added to `img-src` and `media-src` in `public/index.html`
    },
}

export default collectiblesFeatures
