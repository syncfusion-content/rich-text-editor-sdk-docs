import { RichTextEditorUI, basicExtension, emojiExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, emojiExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'EmojiPicker'] }
});
editor.appendTo('#editor');
