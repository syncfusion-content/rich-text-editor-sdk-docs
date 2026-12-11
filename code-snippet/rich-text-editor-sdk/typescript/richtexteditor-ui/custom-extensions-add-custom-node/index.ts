import { RichTextEditorUI, basicExtension, editorDefineExtension, NodeContent } from '@syncfusion/ej2-richtexteditor-ui';

const noteExtension = editorDefineExtension({
    name: 'note',
    priority: 10,
    nodes: () => [{ name: 'note', group: 'block', content: NodeContent.inline().zeroOrMore() }],
    domSpecs: () => ({ nodes: { note: { toDOM: () => ['div', { class: 'e-note' }, 0] } } })
});

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, noteExtension]
});
editor.appendTo('#editor');
