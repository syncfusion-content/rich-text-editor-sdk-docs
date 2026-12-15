<template>
    <ejs-richtexteditor-ui
        :linkSettings="linkSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            linkSettings: {
                defaultTarget: '_self',
                linkOnPaste: false,
                allowedProtocols: ['https', 'mailto']
            },
            toolbarSettings: { items: ['Link'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
