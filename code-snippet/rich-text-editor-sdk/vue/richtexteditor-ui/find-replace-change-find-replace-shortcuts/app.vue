<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :keyBindings="keyBindings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, findReplaceExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, findReplaceExtension],
            keyBindings: { find: 'ctrl+shift+f', replace: 'ctrl+shift+h' }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
