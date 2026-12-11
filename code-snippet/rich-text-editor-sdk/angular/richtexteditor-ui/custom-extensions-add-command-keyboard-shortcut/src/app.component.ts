import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, editorDefineExtension, ExtensionDefinition, Command,
    CommandContext, ExtensionScope, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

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

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui [extensions]='extensions'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, editorDefineExtension(blockCounter)];
}
