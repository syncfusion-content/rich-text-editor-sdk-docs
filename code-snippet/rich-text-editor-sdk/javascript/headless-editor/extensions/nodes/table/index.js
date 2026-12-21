var output = document.getElementById('output');

function showOutput(value) {
    if (output) {
        output.textContent = value;
    }
}

var editor = ej.headlesseditor.HeadlessEditor.create({
    extensions: [
        ej.headlesseditor.basicExtensions,
        ej.headlesseditor.indentOutdentExtension,
        ej.headlesseditor.taskListExtension,
        ej.headlesseditor.tableExtension.configure({
            resize: true,
            enableGrippers: true,
            enableQuickInsert: true,
            withHeaderRow: true,
            freezeRowMode: 'pushOff',
            showRowNumbers: true,
            gripperSelect: function (args) {
                showOutput('Gripper select: ' + args.gripper + ' (' + (args.selected ? 'selected' : 'cleared') + ')');
            }
        })
    ],
    content: '<h2>Table</h2><p></p>'
});

var container = document.getElementById('headless-editor');

if (container) {
    editor.mount(container);
}

/* Create a table. withHeaderRow makes the first row a header row. */

function insertTable(rows) {
    editor.commands.insertTable({ rows: rows, columns: 3 });
}

insertTable(15);

var insertTableButton = document.getElementById('insert-table');

if (insertTableButton) {
    insertTableButton.addEventListener('click', function () {
        insertTable(5);
    });
}

/* Change a single table. The buttons keep the cursor inside the table. */

var toggleHeaderRowButton = document.getElementById('toggle-header-row');

if (toggleHeaderRowButton) {
    toggleHeaderRowButton.addEventListener('click', function () {
        editor.commands.toggleHeaderRow({ target: 'first' });
    });
}

var toggleRowNumbersButton = document.getElementById('toggle-row-numbers');

if (toggleRowNumbersButton) {
    toggleRowNumbersButton.addEventListener('click', function () {
        editor.commands.toggleRowNumbers();
    });
}

var freezeMode = 'pushOff';

var toggleFreezeButton = document.getElementById('toggle-freeze');

if (toggleFreezeButton) {
    toggleFreezeButton.addEventListener('click', function () {
        freezeMode = freezeMode === 'pushOff' ? 'none' : 'pushOff';
        editor.commands.setFreezeRowMode({ freezeMode: freezeMode });
        showOutput('Freeze rows: ' + freezeMode);
    });
}

document.querySelectorAll('.button-group button').forEach(function (button) {
    button.addEventListener('mousedown', function (event) {
        event.preventDefault();
    });
});
