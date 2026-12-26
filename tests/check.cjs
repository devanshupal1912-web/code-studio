const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'),'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const storage = new Map();
const events = {addEventListener(){}};
const context = vm.createContext({
  window:events, document:events, navigator:{}, matchMedia:()=>({matches:false,...events}),
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
  console, assert
});
// Skip the initial DOM mount. Exercise actual course data and HTML generators.
vm.runInContext(script.replace(/render\(\);\s*$/, ''),context);
vm.runInContext(`
for (course of ['python','cpp']) {
  loadCourse();
  assert.equal(current(), 1);
  assert.ok(lessons.length);
  let count = 0;
  for (const [i, item] of lessons.entries()) {
    selected = i + 1;
    assert.ok(item.title && item.code && item.quiz.length);
    assert.ok(lesson().includes(esc(item.title)));
    for (const [prompt, options, answer] of item.quiz) {
      assert.ok(prompt && Number.isInteger(answer) && options[answer]);
      assert.equal(new Set(options).size, options.length, prompt);
      count++;
    }
  }
  for (const view of [home, catalog, attendance, revision, teacher, settings]) {
    assert.ok(view().length > 20, view.name);
  }
  assert.ok(!state.done[1]);
  state.done[1] = today();
  save();
  loadCourse();
  assert.equal(state.done[1], today());
  assert.equal(current(), 2);
  console.log(course, lessons.length, 'lessons,', count, 'questions');
}
`, context);
