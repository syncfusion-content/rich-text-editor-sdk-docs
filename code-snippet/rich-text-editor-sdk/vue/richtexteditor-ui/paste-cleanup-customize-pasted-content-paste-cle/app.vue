<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @afterPasteCleanup="onAfterPasteCleanup">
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
            extensions: [basicExtension, pasteCleanupExtension]
        };
    },
    methods: {
        onAfterPasteCleanup(args) {
            console.log(`Pasted from ${args.pasteSource}`);
            args.value = args.value.replace(/Confidential/g, '');
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
