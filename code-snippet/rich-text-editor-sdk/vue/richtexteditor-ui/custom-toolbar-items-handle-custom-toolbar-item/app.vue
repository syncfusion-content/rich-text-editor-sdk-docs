<template>
    <ejs-richtexteditor-ui ref="editor" :toolbarSettings="toolbarSettings"></ejs-richtexteditor-ui>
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
            toolbarSettings: {
                items: ['Bold', 'Italic', '|',
                    { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
                ],
                itemClicked: (args) => {
                    if (args.item && args.item.id && args.item.id.indexOf('insertSignature') > -1) {
                        this.$refs.editor.ej2Instances.commands().insertContent().content('<p>Best regards,<br>The Support Team</p>').apply();
                    }
                }
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
