import { EventEmitter } from "./event-emitter.mts";

const eventEmitter = new EventEmitter()

eventEmitter.on('hello', (data) => {
    console.log(`hello ${data}`)
})

eventEmitter.emit('hello', 'world')
eventEmitter.emit('hello', 'John')
