import { ChangeDetectionStrategy, Component, Inject, inject } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { ISpNewsCategory } from '../common/sp-news-category.model'
import { SpNewsCategoryService } from '../common/sp-news-category.service'
import { TranslocoPipe } from '@ngneat/transloco'

@Component({
  selector: 'app-sp-news-category-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    TranslocoPipe,
  ],
  templateUrl: './sp-news-category-form.component.html',
  styleUrl: './sp-news-category-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpNewsCategoryFormComponent {
  private $service = inject(SpNewsCategoryService)
  dialogRef = inject(MatDialogRef<SpNewsCategoryFormComponent>)
  fb = inject(FormBuilder)

  constructor(@Inject(MAT_DIALOG_DATA) public data: { newsCategory?: ISpNewsCategory }) {
    if (data?.newsCategory) {
      this.form.patchValue(data.newsCategory)
    }
  }

  form = this.fb.group({
    name_uz: ['', Validators.required],
    name_kr: ['', Validators.required],
    name_ru: ['', Validators.required],
  })

  submit() {
    if (this.form.valid) {
      if (this.data.newsCategory) {
        this.$service.update(this.data.newsCategory.id, this.form.value).subscribe({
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
    if (this.data.newsCategory) {
      this.$service.delete(this.data.newsCategory.id).subscribe({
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
