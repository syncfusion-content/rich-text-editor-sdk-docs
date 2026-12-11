import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, emojiExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'EmojiPicker'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, emojiExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
