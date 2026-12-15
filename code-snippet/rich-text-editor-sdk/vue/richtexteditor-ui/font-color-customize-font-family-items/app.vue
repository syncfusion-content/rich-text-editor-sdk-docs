<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :fontFamily="fontFamily"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, fontFamilyExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, fontFamilyExtension],
            fontFamily: {
                width: '160px',
                items: [
                    { text: 'Default', value: 'Default' },
                    { text: 'Segoe UI', value: 'Segoe UI' },
                    { text: 'Roboto', value: 'Roboto' },
                    { text: 'Georgia', value: 'Georgia' }
                ]
            },
            toolbarSettings: { items: ['FontName'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
