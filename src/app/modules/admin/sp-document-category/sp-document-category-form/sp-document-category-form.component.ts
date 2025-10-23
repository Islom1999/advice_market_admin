import { ChangeDetectionStrategy, Component, inject, Inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatSelectModule } from '@angular/material/select'
import { TranslocoPipe } from '@ngneat/transloco'
import { SpRegionService } from '../../sp-region/common/sp-region.service'
import { ISpDocumentCategory } from '../common/sp-document-category.model'
import { SpDocumentCategoryService } from '../common/sp-document-category.service'

@Component({
  selector: 'app-sp-document-category-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    TranslocoPipe,
  ],
  templateUrl: './sp-document-category-form.component.html',
  styleUrl: './sp-document-category-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpDocumentCategoryFormComponent {
  private $service = inject(SpDocumentCategoryService)
  private $serviceRegion = inject(SpRegionService)
  dialogRef = inject(MatDialogRef<SpDocumentCategoryFormComponent>)
  fb = inject(FormBuilder)

  regions = toSignal(this.$serviceRegion.getAll(), {
    initialValue: [],
  })

  constructor(@Inject(MAT_DIALOG_DATA) public data: { district?: ISpDocumentCategory }) {
    if (data?.district) {
      this.form.patchValue(data.district)
    }
  }

  form = this.fb.group({
    name_uz: ['', Validators.required],
    name_kr: ['', Validators.required],
    name_ru: ['', Validators.required],
  })

  submit() {
    if (this.form.valid) {
      if (this.data.district) {
        this.$service.update(this.data.district.id, this.form.value).subscribe({
          next: () => {
            this.dialogRef.close(true)
          },
          error: (err) => {
            console.log(err)
          },
        })
      } else {
        this.$service.create(this.form.value).subscribe({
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
    if (this.data.district) {
      this.$service.delete(this.data.district.id).subscribe({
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
