import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, emojiExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'EmojiPicker'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, emojiExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
