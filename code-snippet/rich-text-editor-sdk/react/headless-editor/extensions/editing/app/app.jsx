import * as React from 'react';

class App extends React.Component {
    constructor(props) {
        super(props);
        this.editorRef = React.createRef();
        this.findInputRef = React.createRef();
        this.replaceInputRef = React.createRef();
        this.statusRef = React.createRef();
        this.editor = null;
        this.lineHeightBox = null;
        this.renderCounts = this.renderCounts.bind(this);
    }

    componentDidMount() {
        this.editor = ej.headlesseditor.HeadlessEditor.create({
            extensions: [
                ej.headlesseditor.basicExtensions,
                ej.headlesseditor.textAlignExtension,
                ej.headlesseditor.indentOutdentExtension,
                ej.headlesseditor.placeholderExtension,
                ej.headlesseditor.findReplaceExtension,
                ej.headlesseditor.counterExtension,
                ej.headlesseditor.formatPainterExtension,
                ej.headlesseditor.clearFormattingExtension,
                ej.headlesseditor.lineHeightExtension
            ],
            enableTabKey: true,
            contentFormat: 'html',
            content: '<h2>Editing extensions</h2>' +
                '<p>Search for the word <strong>editor</strong> to try find and replace. ' +
                'The editor highlights each match.</p>' +
                '<p>Select this <em>formatted</em> text, choose <strong>Copy format</strong>, ' +
                'then select another paragraph and choose <strong>Paste format</strong>.</p>' +
                '<p>Choose a line height, or clear the formatting on a selection.</p>'
        });
        if (this.editorRef.current) {
            this.editor.mount(this.editorRef.current);
        }
        this.lineHeightBox = new ej.dropdowns.ComboBox({
            dataSource: ['1', '1.5', '2'],
            placeholder: 'Line height',
            cssClass: 'e-outline e-small',
            popupHeight: '230px',
            change: () => {
                if (this.lineHeightBox.value) {
                    this.editor.commands.setLineHeight({ lineHeight: this.lineHeightBox.value.toString() });
                } else {
                    this.editor.commands.unsetLineHeight();
                }
            }
        });
        this.lineHeightBox.appendTo('#line-height');
        this.renderCounts();
        this.editor.on('documentChanged', this.renderCounts);
    }

    componentWillUnmount() {
        if (this.editor) {
            this.editor.destroy();
            this.editor = null;
        }
        if (this.lineHeightBox) {
            this.lineHeightBox.destroy();
            this.lineHeightBox = null;
        }
    }

    renderCounts() {
        if (this.statusRef.current) {
            var counter = this.editor.storage.counter;
            this.statusRef.current.textContent = counter.words() + ' words, ' + counter.characters() + ' characters';
        }
    }

    keepSelection(event) {
        if (event.target.tagName === 'BUTTON') {
            event.preventDefault();
        }
    }

    render() {
        return React.createElement(
            'div',
            { id: 'container' },
            React.createElement(
                'div',
                { id: 'toolbar', onMouseDown: (event) => this.keepSelection(event) },
                React.createElement(
                    'div',
                    null,
                    React.createElement('input', {
                        id: 'find-input',
                        ref: this.findInputRef,
                        className: 'e-input',
                        style: { width: '200px' },
                        type: 'text',
                        placeholder: 'Find',
                        onInput: () => this.editor.commands.setSearchTerm(this.findInputRef.current.value)
                    }),
                    React.createElement('button', { className: 'e-btn e-small', type: 'button', onClick: () => this.editor.commands.findPrevious() }, 'Previous'),
                    React.createElement('button', { className: 'e-btn e-small', type: 'button', onClick: () => this.editor.commands.findNext() }, 'Next')
                ),
                React.createElement(
                    'div',
                    null,
                    React.createElement('input', {
                        id: 'replace-input',
                        ref: this.replaceInputRef,
                        className: 'e-input',
                        style: { width: '200px' },
                        type: 'text',
                        placeholder: 'Replace with'
                    }),
                    React.createElement('button', { className: 'e-btn e-small', type: 'button', onClick: () => this.editor.commands.replace(this.replaceInputRef.current.value) }, 'Replace'),
                    React.createElement('button', { className: 'e-btn e-small', type: 'button', onClick: () => this.editor.commands.replaceAll(this.replaceInputRef.current.value) }, 'Replace all')
                ),
                React.createElement(
                    'div',
                    null,
                    React.createElement('button', { className: 'e-btn e-small', type: 'button', onClick: () => this.editor.commands.copyFormat() }, 'Copy format'),
                    React.createElement('button', { className: 'e-btn e-small', type: 'button', onClick: () => this.editor.commands.pasteFormat() }, 'Paste format'),
                    React.createElement('button', { className: 'e-btn e-small', type: 'button', onClick: () => this.editor.commands.clearFormatting() }, 'Clear formatting')
                ),
                React.createElement('div', null, React.createElement('input', { id: 'line-height', type: 'text' }))
            ),
            React.createElement('div', { id: 'headless-editor', ref: this.editorRef }),
            React.createElement('div', { id: 'status', ref: this.statusRef, 'aria-live': 'polite' })
        );
    }
}

export default App;
