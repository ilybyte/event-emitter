type EventListener<T> = (eventData: T) => void

class EventEmitter<T> {
    private listeners: { eventName: string, callback: EventListener<T>}[]

    constructor() {
        this.listeners = []
    }

    on(eventName: string, callback: EventListener<T>) {
        this.listeners.push({ eventName, callback })
    }

    emit(eventName: string, eventData: T) {
        this.listeners.forEach((listener) => {
            if (listener.eventName === eventName) {
                listener.callback(eventData)
            }
        })
    }
}

export { EventEmitter }
