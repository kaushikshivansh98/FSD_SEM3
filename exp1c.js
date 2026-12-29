const fs = require('fs');

console.log('1. Start (synchronous)');

fs.readFile(__filename, () => {
  // inside an I/O callback the order below is always fixed
  setTimeout(() => console.log('6. setTimeout (timers phase)'), 0);
  setImmediate(() => console.log('5. setImmediate (check phase)'));
  process.nextTick(() => console.log('4. process.nextTick (before next phase)'));
});

process.nextTick(() => console.log('3. process.nextTick (after main script)'));

console.log('2. End (synchronous)');
