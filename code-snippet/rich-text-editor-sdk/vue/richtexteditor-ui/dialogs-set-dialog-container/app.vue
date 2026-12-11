<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :dialogSettings="dialogSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension],
            dialogSettings: { target: 'body', modalMode: 'Modal', zIndex: 2000 }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
