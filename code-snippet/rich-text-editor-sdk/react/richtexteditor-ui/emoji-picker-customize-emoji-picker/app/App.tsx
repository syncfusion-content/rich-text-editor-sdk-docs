import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, emojiExtension, EmojiSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const emojiSettings: EmojiSettingsModel = {
    items: [
        { value: '👍', name: 'Thumbs up', keywords: ['approve', 'ok'], groupBy: 'Reactions' },
        { value: '❤️', name: 'Heart', keywords: ['love'], groupBy: 'Reactions' },
        { value: '✅', name: 'Done', keywords: ['check', 'complete'], groupBy: 'Status' }
    ],
    showRecent: false,
    popupWidth: '320px'
};

const toolbarSettings: ToolbarSettingsModel = { items: ['EmojiPicker'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, emojiExtension]}
            emojiSettings={emojiSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
