var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.emojiExtension],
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
