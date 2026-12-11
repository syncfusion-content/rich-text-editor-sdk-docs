import {
    RichTextEditorUI, basicExtension, mentionExtension, MentionClickEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const members: { [key: string]: Object }[] = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, mentionExtension],
    mentionSettings: {
        dataSource: members,
        fields: { text: 'name', value: 'id' },
        mentionClick: (args: MentionClickEventArgs) => {
            console.log(`Show the profile card of ${args.label} (${args.id})`);
        }
    }
});
editor.appendTo('#editor');
