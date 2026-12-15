import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, mentionExtension, MentionClickEventArgs,
    MentionSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const members: { [key: string]: Object }[] = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

const mentionSettings: MentionSettingsModel = {
    dataSource: members,
    fields: { text: 'name', value: 'id' },
    mentionClick: (args: MentionClickEventArgs) => {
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
