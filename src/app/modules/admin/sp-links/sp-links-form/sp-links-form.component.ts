import { ChangeDetectionStrategy, Component, inject, Inject } from '@angular/core'
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { ISpLinks } from '../common/sp-links.model'
import { SpLinksService } from '../common/sp-links.service'

@Component({
  selector: 'app-sp-links-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './sp-links-form.component.html',
  styleUrl: './sp-links-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpLinksFormComponent {
  private $service = inject(SpLinksService)
  dialogRef = inject(MatDialogRef<SpLinksFormComponent>)
  fb = inject(FormBuilder)

  constructor(@Inject(MAT_DIALOG_DATA) public data: { Links?: ISpLinks }) {
    if (data?.Links) {
      this.form.patchValue(data.Links)
    }
  }

  form = this.fb.group({
    image: ['', Validators.required],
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

  submit() {
    if (this.form.valid) {
      if (this.data.Links) {
        this.$service.update(this.data.Links.id, this.form.value).subscribe({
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
