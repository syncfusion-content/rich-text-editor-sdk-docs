<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :counterSettings="counterSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, counterExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, counterExtension],
            counterSettings: {
                characters: { limit: 500, autoTrim: true },
                words: { limit: 100 }
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
