<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :aiAssistSettings="aiAssistSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, aiAssistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const extensions = [basicExtension, aiAssistExtension];

const models = [
    { id: 'fast', name: 'Fast', description: 'Quick answers for short edits' },
    { id: 'large', name: 'Large', description: 'Detailed answers for long documents' }
];

const aiAssistSettings = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    models: models,
    selectedModel: 'fast'
};

const toolbarSettings = { items: ['AIAssist'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
