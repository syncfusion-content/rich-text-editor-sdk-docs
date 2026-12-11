<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :slashCommandSettings="slashCommandSettings">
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
            slashCommandSettings: {
                items: ['Paragraph', 'Heading 1', 'Heading 2', 'BulletList', 'NumberedList', 'Table', 'Image']
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
