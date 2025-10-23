import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, Inject, OnInit, inject } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'
import { UploadFileComponent } from 'app/shared/components/upload-file/upload-file.component'
import {
  IUploadFile,
  UploadFileData,
} from 'app/shared/components/upload-file/common/upload-file.model'
import { ISpLinks } from '../common/sp-links.model'
import { SpLinksService } from '../common/sp-links.service'

@Component({
  selector: 'app-sp-links-form',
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
  templateUrl: './sp-links-form.component.html',
  styleUrl: './sp-links-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpLinksFormComponent implements OnInit {
  private readonly service = inject(SpLinksService)
  private readonly transloco = inject(TranslocoService)
  dialogRef = inject(MatDialogRef<SpLinksFormComponent>)
  fb = inject(FormBuilder)

  uploadUrl = `${this.service.baseApi.apiBaseUrl}/admin/sp-links/upload/image`
  uploadFiles: UploadFileData[] = []
  previousFileId: string | null = null

  constructor(@Inject(MAT_DIALOG_DATA) public data: { Links?: ISpLinks }) {
    if (data?.Links) {
      this.form.patchValue({
        name_uz: data.Links.name_uz ?? '',
        name_kr: data.Links.name_kr ?? '',
        name_ru: data.Links.name_ru ?? '',
        link: data.Links.link ?? '',
      })
      this.previousFileId = data.Links.file_image_id ?? null
    }
  }

  form = this.fb.group({
    name_uz: ['', Validators.required],
    name_kr: ['', Validators.required],
    name_ru: ['', Validators.required],
    link: [
      '',
      [
        Validators.required,
        Validators.pattern(
          /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
        ),
      ],
    ],
  })

  ngOnInit(): void {
    if (this.data?.Links?.file_image_id) {
      this.uploadFiles = [
        {
          file: null,
          uploadData: { id: this.data.Links.file_image_id } as IUploadFile,
        },
      ]
    }
  }

  fileSelected(event: UploadFileData[]) {
    this.uploadFiles = event?.length ? event : []
  }

  submit() {
    if (this.form.invalid) return

    const fileImageId = this.uploadFiles?.[0]?.uploadData?.id || this.previousFileId
    if (!fileImageId) {
      console.warn(this.transloco.translate('admin.spLinks.form.messages.imageRequired'))
      return
    }

    const payload = {
      ...this.form.value,
      file_image_id: fileImageId,
    }

    if (this.data?.Links?.id) {
      this.service.update(this.data.Links.id, payload).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.log('Update error:', err),
      })
    } else {
      this.service.create(payload).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.log('Create error:', err),
      })
    }
  }

  delete() {
    if (!this.data?.Links?.id) return

    this.service.delete(this.data.Links.id).subscribe({
      next: () => this.dialogRef.close(true),
      error: (err) => console.log(err),
    })
  }

  getInitialFiles(): { id: string }[] {
    return this.uploadFiles
      .map((file) => file.uploadData?.id)
      .filter((id): id is string => Boolean(id))
      .map((id) => ({ id }))
  }
}
