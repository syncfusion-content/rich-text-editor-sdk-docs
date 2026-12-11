<template>
    <ejs-richtexteditor-ui
        ref="editor"
        :extensions="extensions"
        :slashCommandSettings="slashCommandSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import { ref } from 'vue';
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const editor = ref(null);

const extensions = [standardExtension];

const slashCommandSettings = {
    items: ['Paragraph', 'Heading 1', 'BulletList',
        { text: 'Signature', command: 'signature', iconCss: 'e-icons e-signature', type: 'Custom', description: 'Insert your signature' }
    ],
    itemSelect: (args) => {
        if (args.itemData.command === 'signature') {
            editor.value.ej2Instances.commands().insertContent().content('<p>Best regards,<br>Alex</p>').apply();
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
