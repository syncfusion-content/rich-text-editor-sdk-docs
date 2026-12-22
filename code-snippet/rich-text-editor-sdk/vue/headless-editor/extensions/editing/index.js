import Vue from 'vue';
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
} from '@syncfusion/ej2-headless-editor';
import { ComboBox } from '@syncfusion/ej2-dropdowns';

var initialContent = '<h2>Editing extensions</h2>' +
    '<p>Search for the word <strong>editor</strong> to try find and replace. ' +
    'The editor highlights each match.</p>' +
    '<p>Select this <em>formatted</em> text, choose <strong>Copy format</strong>, ' +
    'then select another paragraph and choose <strong>Paste format</strong>.</p>' +
    '<p>Choose a line height, or clear the formatting on a selection.</p>';

new Vue({
    el: '#app',

    data: function () {
        return {
            editor: null,
            lineHeightBox: null,
            searchTerm: '',
            replaceTerm: '',
            status: ''
        };
    },

    mounted: function () {
        this.editor = HeadlessEditor.create({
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
            contentFormat: 'html',
            content: initialContent
        });

        this.editor.mount(
            this.$el.querySelector('#headless-editor')
        );

        this.lineHeightBox = new ComboBox({
            dataSource: ['1', '1.5', '2'],
            placeholder: 'Line height',
            cssClass: 'e-outline e-small',
            popupHeight: '230px',
            change: () => {
                if (this.lineHeightBox.value) {
                    this.editor.commands.setLineHeight({
                        lineHeight: this.lineHeightBox.value.toString()
                    });
                } else {
                    this.editor.commands.unsetLineHeight();
                }
            }
        });
        this.lineHeightBox.appendTo(this.$el.querySelector('#line-height'));

        this.renderCounts();
        this.editor.on('documentChanged', this.renderCounts);

        var loader = document.getElementById('loader');
        if (loader) {
            loader.style.display = 'none';
        }
    },

    watch: {
        searchTerm: function (value) {
            this.editor.commands.setSearchTerm(value);
        }
    },

    methods: {
        preserveEditorSelection: function (event) {
            if (event.target.tagName === 'BUTTON') {
                event.preventDefault();
            }
        },
        findPrevious: function () {
            this.editor.commands.findPrevious();
        },
        findNext: function () {
            this.editor.commands.findNext();
        },
        replace: function () {
            this.editor.commands.replace(this.replaceTerm);
        },
        replaceAll: function () {
            this.editor.commands.replaceAll(this.replaceTerm);
        },
        copyFormat: function () {
            this.editor.commands.copyFormat();
        },
        pasteFormat: function () {
            this.editor.commands.pasteFormat();
        },
        clearFormatting: function () {
            this.editor.commands.clearFormatting();
        },
        renderCounts: function () {
            var counter = this.editor.storage.counter;
            this.status = counter.words() + ' words, ' + counter.characters() + ' characters';
        }
    },

    beforeDestroy: function () {
        if (this.lineHeightBox) {
            this.lineHeightBox.destroy();
        }
        if (this.editor && typeof this.editor.destroy === 'function') {
            this.editor.destroy();
        }
    }
});
