<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :lineHeight="lineHeight"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, lineHeightExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, lineHeightExtension],
            lineHeight: {
                items: [
                    { text: 'Default', value: 'Default' },
                    { text: 'Single', value: '1' },
                    { text: 'Relaxed', value: '1.6' },
                    { text: 'Double', value: '2' }
                ]
            },
            toolbarSettings: { items: ['LineHeight'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
