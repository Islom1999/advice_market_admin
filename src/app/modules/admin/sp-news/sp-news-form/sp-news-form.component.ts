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
import { UploadFileData } from 'app/shared/components/upload-file/common/upload-file.model'

@Component({
  selector: 'app-sp-news-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    QuillModule,
    UploadFileComponent,
  ],
  templateUrl: './sp-news-form.component.html',
  styleUrl: './sp-news-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpNewsFormComponent {
  private $service = inject(SpNewsService)
  private $categoryService = inject(SpNewsCategoryService)
  private $adminService = inject(AdminUserService)
  dialogRef = inject(MatDialogRef<SpNewsFormComponent>)
  fb = inject(FormBuilder)

  newsCategory = toSignal(this.$categoryService.getAll())
  admins = toSignal(this.$adminService.getAll())

  uploadUrl = `${this.$service.baseApi.apiBaseUrl}/admin/sp-news/upload/image`
  uploadFiles: UploadFileData[]

  constructor(@Inject(MAT_DIALOG_DATA) public data: { Links?: ISpNews }) {
    if (data?.Links) {
      this.form.patchValue(data.Links)
    }
  }

  form = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    sp_news_category_id: ['', Validators.required],
    admin_id: ['', Validators.required],
  })

  fileSelected(event: UploadFileData[]) {
    if (event && event.length > 0) {
      this.uploadFiles = event
    }
  }

  submit() {
    if (this.form.valid) {
      if (this.data.Links) {
        this.$service
          .update(this.data.Links.id, {
            ...this.form.value,
            file_image_id: this.uploadFiles[0]?.uploadData?.id,
          })
          .subscribe({
            next: () => {
              this.dialogRef.close(true)
            },
            error: (err) => {
              console.log(err)
            },
          })
      } else {
        this.$service
          .create({
            ...this.form.value,
            file_image_id: this.uploadFiles[0]?.uploadData?.id,
          })
          .subscribe({
            next: () => {
              this.dialogRef.close(true)
            },
            error: (err) => {
              console.log(err)
            },
          })
      }
    }
  }

  delete() {
    if (this.data.Links) {
      this.$service.delete(this.data.Links.id).subscribe({
        next: () => {
          this.dialogRef.close(true)
        },
        error: (err) => {
          console.log(err)
        },
      })
    }
  }
}
