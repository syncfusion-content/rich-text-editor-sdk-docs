<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @beforeCommandExecute="onBeforeCommandExecute">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, fullScreenExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, fullScreenExtension];

const onBeforeCommandExecute = (args) => {
    if (args.command === 'enterFullScreen' && window.innerWidth < 600) {
        args.cancel = true;
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
