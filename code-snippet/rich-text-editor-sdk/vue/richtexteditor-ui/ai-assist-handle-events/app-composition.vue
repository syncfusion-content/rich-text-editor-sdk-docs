<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :aiAssistSettings="aiAssistSettings"
        :toolbarSettings="toolbarSettings"
        @beforeAIPromptSend="onBeforeAIPromptSend"
        @aiResponseError="onAIResponseError">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, aiAssistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const extensions = [basicExtension, aiAssistExtension];

const aiAssistSettings = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
};

const toolbarSettings = { items: ['AIAssist'] };

const onBeforeAIPromptSend = (args) => {
    console.log('Prompt sent: ' + args.prompt);
};

const onAIResponseError = (args) => {
    console.log('Response failed for prompt: ' + args.prompt);
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
