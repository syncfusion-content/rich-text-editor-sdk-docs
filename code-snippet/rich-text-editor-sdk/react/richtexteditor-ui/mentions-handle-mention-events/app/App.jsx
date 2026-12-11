import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, mentionExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const members = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

const mentionSettings = {
    dataSource: members,
    fields: { text: 'name', value: 'id' },
    mentionClick: (args) => {
        console.log(`Show the profile card of ${args.label} (${args.id})`);
    }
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
