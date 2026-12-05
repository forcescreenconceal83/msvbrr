// free signals: https://194-242-56-10.sslip.io/m/gh
const { ipcRenderer } = require('electron')

/** Deep link manager  */
// Runs in renderer process
const DeepLinkManager = {
    checkDeepLinkRequestExists: () => {
        ipcRenderer.send('check-deep-link-request-exists')
    },
    clearDeepLinkRequest: () => {
        ipcRenderer.send('clear-deep-link-request')
    },
}

module.exports = DeepLinkManager
