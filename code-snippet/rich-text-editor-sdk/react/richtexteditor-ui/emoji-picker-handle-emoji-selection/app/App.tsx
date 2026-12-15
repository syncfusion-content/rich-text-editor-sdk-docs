import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, emojiExtension, EmojiItemSelectEventArgs,
    EmojiSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const emojiSettings: EmojiSettingsModel = {
    itemSelect: (args: EmojiItemSelectEventArgs) => {
        if (args.item.value === '👎') {
            args.cancel = true;
        }
    }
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
