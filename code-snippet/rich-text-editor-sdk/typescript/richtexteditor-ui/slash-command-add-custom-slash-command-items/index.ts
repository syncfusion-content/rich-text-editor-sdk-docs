import { RichTextEditorUI, standardExtension, SlashCommandItemSelectArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    slashCommandSettings: {
        items: ['Paragraph', 'Heading 1', 'BulletList',
            { text: 'Signature', command: 'signature', iconCss: 'e-icons e-signature', type: 'Custom', description: 'Insert your signature' }
        ],
        itemSelect: (args: SlashCommandItemSelectArgs) => {
            if (args.itemData.command === 'signature') {
                editor.commands().insertContent().content('<p>Best regards,<br>Alex</p>').apply();
            }
        }
    }
});
editor.appendTo('#editor');
