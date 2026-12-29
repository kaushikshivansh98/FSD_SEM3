const EventEmitter = require('events');

class Element extends EventEmitter {
  constructor(id) { super(); this.id = id; }
  addEventListener(type, handler) { this.on(type, handler); }
  removeEventListener(type, handler) { this.off(type, handler); }
  dispatchEvent(type, data) { this.emit(type, { type, target: this.id, data }); }
}

const button = new Element('submitBtn');
const onClick = (e) => console.log(`${e.type} event on #${e.target}`);

button.addEventListener('click', onClick);
button.addEventListener('mouseover', (e) => console.log(`Mouse over #${e.target}`));
button.once('load', () => console.log('Element loaded (runs only once)'));

button.dispatchEvent('load');
button.dispatchEvent('load');
button.dispatchEvent('mouseover');
button.dispatchEvent('click');
button.removeEventListener('click', onClick);
button.dispatchEvent('click');
console.log('Click listeners left:', button.listenerCount('click'));
