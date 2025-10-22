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
import { TranslocoService } from '@ngneat/transloco'
import { TranslocoPipe } from '@ngneat/transloco'

type LanguageOption = {
  value: string
  labelKey: string
}

@Component({
  selector: 'app-knowledge-upload-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule,
    WrapperBasicComponent,
    MatIconModule,
    TranslocoPipe,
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
  private readonly transloco = inject(TranslocoService)

  readonly languages: LanguageOption[] = [
    { value: 'uz', labelKey: 'admin.customAiKnowledge.languages.uz' },
    { value: 'ru', labelKey: 'admin.customAiKnowledge.languages.ru' },
    { value: 'en', labelKey: 'admin.customAiKnowledge.languages.en' },
    { value: 'kr', labelKey: 'admin.customAiKnowledge.languages.kr' },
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
      this.errorMessage = 'admin.customAiKnowledge.errors.fileRequired'
      return
    }

    const formData = new FormData()
    formData.append('file', file)
    if (title?.trim()) {
      formData.append('title', title.trim())
    }
    if (description?.trim()) {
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
          this.snackBar.open(
            this.transloco.translate('admin.customAiKnowledge.notifications.uploadSuccess', {
              title: response.title,
            }),
            this.transloco.translate('admin.common.actions.ok'),
            {
              duration: 3000,
            },
          )
        },
        error: (error) => {
          const backendMessage = error?.error?.message
          this.errorMessage =
            typeof backendMessage === 'string'
              ? backendMessage
              : 'admin.customAiKnowledge.errors.uploadFailed'
        },
      })
  }

  cancel(): void {
    this.router.navigate(['/costum-ai'])
  }
}
