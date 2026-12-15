import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, editorDefineExtension, ExtensionDefinition, Command,
    CommandContext, ExtensionScope
} from '@syncfusion/ej2-react-richtexteditor-ui';

const blockCounter: ExtensionDefinition = {
    name: 'blockCounter',
    commands: (): Command[] => [{
        name: 'countBlocks',
        canExecute: (context: CommandContext): boolean => !!context.document,
        execute: (context: CommandContext): void => {
            console.log('Count the blocks of the document here.');
        }
    }],
    keyboardShortcuts: function (this: ExtensionScope) {
        const scope: ExtensionScope = this;
        return {
            'Mod-Shift-y': (): boolean => {
                (scope.editor as any).execute('countBlocks');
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
