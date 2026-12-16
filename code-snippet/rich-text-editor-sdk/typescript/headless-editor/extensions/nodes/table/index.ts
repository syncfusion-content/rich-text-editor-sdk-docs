import {
    HeadlessEditor,
    basicExtensions,
    tableExtension,
    indentOutdentExtension
} from '@syncfusion/ej2-headless-editor';

const output = document.getElementById('output');

function showOutput(value: string): void {
    if (output) {
        output.textContent = value;
    }
}

const editor = HeadlessEditor.create({
    extensions: [
        basicExtensions,
        indentOutdentExtension,
        tableExtension.configure({
            resize: true,
            enableGrippers: true,
            enableQuickInsert: true,
            withHeaderRow: true,
            freezeRowMode: 'pushOff',
            showRowNumbers: true,
            gripperSelect: (args) => {
                showOutput(`Gripper select: ${args.gripper} (${args.selected ? 'selected' : 'cleared'})`);
            }
        })
    ],
    content: '<h2>Table</h2><p></p>'
});

const container = document.getElementById('headless-editor');

if (container) {
    editor.mount(container);
}

/* Create a table. withHeaderRow makes the first row a header row. */

const insertTable = (rows: number): void => {
    editor.commands.insertTable({ rows, columns: 3 });
};

insertTable(15);

const insertTableButton = document.getElementById('insert-table');

if (insertTableButton) {
    insertTableButton.addEventListener('click', () => insertTable(5));
}

/* Change a single table. The buttons keep the cursor inside the table. */

const toggleHeaderRowButton = document.getElementById('toggle-header-row');

if (toggleHeaderRowButton) {
    toggleHeaderRowButton.addEventListener('click', () => {
        editor.commands.toggleHeaderRow({ target: 'first' });
    });
}

const toggleRowNumbersButton = document.getElementById('toggle-row-numbers');

if (toggleRowNumbersButton) {
    toggleRowNumbersButton.addEventListener('click', () => {
        editor.commands.toggleRowNumbers();
    });
}

let freezeMode: 'pushOff' | 'none' = 'pushOff';

const toggleFreezeButton = document.getElementById('toggle-freeze');

if (toggleFreezeButton) {
    toggleFreezeButton.addEventListener('click', () => {
        freezeMode = freezeMode === 'pushOff' ? 'none' : 'pushOff';
        editor.commands.setFreezeRowMode({ freezeMode });
        showOutput(`Freeze rows: ${freezeMode}`);
    });
}

document.querySelectorAll('.button-group button').forEach((button) => {
    button.addEventListener('mousedown', (event) => event.preventDefault());
});
