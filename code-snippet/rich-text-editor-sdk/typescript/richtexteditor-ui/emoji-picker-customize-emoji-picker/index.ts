import { RichTextEditorUI, basicExtension, emojiExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, emojiExtension],
    emojiSettings: {
        items: [
            { value: '👍', name: 'Thumbs up', keywords: ['approve', 'ok'], groupBy: 'Reactions' },
            { value: '❤️', name: 'Heart', keywords: ['love'], groupBy: 'Reactions' },
            { value: '✅', name: 'Done', keywords: ['check', 'complete'], groupBy: 'Status' }
        ],
        showRecent: false,
        popupWidth: '320px'
    },
    toolbarSettings: { items: ['EmojiPicker'] }
});
editor.appendTo('#editor');
