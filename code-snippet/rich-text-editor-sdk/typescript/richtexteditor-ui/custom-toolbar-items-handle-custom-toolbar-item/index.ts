import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: {
        items: ['Bold', 'Italic', '|',
            { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
        ],
        itemClicked: (args) => {
            if (args.item && args.item.id && args.item.id.indexOf('insertSignature') > -1) {
                editor.commands().insertContent().content('<p>Best regards,<br>The Support Team</p>').apply();
            }
        }
    }
});
editor.appendTo('#editor');
