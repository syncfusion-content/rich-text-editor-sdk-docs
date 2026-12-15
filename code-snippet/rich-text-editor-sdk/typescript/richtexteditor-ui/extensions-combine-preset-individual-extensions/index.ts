import {
    RichTextEditorUI, basicExtension, fontColorExtension, backgroundColorExtension, emojiExtension
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontColorExtension, backgroundColorExtension, emojiExtension],
    toolbarSettings: {
        items: ['Bold', 'Italic', 'FontColor', 'BackgroundColor', '|', 'EmojiPicker']
    }
});
editor.appendTo('#editor');
