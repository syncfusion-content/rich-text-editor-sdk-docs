var members = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.mentionExtension],
    mentionSettings: {
        dataSource: members,
        fields: { text: 'name', value: 'id' },
        mentionClick: function (args) {
            console.log("Show the profile card of ".concat(args.label, " (").concat(args.id, ")"));
        }
    }
});
editor.appendTo('#editor');
