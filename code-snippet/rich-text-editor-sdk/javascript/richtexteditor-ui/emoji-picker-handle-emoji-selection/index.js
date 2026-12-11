var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.emojiExtension],
    emojiSettings: {
        itemSelect: function (args) {
            if (args.item.value === '👎') {
                args.cancel = true;
            }
        }
    },
    toolbarSettings: { items: ['EmojiPicker'] }
});
editor.appendTo('#editor');
