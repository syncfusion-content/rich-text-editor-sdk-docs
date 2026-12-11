import { RichTextEditorUI, basicExtension, fontColorExtension, backgroundColorExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontColorExtension, backgroundColorExtension],
    toolbarSettings: { items: ['FontColor', 'BackgroundColor'] }
});
editor.appendTo('#editor');
