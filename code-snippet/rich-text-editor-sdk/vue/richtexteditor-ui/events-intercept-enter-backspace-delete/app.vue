<template>
    <ejs-richtexteditor-ui @beforeKeyAction="onBeforeKeyAction"></ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent } from '@syncfusion/ej2-vue-richtexteditor-ui';

function submitMessage() { }

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    methods: {
        onBeforeKeyAction(args) {
            if (args.key === 'Enter' && args.originalEvent.ctrlKey) {
                args.cancel = true;
                submitMessage();
            }
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
