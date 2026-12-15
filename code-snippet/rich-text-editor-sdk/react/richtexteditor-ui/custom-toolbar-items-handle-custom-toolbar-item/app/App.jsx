import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    const editorRef = React.useRef(null);

    const toolbarSettings = {
        items: ['Bold', 'Italic', '|',
            { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
        ],
        itemClicked: (args) => {
            if (args.item && args.item.id && args.item.id.indexOf('insertSignature') > -1) {
                editorRef.current.commands().insertContent().content('<p>Best regards,<br>The Support Team</p>').apply();
            }
        }
    };

    return (
        <RichTextEditorUIComponent ref={editorRef} toolbarSettings={toolbarSettings} />
    );
}

export default App;
