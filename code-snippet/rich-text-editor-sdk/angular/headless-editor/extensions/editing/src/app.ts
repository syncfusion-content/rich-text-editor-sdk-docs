import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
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
import type { CounterStorage } from '@syncfusion/ej2-headless-editor';
import { ComboBox } from '@syncfusion/ej2-dropdowns';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.style.css'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;
  @ViewChild('lineHeight') lineHeightRef!: ElementRef<HTMLInputElement>;
  @ViewChild('status') statusRef!: ElementRef<HTMLDivElement>;
  private editor!: HeadlessEditor;
  private lineHeightBox!: ComboBox;

  ngAfterViewInit(): void {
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
      ] as any,
      enableTabKey: true,
      contentFormat: 'html',
      content: '<h2>Editing extensions</h2>' +
        '<p>Search for the word <strong>editor</strong> to try find and replace. ' +
        'The editor highlights each match.</p>' +
        '<p>Select this <em>formatted</em> text, choose <strong>Copy format</strong>, ' +
        'then select another paragraph and choose <strong>Paste format</strong>.</p>' +
        '<p>Choose a line height, or clear the formatting on a selection.</p>'
    });

    this.editor.mount(this.editorRef.nativeElement);

    this.lineHeightBox = new ComboBox({
      dataSource: ['1', '1.5', '2'],
      placeholder: 'Line height',
      cssClass: 'e-outline e-small',
      popupHeight: '230px',
      change: (): void => {
        if (this.lineHeightBox.value) {
          this.editor.commands.setLineHeight({ lineHeight: this.lineHeightBox.value.toString() });
        } else {
          this.editor.commands.unsetLineHeight();
        }
      }
    });
    this.lineHeightBox.appendTo(this.lineHeightRef.nativeElement);

    this.editor.on('documentChanged', (): void => this.renderCounts());
    this.renderCounts();
  }

  ngOnDestroy(): void {
    this.lineHeightBox.destroy();
    this.editor.destroy();
  }

  keepSelection(event: MouseEvent): void {
    if ((event.target as HTMLElement).tagName === 'BUTTON') {
      event.preventDefault();
    }
  }

  setSearchTerm(term: string): void {
    this.editor.commands.setSearchTerm(term);
  }

  findNext(): void {
    this.editor.commands.findNext();
  }

  findPrevious(): void {
    this.editor.commands.findPrevious();
  }

  replace(text: string): void {
    this.editor.commands.replace(text);
  }

  replaceAll(text: string): void {
    this.editor.commands.replaceAll(text);
  }

  copyFormat(): void {
    this.editor.commands.copyFormat();
  }

  pasteFormat(): void {
    this.editor.commands.pasteFormat();
  }

  clearFormatting(): void {
    this.editor.commands.clearFormatting();
  }

  private renderCounts(): void {
    const counter: CounterStorage = (this.editor.storage as any).counter as CounterStorage;
    this.statusRef.nativeElement.textContent = `${counter.words()} words, ${counter.characters()} characters`;
  }
}
