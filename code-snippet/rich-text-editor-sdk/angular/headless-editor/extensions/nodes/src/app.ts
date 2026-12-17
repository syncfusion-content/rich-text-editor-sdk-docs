import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import {
  HeadlessEditor,
  basicExtensions,
  tableExtension,
  calloutExtension,
  collapsibleExtension,
  subscriptExtension,
  superscriptExtension,
  linkExtension,
  mentionExtension,
  videoExtension,
  audioExtension,
  DocumentRoot,
  TextNode
} from '@syncfusion/ej2-headless-editor';

const initialDocument: DocumentRoot = {
  type: 'document',
  schemaVersion: 1,
  attrs: {},
  children: [
    {
      type: 'heading', attrs: { level: 2, align: null, indent: 0 },
      children: [{ type: 'text', text: 'Headless Editor Demo', attrs: {}, children: [], marks: [] } as TextNode],
      marks: []
    }
  ],
  marks: []
};

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;
  private editor!: HeadlessEditor;

  ngAfterViewInit(): void {
    this.editor = HeadlessEditor.create({
      document: initialDocument,
      extensions: [
        basicExtensions,
        tableExtension,
        collapsibleExtension,
        calloutExtension,
        subscriptExtension,
        superscriptExtension,
        linkExtension,
        mentionExtension,
        videoExtension,
        audioExtension
      ]
    });

    this.editor.mount(this.editorRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.editor.destroy();
  }

  insertMention(): void {
    this.editor.commands.insertMention({ id: 'user-1', label: 'Alice' });
  }

  insertVideo(): void {
    this.editor.commands.insertVideo({
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      sourceType: 'html5',
      title: 'Flower',
      controls: true
    });
  }

  insertAudio(): void {
    this.editor.commands.insertAudio({
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3',
      title: 'Roar',
      controls: true
    });
  }
}