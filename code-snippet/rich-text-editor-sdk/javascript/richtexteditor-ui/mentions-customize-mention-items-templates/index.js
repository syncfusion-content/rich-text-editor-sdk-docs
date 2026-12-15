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
        itemTemplate: '<div class="mention-item"><span class="name">${name}</span><span class="email">${email}</span></div>',
        noRecordsTemplate: '<span>No matching team members</span>'
    }
});
editor.appendTo('#editor');
