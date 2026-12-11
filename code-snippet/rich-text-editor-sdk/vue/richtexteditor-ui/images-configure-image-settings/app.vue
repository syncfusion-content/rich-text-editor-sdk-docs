<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :imageSettings="imageSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, imageExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, imageExtension],
            imageSettings: {
                allowedTypes: ['.png', '.jpg'],
                maxFileSize: 5000000,
                saveFormat: 'Base64',
                display: 'break',
                dimension: { width: 600, height: 'auto', maxWidth: 800 }
            },
            toolbarSettings: { items: ['Image'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
