import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Inject,
  computed,
  inject,
  signal,
} from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatButtonModule } from '@angular/material/button'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { UploadFileComponent } from 'app/shared/components/upload-file/upload-file.component'
import {
  IUploadFile,
  UploadFileData,
} from 'app/shared/components/upload-file/common/upload-file.model'
import { ClientUserService } from '../../common/client-user.service'
import { IClientAdviceFile } from '../../common/client-user.model'
import { FileType } from 'app/shared/enums/file_type'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'

@Component({
  selector: 'app-client-user-document-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    UploadFileComponent,
    TranslocoPipe,
  ],
  templateUrl: './client-user-document-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientUserDocumentDialogComponent {
  private fb = inject(FormBuilder)
  private dialogRef = inject(MatDialogRef<ClientUserDocumentDialogComponent>)
  private snackBar = inject(MatSnackBar)
  private destroyRef = inject(DestroyRef)
  private clientUserService = inject(ClientUserService)
  private transloco = inject(TranslocoService)

  private readonly clientUserId: string
  readonly isUpdate: boolean
  private readonly existingDocument?: IClientAdviceFile
  fileType = FileType

  readonly isSaving = signal<boolean>(false)
  readonly uploadFiles = signal<UploadFileData[]>([])

  readonly uploadUrl = `${this.clientUserService.baseApi.apiBaseUrl}/admin/client-advice-file/upload/file`
  readonly uploadedFileRefs = computed(() =>
    this.uploadFiles()
      .filter((item) => !!item?.uploadData?.id)
      .map((item) => ({ id: item.uploadData.id })),
  )

  readonly form = this.fb.group({
    title: ['', Validators.required],
    description: [''],
  })

  constructor(
    @Inject(MAT_DIALOG_DATA)
    data: {
      clientUserId: string
      document?: IClientAdviceFile
    },
  ) {
    this.clientUserId = data.clientUserId
    this.existingDocument = data.document
    this.isUpdate = !!data.document

    if (this.existingDocument) {
      this.form.patchValue({
        title: this.existingDocument.title,
        description: this.existingDocument.description ?? '',
      })

      if (this.existingDocument.file_id) {
        this.uploadFiles.set([
          {
            file: null,
            uploadData: { id: this.existingDocument.file_id } as IUploadFile,
          },
        ])
      }
    }
  }

  onFileSelected(files: UploadFileData[]) {
    this.uploadFiles.set(files)
  }

  submit() {
    if (this.form.invalid || this.isSaving()) {
      this.form.markAllAsTouched()
      return
    }

    const fileId = this.uploadFiles()?.[0]?.uploadData?.id ?? this.existingDocument?.file_id ?? ''

    if (!fileId) {
      this.showMessage(this.transloco.translate('admin.clientUser.messages.fileRequired'), true)
      return
    }

    const { title, description } = this.form.value
    const payload = {
      title: title?.trim() ?? '',
      description: description?.trim() ?? '',
      file_id: fileId,
    }

    this.isSaving.set(true)

    const request$ = this.isUpdate
      ? this.clientUserService.updateClientAdviceFile(this.existingDocument!.id, {
          ...payload,
          client_user_id: this.existingDocument?.client_user_id ?? this.clientUserId,
        })
      : this.clientUserService.createClientAdviceFile({
          ...payload,
          client_user_id: this.clientUserId,
        })

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.isSaving.set(false)
        this.dialogRef.close(this.isUpdate ? 'updated' : 'created')
      },
      error: (error) => {
        console.error(error)
        this.isSaving.set(false)
        const errorMessage = this.transloco.translate(
          this.isUpdate
            ? 'admin.clientUser.messages.documentUpdateError'
            : 'admin.clientUser.messages.documentCreateError',
        )
        this.showMessage(errorMessage, true)
      },
    })
  }

  close() {
    if (!this.isSaving()) {
      this.dialogRef.close(false)
    }
  }

  private showMessage(message: string, isError = false) {
    this.snackBar.open(message, this.transloco.translate('admin.common.actions.close'), {
      duration: isError ? 3500 : 2200,
      panelClass: isError ? ['snackbar-error'] : ['snackbar-success'],
    })
  }
}
