var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.emojiExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'EmojiPicker'] }
});
editor.appendTo('#editor');
