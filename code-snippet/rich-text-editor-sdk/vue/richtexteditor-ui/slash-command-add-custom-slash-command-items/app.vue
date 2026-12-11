<template>
    <ejs-richtexteditor-ui
        ref="editor"
        :extensions="extensions"
        :slashCommandSettings="slashCommandSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension],
            slashCommandSettings: {
                items: ['Paragraph', 'Heading 1', 'BulletList',
                    { text: 'Signature', command: 'signature', iconCss: 'e-icons e-signature', type: 'Custom', description: 'Insert your signature' }
                ],
                itemSelect: (args) => {
                    if (args.itemData.command === 'signature') {
                        this.$refs.editor.ej2Instances.commands().insertContent().content('<p>Best regards,<br>Alex</p>').apply();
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
