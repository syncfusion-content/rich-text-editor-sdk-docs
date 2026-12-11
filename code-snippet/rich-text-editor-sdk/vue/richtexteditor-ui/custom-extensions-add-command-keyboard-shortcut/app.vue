<template>
    <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, editorDefineExtension, ExtensionDefinition, Command,
    ExtensionScope
} from '@syncfusion/ej2-vue-richtexteditor-ui';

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

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, editorDefineExtension(blockCounter)]
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
