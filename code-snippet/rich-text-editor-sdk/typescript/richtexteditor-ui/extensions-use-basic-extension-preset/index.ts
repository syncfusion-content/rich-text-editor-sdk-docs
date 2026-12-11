import { RichTextEditorUI, basicExtension } from '@syncfusion/ej2-richtexteditor-ui';

// Both editors load basicExtension.
const editorA: RichTextEditorUI = new RichTextEditorUI({});
editorA.appendTo('#editorA');

const editorB: RichTextEditorUI = new RichTextEditorUI({ extensions: [basicExtension] });
editorB.appendTo('#editorB');
