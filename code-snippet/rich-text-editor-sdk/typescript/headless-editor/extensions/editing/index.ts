import {
    HeadlessEditor,
    basicExtensions,
    textAlignExtension,
    indentOutdentExtension,
    placeholderExtension,
    findReplaceExtension,
    counterExtension,
    formatPainterExtension,
    clearFormattingExtension,
    lineHeightExtension
} from '@syncfusion/ej2-headless-editor';
import type { CounterStorage } from '@syncfusion/ej2-headless-editor';
import { TextBox } from '@syncfusion/ej2-inputs';
import { ComboBox } from '@syncfusion/ej2-dropdowns';

const headlessEditor: HeadlessEditor = HeadlessEditor.create({
    extensions: [
        basicExtensions,
        textAlignExtension,
        indentOutdentExtension,
        placeholderExtension,
        findReplaceExtension,
        counterExtension,
        formatPainterExtension,
        clearFormattingExtension,
        lineHeightExtension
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

const container: HTMLElement | null = document.getElementById('headless-editor');

if (container) {
    headlessEditor.mount(container);
}

const toolbar: HTMLElement = document.getElementById('toolbar') as HTMLElement;
const status: HTMLElement = document.getElementById('status') as HTMLElement;

const findInput: TextBox = new TextBox({
    placeholder: 'Find',
    cssClass: 'e-outline',
    floatLabelType: 'Auto',
    input: (): void => {
        headlessEditor.commands.setSearchTerm(findInput.value);
    }
});
findInput.appendTo('#find-input');

const replaceInput: TextBox = new TextBox({
    placeholder: 'Replace with',
    cssClass: 'e-outline',
    floatLabelType: 'Auto'
});
replaceInput.appendTo('#replace-input');

const lineHeightBox: ComboBox = new ComboBox({
    dataSource: ['1', '1.5', '2'],
    placeholder: 'Line height',
    cssClass: 'e-outline',
    floatLabelType: 'Auto',
    popupHeight: '230px',
    change: (): void => {
        if (lineHeightBox.value) {
            headlessEditor.commands.setLineHeight({ lineHeight: lineHeightBox.value.toString() });
        } else {
            headlessEditor.commands.unsetLineHeight();
        }
    }
});
lineHeightBox.appendTo('#line-height');

// Keep the editor selection when a toolbar button is pressed.
toolbar.addEventListener('mousedown', (event: MouseEvent): void => {
    if ((event.target as HTMLElement).tagName === 'BUTTON') {
        event.preventDefault();
    }
});

document.getElementById('find-next')?.addEventListener('click', (): void => {
    headlessEditor.commands.findNext();
});
document.getElementById('find-previous')?.addEventListener('click', (): void => {
    headlessEditor.commands.findPrevious();
});
document.getElementById('replace')?.addEventListener('click', (): void => {
    headlessEditor.commands.replace(replaceInput.value);
});
document.getElementById('replace-all')?.addEventListener('click', (): void => {
    headlessEditor.commands.replaceAll(replaceInput.value);
});

document.getElementById('copy-format')?.addEventListener('click', (): void => {
    headlessEditor.commands.copyFormat();
});
document.getElementById('paste-format')?.addEventListener('click', (): void => {
    headlessEditor.commands.pasteFormat();
});
document.getElementById('clear-formatting')?.addEventListener('click', (): void => {
    headlessEditor.commands.clearFormatting();
});

function renderCounts(): void {
    const counter: CounterStorage = headlessEditor.storage.counter as CounterStorage;
    status.textContent = `${counter.words()} words, ${counter.characters()} characters`;
}

renderCounts();
headlessEditor.on('documentChanged', renderCounts);
