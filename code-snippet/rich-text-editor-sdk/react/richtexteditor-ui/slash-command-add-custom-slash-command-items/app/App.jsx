import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    const editorRef = React.useRef(null);

    const slashCommandSettings = {
        items: ['Paragraph', 'Heading 1', 'BulletList',
            { text: 'Signature', command: 'signature', iconCss: 'e-icons e-signature', type: 'Custom', description: 'Insert your signature' }
        ],
        itemSelect: (args) => {
            if (args.itemData.command === 'signature') {
                editorRef.current.commands().insertContent().content('<p>Best regards,<br>Alex</p>').apply();
            }
        }
    };

    return (
        <RichTextEditorUIComponent
            ref={editorRef}
            extensions={[standardExtension]}
            slashCommandSettings={slashCommandSettings}
        />
    );
}

export default App;
