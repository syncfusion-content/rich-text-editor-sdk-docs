import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { HeadlessEditor, basicExtensions, inlineStylesExportExtension } from '@syncfusion/ej2-headless-editor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.style.css'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;

  private editor!: HeadlessEditor;
  output = '';

  ngAfterViewInit(): void {
    this.editor = HeadlessEditor.create({
      extensions: [basicExtensions, inlineStylesExportExtension],
      content: '<h2>Inline Styles</h2><p>This content is exported with <strong>inline styles</strong>.</p>',
      contentFormat: 'html'
    });

    this.editor.mount(this.editorRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.editor.destroy();
  }

  async exportDefault(): Promise<void> {
    await this.exportHtml(() => this.editor.getHtmlWithInlineStyles());
  }

  async exportCustom(): Promise<void> {
    await this.exportHtml(async () => {
      const html: string = await this.editor.getHtmlWithInlineStyles({
        inlineCss: 'h2 { color: green; }'
      });
      return html === '' ? 'Nothing was exported.' : html;
    });
  }

  async exportWithUnreachableStylesheet(): Promise<void> {
    await this.exportHtml(() =>
      this.editor.getHtmlWithInlineStyles({ stylesheets: ['https://example.invalid/missing.css'] })
    );
  }

  private async exportHtml(exportFn: () => Promise<string>): Promise<void> {
    try {
      this.output = await exportFn();
    } catch (error) {
      this.output = 'Export failed: ' + (error instanceof Error ? error.message : String(error));
    }
  }
}
