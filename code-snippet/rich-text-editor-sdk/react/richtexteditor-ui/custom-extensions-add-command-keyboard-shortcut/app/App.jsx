import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, editorDefineExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const blockCounter = {
    name: 'blockCounter',
    commands: () => [{
            name: 'countBlocks',
            canExecute: (context) => !!context.document,
            execute: (context) => {
                console.log('Count the blocks of the document here.');
            }
        }],
    keyboardShortcuts: function () {
        const scope = this;
        return {
            'Mod-Shift-y': () => {
                scope.editor.execute('countBlocks');
                return true;
            }
        };
    }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, editorDefineExtension(blockCounter)]}
        />
    );
}

export default App;
