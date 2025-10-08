import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostListener,
  OnDestroy,
  inject,
} from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatSelectModule } from '@angular/material/select'
import {
  GridServiceMaterial,
  IColumn,
  MaterialGridComponent,
  WrapperBasicComponent,
} from 'app/shared'
import { FileTypeListByDocument, ISpDocument } from '../common/sp-document.model'
import { SpDocumentService } from '../common/sp-document.service'
import { NgFor, NgIf } from '@angular/common'
import { MatIconModule } from '@angular/material/icon'
import { QuillModule } from 'ngx-quill'
import {
  SpDocumentFieldsGridService,
  SpDocumentFieldsService,
} from '../common/sp-document-fields.service'
import { ActivatedRoute, Router } from '@angular/router'
import { UploadFileComponent } from 'app/shared/components/upload-file/upload-file.component'
import {
  IUploadFile,
  UploadFileData,
} from 'app/shared/components/upload-file/common/upload-file.model'
import { SpDocumentFieldFormComponent } from '../sp-document-field-form/sp-document-field-form.component'
import { MatDialog } from '@angular/material/dialog'
import { SpDocumentCategoryService } from '../../sp-document-category/common/sp-document-category.service'
import { FileType } from 'app/shared/enums/file_type'
import Quill from 'quill'
import { Subject } from 'rxjs'
import { distinctUntilChanged, takeUntil } from 'rxjs/operators'
import {
  HtmlEditorService,
  ImageService,
  LinkService,
  PasteCleanupService,
  QuickToolbarService,
  RichTextEditorModule,
  TableService,
  ToolbarService,
  ToolbarSettingsModel,
  QuickToolbarSettingsModel,
} from '@syncfusion/ej2-angular-richtexteditor'

@Component({
  selector: 'app-sp-document-form',
  imports: [
    NgIf,
    NgFor,
    WrapperBasicComponent,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    QuillModule,
    RichTextEditorModule,
    MaterialGridComponent,
    UploadFileComponent,
  ],
  templateUrl: './sp-document-form.component.html',
  styleUrl: './sp-document-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpDocumentFieldsService,
    {
      provide: GridServiceMaterial,
      useExisting: SpDocumentFieldsGridService,
    },
    ToolbarService,
    LinkService,
    ImageService,
    HtmlEditorService,
    TableService,
    QuickToolbarService,
    PasteCleanupService,
  ],
})
export class SpDocumentFormComponent implements OnDestroy {
  private $service = inject(SpDocumentService)
  private $spDocumentCategoryService = inject(SpDocumentCategoryService)
  private $spDocumentFieldsGridService = inject(SpDocumentFieldsGridService)
  cdr = inject(ChangeDetectorRef)
  fb = inject(FormBuilder)
  router = inject(Router)
  route = inject(ActivatedRoute)
  dialog = inject(MatDialog)

  spDocumentCategory = toSignal(this.$spDocumentCategoryService.getAll())
  fileTypeListByDocument = FileTypeListByDocument

  id: string = this.route.snapshot.params['id']
  data!: ISpDocument
  uploadFiles: UploadFileData[] = []
  uploadUrl = `${this.$service.baseApi.apiBaseUrl}/admin/sp-document/upload/image`
  isEditorFullscreen = false
  richTextValue = ''
  private originalBodyOverflow = ''
  private destroy$ = new Subject<void>()

  editorPlaceholder = 'Matnni shu yerga kiriting...'

  editorModules = {
    toolbar: {
      container: [
        ['undo', 'redo'],
        [{ font: [] }, { size: ['small', false, 'large', 'huge'] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote', 'code-block'],
        [{ color: [] }, { background: [] }],
        [{ script: 'sub' }, { script: 'super' }],
        [{ header: 1 }, { header: 2 }, { header: 3 }, { header: 4 }],
        [{ list: 'ordered' }, { list: 'bullet' }],
        [{ indent: '-1' }, { indent: '+1' }],
        [{ align: [] }, { direction: 'rtl' }],
        ['link', 'image', 'video'],
        ['clean'],
      ],
      handlers: {
        undo: () => this.undo(),
        redo: () => this.redo(),
      },
    },
    history: {
      delay: 1000,
      maxStack: 200,
      userOnly: true,
    },
    clipboard: {
      matchVisual: true,
    },
  }

  richTextToolbar: ToolbarSettingsModel = {
    items: [
      'Undo',
      'Redo',
      '|',
      'Bold',
      'Italic',
      'Underline',
      'StrikeThrough',
      '|',
      'FontName',
      'FontSize',
      'FontColor',
      'BackgroundColor',
      '|',
      'Formats',
      'Alignments',
      'OrderedList',
      'UnorderedList',
      '|',
      'Outdent',
      'Indent',
      '|',
      'CreateLink',
      'Image',
      'Table',
      '|',
      'ClearFormat',
      'Print',
      'SourceCode',
      'FullScreen',
    ],
  }

  richTextQuickToolbar: QuickToolbarSettingsModel = {
    image: [
      'Replace',
      'Align',
      'Caption',
      'Remove',
      'InsertLink',
      'OpenImageLink',
      '-',
      'EditImageLink',
      'RemoveImageLink',
      'Display',
      'AltText',
      'Dimension',
    ],
    link: ['Open', 'Edit', 'UnLink'],
    table: ['TableHeader', 'TableRows', 'TableColumns', 'BackgroundColor', 'RemoveTable'],
    text: ['Cut', 'Copy', 'Paste'],
  }

  private quillInstance?: Quill

  onEditorCreated(quill: Quill) {
    this.quillInstance = quill
  }

  private undo() {
    this.quillInstance?.history.undo()
  }

  private redo() {
    this.quillInstance?.history.redo()
  }

  onRichTextChange(value: string) {
    const control = this.form.get('content')
    if (!control) {
      return
    }

    const safeValue = value ?? ''
    this.richTextValue = safeValue
    if (control.value !== safeValue) {
      control.setValue(safeValue)
      control.markAsDirty()
    }
    this.cdr.markForCheck()
  }

  onRichTextBlur() {
    const control = this.form.get('content')
    if (!control) {
      return
    }

    control.markAsTouched()
    this.cdr.markForCheck()
  }

  toggleEditorFullscreen() {
    if (this.isEditorFullscreen) {
      this.exitEditorFullscreen()
    } else {
      this.enterEditorFullscreen()
    }
  }

  @HostListener('window:keydown.escape')
  onEscape() {
    if (this.isEditorFullscreen) {
      this.exitEditorFullscreen()
    }
  }

  private enterEditorFullscreen() {
    this.isEditorFullscreen = true
    this.setBodyScrollState(true)
    this.cdr.markForCheck()
  }

  private exitEditorFullscreen() {
    this.isEditorFullscreen = false
    this.setBodyScrollState(false)
    this.cdr.markForCheck()
  }

  private setBodyScrollState(disabled: boolean) {
    if (typeof document === 'undefined') {
      return
    }

    if (disabled) {
      this.originalBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = this.originalBodyOverflow || ''
      this.originalBodyOverflow = ''
    }
  }

  constructor() {
    this.loadData()
    const contentControl = this.form.get('content')
    if (contentControl) {
      this.richTextValue = contentControl.value ?? ''
      contentControl.valueChanges
        .pipe(takeUntil(this.destroy$), distinctUntilChanged())
        .subscribe((value) => {
          this.richTextValue = value ?? ''
          this.cdr.markForCheck()
        })
    }
  }

  form = this.fb.group({
    name_uz: ['', Validators.required],
    name_kr: ['', Validators.required],
    name_ru: ['', Validators.required],

    description_uz: [this.data?.description_uz || '', Validators.required],
    description_ru: [this.data?.description_ru || '', Validators.required],
    description_kr: [this.data?.description_kr || '', Validators.required],

    tags: this.fb.array(this.data?.tags?.map((t) => this.fb.control(t)) || []),

    sp_document_category_id: [this.data?.sp_document_category_id || '', Validators.required],
    content: [this.data?.content || '', Validators.required],
    file_type: [FileType.pdf || '', Validators.required],
    price: [this.data?.price || Validators.required],
  })

  columns: IColumn[] = [
    {
      field: 'key',
      header: 'key',
    },
    {
      field: 'name_uz',
      header: 'name_uz',
    },
    {
      field: 'type',
      header: 'type',
    },
  ]

  loadData() {
    if (this.id) {
      this.$spDocumentFieldsGridService.parentId = this.id
      this.$service.getById(this.id).subscribe((data) => {
        this.$spDocumentFieldsGridService.onLoadPage(this.$spDocumentFieldsGridService.pageEvent)

        if (data) {
          this.data = data
          this.form.patchValue(this.data)

          // tags alohida handle qilinadi
          if (this.data?.tags?.length) {
            const tagsArray = this.form.get('tags') as FormArray
            tagsArray.clear()
            this.data.tags.forEach((tag) => {
              tagsArray.push(this.fb.control(tag))
            })
          }

          if (this.data?.file_image_id) {
            this.uploadFiles = [
              { file: null, uploadData: { id: this.data.file_image_id } as IUploadFile },
            ]
          }
        }
      })
    }
  }

  onClickAdd(event: any) {
    this.dialog
      .open(SpDocumentFieldFormComponent, {
        data: { sp_document_id: this.id },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$spDocumentFieldsGridService.onLoadPage(this.$spDocumentFieldsGridService.pageEvent)
        }
      })
  }

  onRowSelect(event: ISpDocument) {
    this.dialog
      .open(SpDocumentFieldFormComponent, {
        data: { data: event, sp_document_id: this.id },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$spDocumentFieldsGridService.onLoadPage(this.$spDocumentFieldsGridService.pageEvent)
        }
      })
  }

  fileSelected(event: UploadFileData[]) {
    console.log(event)

    if (event && event.length > 0) {
      this.uploadFiles = [...event]
    } else {
      this.uploadFiles = []
    }
  }

  getInitialFiles(): { id: string }[] {
    return this.uploadFiles.map((file) => ({ id: file.uploadData.id }))
  }

  get tags(): FormArray {
    return this.form.get('tags') as FormArray
  }

  addTag() {
    this.tags.push(this.fb.control(''))
    this.cdr.markForCheck()
  }

  removeTag(i: number) {
    this.tags.removeAt(i)
    this.cdr.markForCheck()
  }

  submit() {
    if (this.uploadFiles.length) {
      if (this.form.valid) {
        if (this.data) {
          this.$service
            .update(this.data.id, {
              ...this.form.value,
              file_image_id: this.uploadFiles[0].uploadData.id,
              file_type: this.form.get('file_type').value as FileType,
            })
            .subscribe({
              next: () => {
                this.router.navigate(['/sp-document'])
              },
              error: (err) => {
                console.log(err)
              },
            })
        } else {
          this.$service
            .create({
              ...this.form.value,
              file_image_id: this.uploadFiles[0].uploadData.id,
              file_type: this.form.get('file_type').value as FileType,
            })
            .subscribe({
              next: (data) => {
                this.data = data
                this.id = data.id
                this.loadData()
                this.router.navigate(['/sp-document', 'update', data.id])
              },
              error: (err) => {
                console.log(err)
              },
            })
        }
      }
    }
  }

  delete() {
    if (this.data) {
      this.$service.delete(this.data.id).subscribe({
        next: () => {},
        error: (err) => {
          console.log(err)
        },
      })
    }
  }

  cancel() {
    this.router.navigate(['/sp-document'])
  }

  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.complete()
    this.isEditorFullscreen = false
    this.setBodyScrollState(false)
  }
}



