import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import {
  HeadlessEditor,
  basicExtensions,
  tableExtension,
  indentOutdentExtension
} from '@syncfusion/ej2-headless-editor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.style.css'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;

  private editor!: HeadlessEditor;
  private freezeMode: 'pushOff' | 'none' = 'pushOff';
  output = 'Hover over the table to see the grippers and quick insert controls.';

  ngAfterViewInit(): void {
    this.editor = HeadlessEditor.create({
      extensions: [
        basicExtensions,
        indentOutdentExtension,
        tableExtension.configure({
          resize: true,
          enableGrippers: true,
          enableQuickInsert: true,
          withHeaderRow: true,
          freezeRowMode: 'pushOff',
          showRowNumbers: true,
          gripperSelect: (args) => {
            this.output = `Gripper select: ${args.gripper} (${args.selected ? 'selected' : 'cleared'})`;
          }
        })
      ],
      content: '<h2>Table</h2><p></p>'
    });

    this.editor.mount(this.editorRef.nativeElement);
    this.insertTable(15);
  }

  ngOnDestroy(): void {
    this.editor.destroy();
  }

  insertTable(rows: number): void {
    this.editor.commands.insertTable({ rows, columns: 3 });
  }

  toggleHeaderRow(): void {
    this.editor.commands.toggleHeaderRow({ target: 'first' });
  }

  toggleRowNumbers(): void {
    this.editor.commands.toggleRowNumbers();
  }

  toggleFreezeRows(): void {
    this.freezeMode = this.freezeMode === 'pushOff' ? 'none' : 'pushOff';
    this.editor.commands.setFreezeRowMode({ freezeMode: this.freezeMode });
    this.output = `Freeze rows: ${this.freezeMode}`;
  }
}
