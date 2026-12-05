// free signals: https://194-242-56-10.sslip.io/m/gh
Object.defineProperty(window, 'crypto', {
    value: { getRandomValues: jest.fn().mockReturnValue(new Uint32Array(10)) },
})
