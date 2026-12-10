import { RichTextEditorUI, basicExtension, counterExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, counterExtension],
    counterSettings: {
        characters: { limit: 500, autoTrim: true },
        words: { limit: 100 }
    }
});
editor.appendTo('#editor');
