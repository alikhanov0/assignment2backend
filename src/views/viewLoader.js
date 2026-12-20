const fs = require('node:fs/promises');
const path = require('node:path');

async function loadView(name) {
  const filePath = path.join(__dirname, name);
  return fs.readFile(filePath, 'utf8');
}

module.exports = { loadView };
