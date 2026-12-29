const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}
const emitter = new MyEmitter();

emitter.on('greet', (name) => console.log(`Hello, ${name}! Welcome.`));
emitter.on('exit', (name) => console.log(`Goodbye, ${name}!`));

emitter.emit('greet', 'Tanya');
emitter.emit('exit', 'Tanya');
