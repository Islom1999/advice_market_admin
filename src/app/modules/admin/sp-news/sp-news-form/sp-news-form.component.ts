import { ChangeDetectionStrategy, Component, inject, Inject } from '@angular/core'
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { ISpNews } from '../common/sp-news.model'
import { SpNewsService } from '../common/sp-news.service'
import { SpNewsCategoryService } from '../../sp-news-category/common/sp-news-category.service'
import { toSignal } from '@angular/core/rxjs-interop'
import { MatSelectModule } from '@angular/material/select'
import { AdminUserService } from '../../admin-user/common/admin-user.service'
import { QuillModule } from 'ngx-quill'
import { UploadFileComponent } from 'app/shared/components/upload-file/upload-file.component'
import {
  IUploadFile,
  UploadFileData,
} from 'app/shared/components/upload-file/common/upload-file.model'
import { MatChipsModule } from '@angular/material/chips'
import { CommonModule } from '@angular/common'
import { COMMA, ENTER } from '@angular/cdk/keycodes'
import { MatChipInputEvent } from '@angular/material/chips'
import { MatIconModule } from '@angular/material/icon'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'

@Component({
  selector: 'app-sp-news-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    QuillModule,
    UploadFileComponent,
    MatChipsModule,
    MatIconModule,
    TranslocoPipe,
  ],
  templateUrl: './sp-news-form.component.html',
  styleUrl: './sp-news-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpNewsFormComponent {
  private readonly spNewsService = inject(SpNewsService)
  private readonly spNewsCategoryService = inject(SpNewsCategoryService)
  private readonly adminUserService = inject(AdminUserService)
  private transloco = inject(TranslocoService)
  dialogRef = inject(MatDialogRef<SpNewsFormComponent>)
  fb = inject(FormBuilder)

  newsCategory = toSignal(this.spNewsCategoryService.getAll())
  admins = toSignal(this.adminUserService.getAll())
  tags: string[] = []
  readonly separatorKeysCodes: number[] = [ENTER, COMMA]
  readonly addOnBlur: boolean = true

  uploadUrl = `${this.spNewsService.baseApi.apiBaseUrl}/admin/sp-news/upload/image`
  uploadFiles: UploadFileData[] = []
  previousFileId: string | null = null

  constructor(@Inject(MAT_DIALOG_DATA) public data: { Links?: ISpNews }) {
    this.tags = data?.Links?.tags || []
    if (data?.Links) {
      this.form.patchValue({
        title: data.Links.title || '',
        description: data.Links.description || '',
        sp_news_category_id: data.Links.sp_news_category_id || '',
        admin_id: data.Links.admin_id || '',
      })
      this.previousFileId = data.Links.file_image_id || null
    }
  }

  form = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    sp_news_category_id: ['', Validators.required],
    admin_id: ['', Validators.required],
  })

  editorModules = {
    toolbar: [
      ['bold', 'italic'],
      [{ header: [1, 2, false] }],
      ['blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ indent: '-1' }, { indent: '+1' }],
    ],
  }

  ngOnInit(): void {
    if (this.data?.Links?.file_image_id) {
      this.uploadFiles = [
        { file: null, uploadData: { id: this.data.Links.file_image_id } as IUploadFile },
      ]
    }
  }

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim()
    if (value && !this.tags.includes(value)) {
      this.tags = [...this.tags, value]
    }
    event.chipInput?.clear()
  }

  remove(tag: string): void {
    this.tags = this.tags.filter((t) => t !== tag)
  }

  edit(tag: string, event: MatChipInputEvent): void {
    const value = (event.value || '').trim()
    if (!value) return

    const index = this.tags.indexOf(tag)
    if (index >= 0) {
      this.tags[index] = value
      this.tags = [...this.tags]
    }
  }

  fileSelected(event: UploadFileData[]) {
    if (event && event.length > 0) {
      this.uploadFiles = event
    } else {
      this.uploadFiles = []
    }
  }

  submit() {
    if (this.form.invalid) return

    const fileImageId = this.uploadFiles?.[0]?.uploadData?.id || this.previousFileId
    if (!fileImageId) {
      console.warn(this.transloco.translate('admin.spNews.form.messages.imageRequired'))
      return
    }

    const payload = {
      ...this.form.value,
      tags: this.tags,
      file_image_id: fileImageId,
    }

    if (this.data?.Links?.id) {
      this.spNewsService.update(this.data.Links.id, payload).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.log('Update error:', err),
      })
    } else {
      this.spNewsService.create(payload).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.log('Create error:', err),
      })
    }
  }

  delete() {
    if (this.data?.Links?.id) {
      this.spNewsService.delete(this.data.Links.id).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.log(err),
      })
    }
  }

  getInitialFiles(): { id: string }[] {
    return this.uploadFiles
      .map((file) => file.uploadData?.id)
      .filter((id): id is string => Boolean(id))
      .map((id) => ({ id }))
  }
}
