import * as React from 'react';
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

class App extends React.Component {
    private editorRef: React.RefObject<HTMLDivElement> = React.createRef<HTMLDivElement>();
    private findInputRef: React.RefObject<HTMLInputElement> = React.createRef<HTMLInputElement>();
    private replaceInputRef: React.RefObject<HTMLInputElement> = React.createRef<HTMLInputElement>();
    private statusRef: React.RefObject<HTMLDivElement> = React.createRef<HTMLDivElement>();
    private editor: HeadlessEditor | null = null;
    private lineHeightBox: ComboBox | null = null;

    componentDidMount() {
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
        this.lineHeightBox = new ComboBox({
            dataSource: ['1', '1.5', '2'],
            placeholder: 'Line height',
            cssClass: 'e-outline e-small',
            popupHeight: '230px',
            change: (): void => {
                if (this.editor && this.lineHeightBox && this.lineHeightBox.value) {
                    this.editor.commands.setLineHeight({ lineHeight: this.lineHeightBox.value.toString() });
                } else if (this.editor) {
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

    private renderCounts = (): void => {
        if (this.editor && this.statusRef.current) {
            const counter = this.editor.storage.counter as { words(): number; characters(): number };
            this.statusRef.current.textContent = `${counter.words()} words, ${counter.characters()} characters`;
        }
    }

    private keepSelection = (event: React.MouseEvent<HTMLDivElement>): void => {
        if ((event.target as HTMLElement).tagName === 'BUTTON') {
            event.preventDefault();
        }
    }

    render() {
        return (
            <div id="container">
                <div id="toolbar" onMouseDown={this.keepSelection}>
                    <div>
                        <input
                            id="find-input"
                            ref={this.findInputRef}
                            className="e-input"
                            style={{ width: '200px' }}
                            type="text"
                            placeholder="Find"
                            onInput={() => {
                                if (this.editor && this.findInputRef.current) {
                                    this.editor.commands.setSearchTerm(this.findInputRef.current.value);
                                }
                            }}
                        />
                        <button className="e-btn e-small" type="button" onClick={() => this.editor && this.editor.commands.findPrevious()}>Previous</button>
                        <button className="e-btn e-small" type="button" onClick={() => this.editor && this.editor.commands.findNext()}>Next</button>
                    </div>
                    <div>
                        <input
                            id="replace-input"
                            ref={this.replaceInputRef}
                            className="e-input"
                            style={{ width: '200px' }}
                            type="text"
                            placeholder="Replace with"
                        />
                        <button className="e-btn e-small" type="button" onClick={() => this.editor && this.replaceInputRef.current && this.editor.commands.replace(this.replaceInputRef.current.value)}>Replace</button>
                        <button className="e-btn e-small" type="button" onClick={() => this.editor && this.replaceInputRef.current && this.editor.commands.replaceAll(this.replaceInputRef.current.value)}>Replace all</button>
                    </div>
                    <div>
                        <button className="e-btn e-small" type="button" onClick={() => this.editor && this.editor.commands.copyFormat()}>Copy format</button>
                        <button className="e-btn e-small" type="button" onClick={() => this.editor && this.editor.commands.pasteFormat()}>Paste format</button>
                        <button className="e-btn e-small" type="button" onClick={() => this.editor && this.editor.commands.clearFormatting()}>Clear formatting</button>
                    </div>
                    <div>
                        <input id="line-height" type="text" />
                    </div>
                </div>
                <div id="headless-editor" ref={this.editorRef} />
                <div id="status" ref={this.statusRef} aria-live="polite" />
            </div>
        );
    }
}

export default App;
