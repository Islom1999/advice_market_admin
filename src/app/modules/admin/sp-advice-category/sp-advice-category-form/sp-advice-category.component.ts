import { ChangeDetectionStrategy, Component, inject, Inject } from '@angular/core'
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { CommonModule } from '@angular/common'
import { UploadFileComponent } from 'app/shared/components/upload-file/upload-file.component'
import { UploadFileData } from 'app/shared/components/upload-file/common/upload-file.model'
import { SpAdviceCategoryService } from '../common/sp-advice-category.service'
import { ISpAdviceCategory } from '../common/sp-advice-category.model'
import { TranslocoPipe } from '@ngneat/transloco'

@Component({
  selector: 'app-sp-advice-category',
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
  templateUrl: './sp-advice-category.component.html',
  styleUrl: './sp-advice-category.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpAdviceCategoryFormComponent {
  private $service = inject(SpAdviceCategoryService)
  dialogRef = inject(MatDialogRef<SpAdviceCategoryFormComponent>)
  fb = inject(FormBuilder)

  uploadUrl = `${this.$service.baseApi.apiBaseUrl}/admin/sp-links/upload/image`
  uploadFiles: UploadFileData[] = []
  previousFileId: string | null = null

  constructor(@Inject(MAT_DIALOG_DATA) public data: { Links?: ISpAdviceCategory }) {
    if (data?.Links) {
      this.form.patchValue({
        name_uz: data.Links.name_uz || '',
        name_kr: data.Links.name_kr || '',
        name_ru: data.Links.name_ru || '',
      })
    }
  }

  form = this.fb.group({
    name_uz: ['', Validators.required],
    name_kr: ['', Validators.required],
    name_ru: ['', Validators.required],
  })

  submit() {
    if (this.form.invalid) return

    const payload = {
      ...this.form.value,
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
}
