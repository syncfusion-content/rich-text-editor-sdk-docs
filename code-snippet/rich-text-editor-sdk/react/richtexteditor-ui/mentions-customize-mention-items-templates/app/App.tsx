import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, mentionExtension, MentionSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const members: { [key: string]: Object }[] = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

const mentionSettings: MentionSettingsModel = {
    dataSource: members,
    fields: { text: 'name', value: 'id' },
    itemTemplate: '<div class="mention-item"><span class="name">${name}</span><span class="email">${email}</span></div>',
    noRecordsTemplate: '<span>No matching team members</span>'
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, mentionExtension]}
            mentionSettings={mentionSettings}
        />
    );
}

export default App;
