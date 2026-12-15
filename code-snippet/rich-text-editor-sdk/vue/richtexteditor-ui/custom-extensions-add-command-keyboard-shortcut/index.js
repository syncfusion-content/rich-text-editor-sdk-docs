import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, editorDefineExtension, ExtensionDefinition, Command,
    ExtensionScope
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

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

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, editorDefineExtension(blockCounter)]
        };
    }
});
