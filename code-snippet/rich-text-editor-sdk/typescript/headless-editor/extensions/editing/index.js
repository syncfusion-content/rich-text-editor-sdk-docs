var headlessEditor = new ej.headlesseditor.HeadlessEditor.create({
    extensions: [
        ej.headlesseditor.basicExtensions,
        ej.headlesseditor.textAlignExtension,
        ej.headlesseditor.indentOutdentExtension,
        ej.headlesseditor.placeholderExtension,
        ej.headlesseditor.findReplaceExtension,
        ej.headlesseditor.counterExtension,
        ej.headlesseditor.formatPainterExtension,
        ej.headlesseditor.clearFormattingExtension,
        ej.headlesseditor.lineHeightExtension
    ],
    enableTabKey: true,
    contentFormat: 'html',
    content: '<h2>Editing extensions</h2>' +
        '<p>Search for the word <strong>editor</strong> to try find and replace. ' +
        'The editor highlights each match.</p>' +
        '<p>Select this <em>formatted</em> text, choose <strong>Copy format</strong>, ' +
        'then select another paragraph and choose <strong>Paste format</strong>.</p>' +
        '<p>Choose a line height, or clear the formatting on a selection.</p>'
});

var container = document.getElementById('headless-editor');

if (container) {
    headlessEditor.mount(container);
}

var toolbar = document.getElementById('toolbar');
var status = document.getElementById('status');

var findInput = new ej.inputs.TextBox({
    placeholder: 'Find',
    cssClass: 'e-outline',
    floatLabelType: 'Auto',
    input: function () {
        headlessEditor.commands.setSearchTerm(findInput.value);
    }
});
findInput.appendTo('#find-input');

var replaceInput = new ej.inputs.TextBox({
    placeholder: 'Replace with',
    cssClass: 'e-outline',
    floatLabelType: 'Auto'
});
replaceInput.appendTo('#replace-input');

var lineHeightBox = new ej.dropdowns.ComboBox({
    dataSource: ['1', '1.5', '2'],
    placeholder: 'Line height',
    cssClass: 'e-outline',
    floatLabelType: 'Auto',
    popupHeight: '230px',
    change: function () {
        if (lineHeightBox.value) {
            headlessEditor.commands.setLineHeight({ lineHeight: lineHeightBox.value.toString() });
        } else {
            headlessEditor.commands.unsetLineHeight();
        }
    }
});
lineHeightBox.appendTo('#line-height');

// Keep the editor selection when a toolbar button is pressed.
toolbar.addEventListener('mousedown', function (event) {
    if (event.target.tagName === 'BUTTON') {
        event.preventDefault();
    }
});

document.getElementById('find-next').addEventListener('click', function () {
    headlessEditor.commands.findNext();
});
document.getElementById('find-previous').addEventListener('click', function () {
    headlessEditor.commands.findPrevious();
});
document.getElementById('replace').addEventListener('click', function () {
    headlessEditor.commands.replace(replaceInput.value);
});
document.getElementById('replace-all').addEventListener('click', function () {
    headlessEditor.commands.replaceAll(replaceInput.value);
});

document.getElementById('copy-format').addEventListener('click', function () {
    headlessEditor.commands.copyFormat();
});
document.getElementById('paste-format').addEventListener('click', function () {
    headlessEditor.commands.pasteFormat();
});
document.getElementById('clear-formatting').addEventListener('click', function () {
    headlessEditor.commands.clearFormatting();
});

function renderCounts() {
    var counter = headlessEditor.storage.counter;
    status.textContent = counter.words() + ' words, ' + counter.characters() + ' characters';
}

renderCounts();
headlessEditor.on('documentChanged', renderCounts);
