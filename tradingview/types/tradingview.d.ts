// TypeScript declarations for Trafding Widget
declare global {
    interface Window {
        TradingView: {
            widget: new (config: object) => unknown
        }
    }
}

export {}