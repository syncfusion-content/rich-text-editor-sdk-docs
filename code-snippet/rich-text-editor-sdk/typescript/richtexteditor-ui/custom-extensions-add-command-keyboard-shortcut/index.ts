import {
    RichTextEditorUI, basicExtension, editorDefineExtension,
    ExtensionDefinition, Command, CommandContext, ExtensionScope
} from '@syncfusion/ej2-richtexteditor-ui';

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

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, editorDefineExtension(blockCounter)]
});
editor.appendTo('#editor');
