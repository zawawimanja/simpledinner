const { execSync } = require('child_process');
const diff = execSync('git diff app.js', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
console.log(diff.substring(0, 3000));
