<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @beforeDialogOpen="onBeforeDialogOpen">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

const userCanUpload = false;

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension]
        };
    },
    methods: {
        onBeforeDialogOpen(args) {
            if (args.source === 'Image' && !userCanUpload) {
                args.cancel = true;
            }
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
