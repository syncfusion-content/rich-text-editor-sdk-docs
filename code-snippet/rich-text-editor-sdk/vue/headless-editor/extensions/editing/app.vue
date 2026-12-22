<template>
    <div id="container">
        <div id="toolbar" @mousedown="preserveEditorSelection">
            <div>
                <input v-model="searchTerm" class="e-input" type="text" placeholder="Find" aria-label="Find" />
                <button class="e-btn e-small" type="button" @click="findPrevious">Previous</button>
                <button class="e-btn e-small" type="button" @click="findNext">Next</button>
            </div>
            <div>
                <input v-model="replaceTerm" class="e-input" type="text" placeholder="Replace with" aria-label="Replace with" />
                <button class="e-btn e-small" type="button" @click="replace">Replace</button>
                <button class="e-btn e-small" type="button" @click="replaceAll">Replace all</button>
            </div>
            <div>
                <button class="e-btn e-small" type="button" @click="copyFormat">Copy format</button>
                <button class="e-btn e-small" type="button" @click="pasteFormat">Paste format</button>
                <button class="e-btn e-small" type="button" @click="clearFormatting">Clear formatting</button>
            </div>
            <div ref="lineHeightElement"></div>
        </div>
        <div id="headless-editor" ref="editorElement"></div>
        <div id="status" aria-live="polite">{{ status }}</div>
    </div>
</template>

<script>
import {
    HeadlessEditor,
    basicExtensions,
    textAlignExtension,
    indentOutdentExtension,
    placeholderExtension,
    findReplaceExtension,
    counterExtension,
    formatPainterExtension,
    clearFormattingExtension,
    lineHeightExtension
} from "@syncfusion/ej2-headless-editor";
import { ComboBox } from "@syncfusion/ej2-dropdowns";

const initialContent = '<h2>Editing extensions</h2>' +
    '<p>Search for the word <strong>editor</strong> to try find and replace. ' +
    'The editor highlights each match.</p>' +
    '<p>Select this <em>formatted</em> text, choose <strong>Copy format</strong>, ' +
    'then select another paragraph and choose <strong>Paste format</strong>.</p>' +
    '<p>Choose a line height, or clear the formatting on a selection.</p>';
const editorInstances = new WeakMap();

export default {
    name: "App",
    data() {
        return {
            lineHeightBox: null,
            searchTerm: "",
            replaceTerm: "",
            status: ""
        };
    },
    mounted() {
        const editor = HeadlessEditor.create({
            extensions: [
                basicExtensions,
                textAlignExtension,
                indentOutdentExtension,
                placeholderExtension,
                findReplaceExtension,
                counterExtension,
                formatPainterExtension,
                clearFormattingExtension,
                lineHeightExtension
            ],
            enableTabKey: true,
            contentFormat: "html",
            content: initialContent
        });
        editorInstances.set(this, editor);
        editor.mount(this.$refs.editorElement);

        this.lineHeightBox = new ComboBox({
            dataSource: ["1", "1.5", "2"],
            placeholder: "Line height",
            cssClass: "e-outline e-small",
            popupHeight: "230px",
            change: () => {
                if (this.lineHeightBox.value) {
                    this.getHeadlessEditor().commands.setLineHeight({
                        lineHeight: this.lineHeightBox.value.toString()
                    });
                } else {
                    this.getHeadlessEditor().commands.unsetLineHeight();
                }
            }
        });
        this.lineHeightBox.appendTo(this.$refs.lineHeightElement);

        this.renderCounts();
        editor.on("documentChanged", this.renderCounts);
    },
    beforeUnmount() {
        if (this.lineHeightBox) {
            this.lineHeightBox.destroy();
        }
        const editor = editorInstances.get(this);
        if (editor && typeof editor.destroy === "function") {
            editor.destroy();
        }
        editorInstances.delete(this);
    },
    methods: {
        getHeadlessEditor() {
            return editorInstances.get(this);
        },
        preserveEditorSelection(event) {
            if (event.target.tagName === "BUTTON") {
                event.preventDefault();
            }
        },
        findPrevious() {
            this.getHeadlessEditor().commands.findPrevious();
        },
        findNext() {
            this.getHeadlessEditor().commands.findNext();
        },
        replace() {
            this.getHeadlessEditor().commands.replace(this.replaceTerm);
        },
        replaceAll() {
            this.getHeadlessEditor().commands.replaceAll(this.replaceTerm);
        },
        copyFormat() {
            this.getHeadlessEditor().commands.copyFormat();
        },
        pasteFormat() {
            this.getHeadlessEditor().commands.pasteFormat();
        },
        clearFormatting() {
            this.getHeadlessEditor().commands.clearFormatting();
        },
        renderCounts() {
            const counter = this.getHeadlessEditor().storage.counter;
            this.status = `${counter.words()} words, ${counter.characters()} characters`;
        }
    },
    watch: {
        searchTerm(value) {
            this.getHeadlessEditor().commands.setSearchTerm(value);
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/base/base.css";
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/headless-editor/index.css";
@import "../node_modules/@syncfusion/ej2-dropdowns/styles/tailwind3.css";
</style>