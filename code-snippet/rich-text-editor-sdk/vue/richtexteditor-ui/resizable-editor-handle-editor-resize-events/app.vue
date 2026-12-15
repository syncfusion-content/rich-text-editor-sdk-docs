<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @resizeStop="onResizeStop">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, resizeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, resizeExtension]
        };
    },
    methods: {
        onResizeStop(args) {
            localStorage.setItem('editorHeight', String(args.height));
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
