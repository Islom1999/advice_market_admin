import { ChangeDetectionStrategy, Component, Inject, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatSelectModule } from '@angular/material/select'
import { SpRegionService } from '../../sp-region/common/sp-region.service'
import { SpDocumentFieldsService } from '../common/sp-document-fields.service'
import { EnumOption, ISpDocumentFields } from '../common/sp-document.model'
import { MatIconModule } from '@angular/material/icon'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'

@Component({
  selector: 'app-sp-document-field-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    TranslocoPipe,
  ],
  templateUrl: './sp-document-field-form.component.html',
  styleUrl: './sp-document-field-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpDocumentFieldFormComponent {
  private $service = inject(SpDocumentFieldsService)
  private $serviceRegion = inject(SpRegionService)
  private transloco = inject(TranslocoService)
  dialogRef = inject(MatDialogRef<SpDocumentFieldFormComponent>)
  fb = inject(FormBuilder)

  regions = toSignal(this.$serviceRegion.getAll(), {
    initialValue: [],
  })
  sp_document_id: string

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { data?: ISpDocumentFields; sp_document_id: string },
  ) {
    this.sp_document_id = data.sp_document_id
    if (data?.data) {
      this.form.patchValue(data.data)

      // enum options handled separately
      if (data?.data?.enum_options) {
        const tagsArray = this.form.get('enum_options') as FormArray
        tagsArray.clear()
        data?.data?.enum_options.forEach((item) => {
          this.addEnumOption(item)
        })
      }
    }
  }

  form = this.fb.group({
    name_uz: ['', Validators.required],
    name_ru: ['', Validators.required],
    name_kr: ['', Validators.required],
    key: ['', Validators.required],
    type: ['', Validators.required],
    enum_options: this.fb.array([]), // used when type === enum
    default_value: [''],
  })

  get enumOptions(): FormArray {
    return this.form.get('enum_options') as FormArray
  }

  addEnumOption(option?: EnumOption) {
    this.enumOptions.push(
      this.fb.group({
        label: [option?.label || '', Validators.required],
        value: [option?.value || '', Validators.required],
      }),
    )
  }

  removeEnumOption(index: number) {
    this.enumOptions.removeAt(index)
  }

  submit() {
    if (this.form.valid) {
      const invalidEnum = this.form.get('type')?.value === 'enum' && !this.enumOptions.length
      if (invalidEnum) {
        console.warn(this.transloco.translate('admin.spDocumentField.form.messages.enumRequired'))
        return
      }

      const payload: ISpDocumentFields = {
        ...this.form.value,
        sp_document_id: this.sp_document_id,
      } as ISpDocumentFields

      if (this.data.data) {
        this.$service.update(this.data.data.id, payload).subscribe({
          next: () => {
            this.dialogRef.close(true)
          },
          error: (err) => {
            console.log(err)
          },
        })
      } else {
        this.$service.create(payload).subscribe({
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
    if (this.data.data) {
      this.$service.delete(this.data.data.id).subscribe({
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
