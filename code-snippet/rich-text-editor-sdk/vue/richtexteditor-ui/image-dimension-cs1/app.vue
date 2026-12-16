<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :imageSettings="imageSettings"
        :quickToolbarSettings="quickToolbarSettings"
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
                uploadUrl: 'https://api.example.com/upload',
                imageUrl: '/uploads/',
                dimension: {
                    width: '300px',
                    height: 'auto',
                    minWidth: '50px',
                    maxWidth: '1000px',
                    minHeight: '50px',
                    maxHeight: '800px'
                }
            },
            quickToolbarSettings: {
                image: ['AltText', 'Caption', '|', 'Align', 'Display', 'WrapText', '|', 'Dimension', 'Replace', 'Remove']
            },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'Image'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
