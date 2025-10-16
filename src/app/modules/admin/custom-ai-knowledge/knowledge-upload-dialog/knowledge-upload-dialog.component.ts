import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatSelectModule } from '@angular/material/select'
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar'
import { NgIf } from '@angular/common'
import { finalize, map, switchMap } from 'rxjs/operators'
import { KnowledgeService } from '../common/knowledge.service'
import { WrapperBasicComponent } from 'app/shared'
import { MatIcon, MatIconModule } from '@angular/material/icon'
import { ActivatedRoute, Router } from '@angular/router'
import { toSignal } from '@angular/core/rxjs-interop'
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser'
import { environment } from 'environments/environment'

type LanguageOption = {
  value: string
  label: string
}

@Component({
  selector: 'app-knowledge-upload-dialog',
  imports: [
    NgIf,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule,
    WrapperBasicComponent,
    MatIconModule,
  ],
  templateUrl: './knowledge-upload-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class KnowledgeUploadDialogComponent implements OnInit {
  private readonly fb = inject(FormBuilder)
  private readonly knowledgeService = inject(KnowledgeService)
  private readonly snackBar = inject(MatSnackBar)
  private readonly router = inject(Router)
  private readonly route = inject(ActivatedRoute)
  private readonly sanitizer = inject(DomSanitizer)

  readonly languages: LanguageOption[] = [
    { value: 'uz', label: "O'zbekcha" },
    { value: 'ru', label: 'Ruscha' },
    { value: 'en', label: 'Inglizcha' },
    { value: 'kr', label: 'Kril' },
  ]

  id = toSignal(this.route.params.pipe(map((p) => p['id'])), {
    initialValue: null,
  })

  knowledge = toSignal(
    this.route.params.pipe(
      map((p) => p['id']),
      switchMap((id) => (id ? this.knowledgeService.getById(id) : [null])),
    ),
    { initialValue: null },
  )

  safePdfUrl = signal<SafeResourceUrl | null>(null)

  uploading = false
  errorMessage: string | null = null

  constructor() {
    effect(() => {
      if (this.id()) {
        this.form.patchValue({
          title: this.knowledge()?.title,
          language: this.knowledge()?.language,
          description: (this.knowledge()?.meta_data?.description as string) || '',
        })
        if (this.knowledge()) {
          this.updateSafeUrl(`${environment.endpoint}/files/${this.knowledge().file_id}/stream`)
        }
      }
    })
  }

  ngOnInit(): void {}

  private updateSafeUrl(pdfSource?: string) {
    console.log(pdfSource)

    this.safePdfUrl.set(pdfSource ? this.sanitizer.bypassSecurityTrustResourceUrl(pdfSource) : null)
  }

  readonly form = this.fb.group({
    title: [''],
    description: [''],
    language: [''],
    file: [null as File | null, Validators.required],
  })

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement
    const file = input?.files?.[0]
    if (file) {
      this.form.patchValue({ file })
      this.form.get('file')?.markAsDirty()
      this.form.get('file')?.markAsTouched()
    }
  }

  removeFile(): void {
    this.form.patchValue({ file: null })
  }

  submit(): void {
    if (this.form.invalid || this.uploading) {
      this.form.markAllAsTouched()
      return
    }

    const { title, description, language, file } = this.form.value
    if (!file) {
      this.errorMessage = 'Fayl tanlanmagan'
      return
    }

    const formData = new FormData()
    formData.append('file', file)
    if (title?.trim()) {
      formData.append('title', title.trim())
    }
    if (title?.trim()) {
      formData.append('description', description.trim())
    }
    if (language) {
      formData.append('language', language)
    }

    this.uploading = true
    this.errorMessage = null

    this.knowledgeService
      .uploadDocument(formData)
      .pipe(
        finalize(() => {
          this.uploading = false
        }),
      )
      .subscribe({
        next: (response) => {
          this.snackBar.open(`"${response.title}" hujjati yuklandi`, 'OK', {
            duration: 3000,
          })
        },
        error: (error) => {
          const backendMessage = error?.error?.message
          this.errorMessage =
            typeof backendMessage === 'string' ? backendMessage : 'Yuklashda xatolik yuz berdi'
        },
      })
  }

  cancel(): void {
    this.router.navigate(['/costum-ai'])
  }
}
