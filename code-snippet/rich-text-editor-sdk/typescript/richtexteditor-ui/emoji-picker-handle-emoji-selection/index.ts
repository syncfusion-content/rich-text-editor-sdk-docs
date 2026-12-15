import {
    RichTextEditorUI, basicExtension, emojiExtension, EmojiItemSelectEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, emojiExtension],
    emojiSettings: {
        itemSelect: (args: EmojiItemSelectEventArgs) => {
            if (args.item.value === '👎') {
                args.cancel = true;
            }
        }
    },
    toolbarSettings: { items: ['EmojiPicker'] }
});
editor.appendTo('#editor');
