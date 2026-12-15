<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :pasteCleanupSettings="pasteCleanupSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, pasteCleanupExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, pasteCleanupExtension],
            pasteCleanupSettings: {
                deniedTags: ['iframe', 'object', 'form'],
                deniedAttrs: ['class', 'id', 'title']
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
