var editor = new ej.richtexteditorui.RichTextEditorUI({
    toolbarSettings: {
        items: ['Bold', 'Italic', '|',
            { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
        ],
        itemClicked: function (args) {
            if (args.item && args.item.id && args.item.id.indexOf('insertSignature') > -1) {
                editor.commands().insertContent().content('<p>Best regards,<br>The Support Team</p>').apply();
            }
        }
    }
});
editor.appendTo('#editor');
