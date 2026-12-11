import * as React from 'react';
import { RichTextEditorUIComponent, ToolbarSettingsModel } from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    const editorRef = React.useRef<RichTextEditorUIComponent>(null);

    const toolbarSettings: ToolbarSettingsModel = {
        items: ['Bold', 'Italic', '|',
            { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
        ],
        itemClicked: (args) => {
            if (args.item && args.item.id && args.item.id.indexOf('insertSignature') > -1) {
                editorRef.current!.commands().insertContent().content('<p>Best regards,<br>The Support Team</p>').apply();
            }
        }
    };

    return (
        <RichTextEditorUIComponent ref={editorRef} toolbarSettings={toolbarSettings} />
    );
}

export default App;
