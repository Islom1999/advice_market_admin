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
  ImageSettingsModel,
  LinkService,
  PasteCleanupService,
  QuickToolbarService,
  RichTextEditorModule,
  TableService,
  ToolbarService,
  ToolbarSettingsModel,
  QuickToolbarSettingsModel,
  RichTextEditorAllModule,
  InlineModeModel,
  FormatModel,
  FontFamilyModel,
  FontSizeModel,
} from '@syncfusion/ej2-angular-richtexteditor'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'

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
    RichTextEditorAllModule,
    TranslocoPipe,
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
  private readonly transloco = inject(TranslocoService)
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

  editorPlaceholder = this.transloco.translate('admin.spDocument.form.placeholders.editor')
  public inlineMode: InlineModeModel = { enable: false, onSelection: true }
  public format: FormatModel = {
    width: 'auto',
  }
  public fontFamily: FontFamilyModel = {
    width: 'auto',
    default: 'Times New Roman',
    items: [
      { text: 'Times New Roman', value: 'Times New Roman' },
      { text: 'Arial', value: 'Arial, Helvetica, sans-serif' },
      { text: 'Georgia', value: 'Georgia, serif' },
      { text: 'Verdana', value: 'Verdana, Geneva, sans-serif' },
      { text: 'Courier New', value: '"Courier New", Courier, monospace' },
    ],
  }
  public fontSize: FontSizeModel = {
    width: 'auto',
    default: '12pt',
    items: [
      { text: '10 pt', value: '10pt' },
      { text: '12 pt', value: '12pt' },
      { text: '14 pt', value: '14pt' },
      { text: '18 pt', value: '18pt' },
      { text: '24 pt', value: '24pt' },
    ],
  }
  public imageSettings: ImageSettingsModel = {
    saveFormat: 'Base64',
  }

  public tools: object = {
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
      'SubScript',
      'SuperScript',
      '|',
      'LowerCase',
      'UpperCase',
      '|',
      // 'Formats',
      'Alignments',
      '|',
      'OrderedList',
      'UnorderedList',
      '|',
      'Indent',
      'Outdent',
      '|',
      'CreateLink',
      'Image',
      '|',
      'ClearFormat',
      'Print',
      'SourceCode',
      '|',
      'FullScreen',
    ],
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
    price: [this.data?.price ?? '', Validators.required],
  })

  columns: IColumn[] = [
    {
      field: 'key',
      header: 'admin.spDocument.form.fieldsGrid.columns.key',
    },
    {
      field: 'name_uz',
      header: 'admin.spDocument.form.fieldsGrid.columns.nameUz',
    },
    {
      field: 'type',
      header: 'admin.spDocument.form.fieldsGrid.columns.type',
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
    this.uploadFiles = event?.length ? [...event] : []
  }

  getInitialFiles(): { id: string }[] {
    return this.uploadFiles
      .map((file) => file.uploadData?.id)
      .filter((id): id is string => Boolean(id))
      .map((id) => ({ id }))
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
    if (this.form.invalid) return

    const fileImageId = this.uploadFiles[0]?.uploadData?.id
    if (!fileImageId) {
      console.warn(this.transloco.translate('admin.spDocument.form.messages.imageRequired'))
      return
    }

    const payload = {
      ...this.form.value,
      file_image_id: fileImageId,
      file_type: (this.form.get('file_type')?.value as FileType) ?? FileType.pdf,
    } as ISpDocument

    if (this.data) {
      this.$service.update(this.data.id, payload).subscribe({
        next: () => {
          this.router.navigate(['/sp-document'])
        },
        error: (err) => {
          console.log(err)
        },
      })
    } else {
      this.$service.create(payload).subscribe({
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
