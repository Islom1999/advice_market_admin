import { ChangeDetectionStrategy, Component, inject, Inject } from '@angular/core'
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { CommonModule } from '@angular/common'
import {
  IUploadFile,
  UploadFileData,
} from 'app/shared/components/upload-file/common/upload-file.model'
import { SpAdviceServiceService } from '../common/sp-advice-service.service'
import { ISpAdviceService } from '../common/sp-advice-service.model'
import { UploadFileComponent } from 'app/shared/components/upload-file/upload-file.component'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'

@Component({
  selector: 'app-sp-advice-service',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    UploadFileComponent,
    TranslocoPipe,
  ],
  templateUrl: './sp-advice-service-form.component.html',
  styleUrl: './sp-advice-service-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpAdviceServiceFormComponent {
  private $service = inject(SpAdviceServiceService)
  private transloco = inject(TranslocoService)
  dialogRef = inject(MatDialogRef<SpAdviceServiceFormComponent>)
  fb = inject(FormBuilder)

  uploadUrl = `${this.$service.baseApi.apiBaseUrl}/admin/sp-advice-service/upload/image`
  uploadFiles: UploadFileData[] = []
  previousFileId: string | null = null

  constructor(@Inject(MAT_DIALOG_DATA) public data: { Links?: ISpAdviceService }) {
    if (data?.Links) {
      this.form.patchValue({
        name_uz: data?.Links?.name_uz || '',
        name_kr: data?.Links?.name_kr || '',
        name_ru: data?.Links?.name_ru || '',
        description_uz: data?.Links?.description_uz || '',
        description_kr: data?.Links?.description_kr || '',
        description_ru: data?.Links?.description_ru || '',
      })
      this.previousFileId = data.Links.file_image_id || null
    }
  }

  ngOnInit(): void {
    if (this.data?.Links?.file_image_id) {
      this.uploadFiles = [
        { file: null, uploadData: { id: this.data.Links.file_image_id } as IUploadFile },
      ]
    }
  }

  form = this.fb.group({
    name_uz: ['', Validators.required],
    name_kr: ['', Validators.required],
    name_ru: ['', Validators.required],
    description_uz: [''],
    description_kr: [''],
    description_ru: [''],
  })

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
      console.warn(this.transloco.translate('admin.spAdviceService.form.messages.imageRequired'))
      return
    }

    const payload = {
      ...this.form.value,
      file_image_id: fileImageId,
    }

    if (this.data?.Links?.id) {
      this.$service.update(this.data.Links.id, payload).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.log('Update error:', err),
      })
    } else {
      this.$service.create(payload).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.log('Create error:', err),
      })
    }
  }

  delete() {
    if (this.data?.Links?.id) {
      this.$service.delete(this.data.Links.id).subscribe({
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
