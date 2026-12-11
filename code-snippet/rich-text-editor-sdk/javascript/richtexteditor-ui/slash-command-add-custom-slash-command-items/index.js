var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension],
    slashCommandSettings: {
        items: ['Paragraph', 'Heading 1', 'BulletList',
            { text: 'Signature', command: 'signature', iconCss: 'e-icons e-signature', type: 'Custom', description: 'Insert your signature' }
        ],
        itemSelect: function (args) {
            if (args.itemData.command === 'signature') {
                editor.commands().insertContent().content('<p>Best regards,<br>Alex</p>').apply();
            }
        }
    }
});
editor.appendTo('#editor');
