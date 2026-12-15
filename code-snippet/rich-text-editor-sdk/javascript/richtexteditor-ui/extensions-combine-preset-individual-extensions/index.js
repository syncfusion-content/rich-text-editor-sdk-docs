var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.backgroundColorExtension, ej.richtexteditorui.emojiExtension],
    toolbarSettings: {
        items: ['Bold', 'Italic', 'FontColor', 'BackgroundColor', '|', 'EmojiPicker']
    }
});
editor.appendTo('#editor');
