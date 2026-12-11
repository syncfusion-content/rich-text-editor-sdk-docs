<template>
    <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, editorDefineUIExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const wordCountBar = editorDefineUIExtension({
    name: 'wordCountBar',
    defaultOptions: { template: '<span>${words} words</span>' },
    create: (editor, context, options) => {
        const bar = document.createElement('div');
        editor.element.appendChild(bar);
        const count = () => ({ words: editor.getText().split(/\s+/).filter(Boolean).length });
        const view = context.renderTemplate(options.template, count(), bar);
        const update = () => view.update(count());
        editor.addEventListener('change', update);
        return {
            destroy: () => {
                editor.removeEventListener('change', update);
                view.destroy();
                bar.remove();
            }
        };
    }
});

const extensions = [basicExtension, wordCountBar];
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
