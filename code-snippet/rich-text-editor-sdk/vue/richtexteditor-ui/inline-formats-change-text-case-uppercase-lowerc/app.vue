<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, toUpperCaseExtension, toLowerCaseExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, toUpperCaseExtension, toLowerCaseExtension],
            toolbarSettings: { items: ['UpperCase', 'LowerCase'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
