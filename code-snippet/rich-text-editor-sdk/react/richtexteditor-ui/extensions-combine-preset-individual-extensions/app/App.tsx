import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, fontColorExtension, backgroundColorExtension,
    emojiExtension, RichTextEditorUIModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const extensions: RichTextEditorUIModel['extensions'] = [basicExtension, fontColorExtension, backgroundColorExtension, emojiExtension];

const toolbarSettings: ToolbarSettingsModel = {
    items: ['Bold', 'Italic', 'FontColor', 'BackgroundColor', '|', 'EmojiPicker']
};

function App() {
    return (
        <RichTextEditorUIComponent extensions={extensions} toolbarSettings={toolbarSettings} />
    );
}

export default App;
