import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, emojiExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const emojiSettings = {
    itemSelect: (args) => {
        if (args.item.value === '👎') {
            args.cancel = true;
        }
    }
};

const toolbarSettings = { items: ['EmojiPicker'] };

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
