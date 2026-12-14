// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function validDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [year, month, day] = text.split('-').map(Number);
  if (year < 1) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function add(args) {
  const hanIndex = args.indexOf('--han');
  let titleArgs = args;
  let due;
  if (hanIndex >= 0) {
    if (hanIndex !== args.length - 2) {
      if (hanIndex === args.length - 1) fail('Thiếu giá trị sau --han.');
      fail('Cách dùng: node todo.js add "<tên việc>" --han <YYYY-MM-DD>');
    }
    titleArgs = args.slice(0, hanIndex);
    due = args[hanIndex + 1];
    if (!validDate(due)) fail(`Ngày không hợp lệ: "${due}".`);
  }
  const title = titleArgs.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}${due ? ` (hạn ${due})` : ''}`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    const due = t.due ? ` (hạn ${t.due})` : '';
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${due}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function homNay() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function due(args) {
  if (args.length > 1) fail('Cách dùng: node todo.js due [<YYYY-MM-DD>]');
  const text = args[0] || homNay();
  if (!validDate(text)) fail(`Ngày không hợp lệ: "${text}".`);
  const data = load();
  const tasks = data.tasks
    .filter(t => !t.done && t.due && t.due <= text)
    .sort((a, b) => a.due.localeCompare(b.due) || a.id - b.id);
  if (tasks.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }
  for (const t of tasks) {
    const quaHan = t.due < text ? ', quá hạn' : '';
    console.log(`#${t.id} [ ] ${t.title} (hạn ${t.due}${quaHan})`);
  }
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số> | due [<ngày>]');
}
commands[command](args);
