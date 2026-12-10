<template>
    <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, slashCommandExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, slashCommandExtension]
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
