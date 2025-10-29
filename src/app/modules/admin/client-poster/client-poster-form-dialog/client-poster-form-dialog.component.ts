import { CommonModule } from '@angular/common'
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Inject,
  ViewChild,
  inject,
  signal,
} from '@angular/core'
import { FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms'
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog'
import { MatButtonModule } from '@angular/material/button'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatSelectModule } from '@angular/material/select'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
  MatAutocompleteTrigger,
} from '@angular/material/autocomplete'
import { MatOptionModule } from '@angular/material/core'
import { MatDatepickerModule } from '@angular/material/datepicker'
import { MatNativeDateModule } from '@angular/material/core'
import { MatIconModule } from '@angular/material/icon'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { debounceTime, distinctUntilChanged } from 'rxjs/operators'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'
import { UploadFileComponent } from 'app/shared/components/upload-file/upload-file.component'
import {
  IUploadFile,
  UploadFileData,
} from 'app/shared/components/upload-file/common/upload-file.model'
import { ClientPosterService } from '../common/client-poster.service'
import { IClientPoster } from '../common/client-poster.model'
import { UserRole } from 'app/shared/enums/user-role.enum'
import { ClientUserService } from '../../client-user/common/client-user.service'

type ClientPosterFormData = {
  poster?: IClientPoster | null
}

type ClientPosterPayload = Partial<IClientPoster> & {
  title: string
  description: string
  fullname: string
  phone: number
  role: string
  client_user_id: string
}

type ClientUserOption = {
  id: string
  fullname: string
  phone: string
  displayPhone: string
}

@Component({
  selector: 'app-client-poster-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatOptionModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    UploadFileComponent,
    TranslocoPipe,
    MatProgressSpinnerModule,
  ],
  templateUrl: './client-poster-form-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientPosterFormDialogComponent implements AfterViewInit {
  @ViewChild(MatAutocompleteTrigger) private userAutocompleteTrigger?: MatAutocompleteTrigger

  private dialogRef = inject(MatDialogRef<ClientPosterFormDialogComponent>)
  private destroyRef = inject(DestroyRef)
  private fb = inject(FormBuilder)
  private transloco = inject(TranslocoService)
  private clientPosterService = inject(ClientPosterService)
  private clientUserService = inject(ClientUserService)

  readonly isSaving = signal(false)
  readonly error = signal<string | null>(null)
  readonly roleOptions = Object.values(UserRole).map((value) => ({
    value,
    label: `admin.clientUser.roles.${value}`,
  }))

  readonly users = signal<ClientUserOption[]>([])
  readonly isUsersLoading = signal(false)
  readonly usersHasMore = signal(false)
  readonly selectedUser = signal<ClientUserOption | null>(null)

  private phoneValidator: ValidatorFn = (control) => {
    const raw = control.value as string | null | undefined
    if (raw === null || raw === undefined || raw === '') {
      return null
    }
    const digits = this.extractDigits(raw)
    if (!digits) {
      return null
    }
    return digits.length === 9 ? null : { invalidFormat: true }
  }

  readonly form = this.fb.group({
    file_image_id: [''],
    title: ['', Validators.required],
    description: ['', Validators.required],
    fullname: ['', Validators.required],
    phone: ['', [Validators.required, this.phoneValidator]],
    price: [''],
    preferred_date_from: [null as Date | null],
    preferred_date_to: [null as Date | null],
    role: [UserRole.ADVICE, Validators.required],
    client_user_id: ['', Validators.required],
  })

  readonly clientUserControl = this.fb.control<string | ClientUserOption>('')

  readonly uploadUrl = `${this.clientPosterService.baseApi.apiBaseUrl}/admin/client-poster/upload/file`
  uploadFiles: UploadFileData[] = []

  private usersPage = 1
  private usersTotal = 0
  private usersSearchTerm = ''
  private readonly usersPageSize = 20
  private readonly usersPanelScrollHandler = this.onUsersPanelScrolled.bind(this)

  constructor(@Inject(MAT_DIALOG_DATA) private data: ClientPosterFormData) {
    if (data?.poster) {
      this.patchForm(data.poster)
    }
  }

  get isEdit(): boolean {
    return !!this.data?.poster?.id
  }

  get dialogTitle(): string {
    return this.isEdit ? 'admin.clientPoster.form.editTitle' : 'admin.clientPoster.form.createTitle'
  }

  ngAfterViewInit(): void {
    this.clientUserControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef), debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        if (typeof value === 'string') {
          this.form.patchValue({ client_user_id: '' }, { emitEvent: false })
          this.selectedUser.set(null)
          this.usersSearchTerm = value.trim()
          this.loadUsers(true)
        }
      })
  }

  save(): void {
    this.form.markAllAsTouched()
    this.clientUserControl.markAsTouched()
    const hasClientUser = this.ensureClientUserSelection()
    if (this.form.invalid || !hasClientUser || this.isSaving()) {
      this.form.updateValueAndValidity({ emitEvent: false })
      return
    }

    let payload: ClientPosterPayload
    try {
      payload = this.buildPayload()
    } catch (error) {
      console.error(error)
      const phoneControl = this.form.get('phone')
      phoneControl?.setErrors({ invalidFormat: true })
      phoneControl?.markAsTouched()
      return
    }

    this.isSaving.set(true)
    this.error.set(null)

    const request$ =
      this.isEdit && this.data.poster
        ? this.clientPosterService.update(this.data.poster.id, payload)
        : this.clientPosterService.create(payload)

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (poster) => {
        this.isSaving.set(false)
        this.dialogRef.close({ saved: true, poster })
      },
      error: (err) => {
        console.error(err)
        const backendMessage = err?.error?.message
        const message = Array.isArray(backendMessage)
          ? backendMessage.join(', ')
          : (backendMessage ?? 'admin.common.errors.unknown')
        const translated =
          typeof message === 'string' && message.startsWith('admin.')
            ? this.transloco.translate(message)
            : message
        this.error.set(translated)
        this.isSaving.set(false)
      },
    })
  }

  onUsersOpened(): void {
    this.attachUsersPanelListener()
    if (!this.users().length) {
      this.loadUsers(true)
    }
  }

  onUsersClosed(): void {
    this.detachUsersPanelListener()
  }

  onUserFieldFocus(): void {
    if (!this.users().length && !this.isUsersLoading()) {
      this.loadUsers(true)
    }
  }

  onUserSelected(event: MatAutocompleteSelectedEvent): void {
    const option = event.option.value as ClientUserOption
    if (!option?.id) {
      return
    }
    this.selectedUser.set(option)
    this.form.patchValue({ client_user_id: option.id }, { emitEvent: false })
    this.clientUserControl.setValue(option, { emitEvent: false })
    this.clientUserControl.setErrors(null)
  }

  clearSelectedUser(event: MouseEvent): void {
    event.stopPropagation()
    this.selectedUser.set(null)
    this.clientUserControl.setValue('', { emitEvent: false })
    this.form.patchValue({ client_user_id: '' }, { emitEvent: false })
    this.clientUserControl.markAsTouched()
    this.clientUserControl.setErrors({ required: true })
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement | null
    if (!input) {
      return
    }
    const digits = this.extractDigits(input.value).slice(0, 9)
    const formatted = this.updatePhoneControlFromDigits(digits)
    if (input.value !== formatted) {
      input.value = formatted
    }
  }

  fileSelected(files: UploadFileData[]): void {
    this.uploadFiles = files ?? []
    const fileId = this.uploadFiles[0]?.uploadData?.id ?? ''
    this.form.patchValue({ file_image_id: fileId }, { emitEvent: false })
  }

  getInitialFiles(): { id: string }[] {
    const id = this.uploadFiles?.[0]?.uploadData?.id || this.form.get('file_image_id')?.value
    return id ? [{ id }] : []
  }

  displayUser(option: string | ClientUserOption | null): string {
    if (!option) {
      return ''
    }
    if (typeof option === 'string') {
      return option
    }
    const name = option.fullname?.trim() || option.id
    const phone = option.displayPhone ? ` ${option.displayPhone}` : ''
    return `${name}${phone}`
  }

  close(): void {
    if (!this.isSaving()) {
      this.dialogRef.close(false)
    }
  }

  private patchForm(poster: IClientPoster): void {
    const phoneDigits = this.extractDigits(poster.phone)
    this.form.patchValue({
      file_image_id: poster.file_image_id || '',
      title: poster.title || '',
      description: poster.description || poster.dascription || '',
      fullname: poster.fullname || '',
      price: poster.price != null ? String(poster.price) : '',
      preferred_date_from: this.normalizeToDate(poster.preferred_date_from),
      preferred_date_to: this.normalizeToDate(poster.preferred_date_to),
      role: poster.role || UserRole.ADVICE,
      client_user_id: poster.client_user_id || '',
    })
    this.updatePhoneControlFromDigits(phoneDigits)

    if (poster.client_user_id) {
      const clientPhoneDigits = this.extractDigits(poster.client_user?.phone ?? poster.phone)
      const option: ClientUserOption = {
        id: poster.client_user_id,
        fullname: poster.client_user?.fullname || poster.fullname || '',
        phone: clientPhoneDigits,
        displayPhone: this.formatPhoneNumber(clientPhoneDigits),
      }
      this.selectedUser.set(option)
      this.clientUserControl.setValue(option, { emitEvent: false })
      this.clientUserControl.setErrors(null)
      if (!this.users().some((item) => item.id === option.id)) {
        this.users.set([...this.users(), option])
      }
    }

    if (poster.file_image_id) {
      this.uploadFiles = [
        {
          file: null,
          uploadData: { id: poster.file_image_id } as IUploadFile,
        },
      ]
    }
  }

  private buildPayload(): ClientPosterPayload {
    const value = this.form.getRawValue()

    const phoneDigits = this.extractDigits(value.phone)
    const price = value.price ? value.price.toString().trim() : ''
    if (phoneDigits.length !== 9) {
      throw new Error('Invalid phone number format')
    }
    const phoneNumber = Number(phoneDigits)

    return {
      file_image_id: value.file_image_id?.trim() || undefined,
      title: value.title.trim(),
      description: value.description.trim(),
      fullname: value.fullname.trim(),
      phone: phoneNumber,
      price: price ? Number(price) : undefined,
      preferred_date_from: value.preferred_date_from ? value.preferred_date_from : undefined,
      preferred_date_to: value.preferred_date_to ? value.preferred_date_to : undefined,
      role: value.role,
      client_user_id: value.client_user_id.trim(),
    }
  }

  private normalizeToDate(value: string | Date | null | undefined): Date | null {
    if (!value) {
      return null
    }
    const date = value instanceof Date ? value : new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
  }

  private loadUsers(reset = false): void {
    if (this.isUsersLoading()) {
      return
    }

    if (!reset && !this.usersHasMore()) {
      return
    }

    if (reset) {
      this.usersPage = 1
      this.usersTotal = 0
      this.users.set([])
      this.usersHasMore.set(false)
    }

    const page = this.usersPage
    this.isUsersLoading.set(true)
    this.clientUserService
      .getAllPagination({
        first: page * this.usersPageSize,
        rows: this.usersPageSize,
        filters: { fullname: { value: this.usersSearchTerm || null } },
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const result = response?.data || []
          const mapped: ClientUserOption[] = result.map((user) => {
            const phoneDigits = this.extractDigits(user.phone)
            return {
              id: user.id,
              fullname: user.fullname?.trim() || '',
              phone: phoneDigits,
              displayPhone: this.formatPhoneNumber(phoneDigits),
            }
          })

          const existing = reset ? [] : this.users()
          const combined: ClientUserOption[] = [
            ...existing,
            ...mapped.filter((item) => !existing.some((ex) => ex.id === item.id)),
          ]
          this.users.set(combined)

          this.usersTotal = Number(response?.count ?? combined.length)
          this.usersHasMore.set(combined.length < this.usersTotal)
          if (mapped.length > 0) {
            this.usersPage = page + 1
          }
          this.isUsersLoading.set(false)
        },
        error: (error) => {
          console.error(error)
          this.isUsersLoading.set(false)
        },
      })
  }

  private attachUsersPanelListener(): void {
    const panel = this.getAutocompletePanelElement()
    if (!panel) {
      setTimeout(() => this.attachUsersPanelListener(), 0)
      return
    }
    panel.addEventListener('scroll', this.usersPanelScrollHandler)
  }

  private detachUsersPanelListener(): void {
    const panel = this.getAutocompletePanelElement()
    if (panel) {
      panel.removeEventListener('scroll', this.usersPanelScrollHandler)
    }
  }

  private onUsersPanelScrolled(event: Event): void {
    const target = event.target as HTMLElement | null
    if (!target || this.isUsersLoading() || !this.usersHasMore()) {
      return
    }

    const threshold = 48
    if (target.scrollTop + target.clientHeight >= target.scrollHeight - threshold) {
      this.loadUsers(false)
    }
  }

  private getAutocompletePanelElement(): HTMLElement | null {
    return (
      (this.userAutocompleteTrigger?.autocomplete?.panel?.nativeElement as HTMLElement | null) ||
      null
    )
  }

  private ensureClientUserSelection(): boolean {
    const id = this.form.get('client_user_id')?.value?.trim()
    if (!id) {
      this.clientUserControl.markAsTouched()
      this.clientUserControl.setErrors({ required: true })
      return false
    }
    if (this.clientUserControl.hasError('required')) {
      this.clientUserControl.setErrors(null)
    }
    return true
  }

  private extractDigits(value: unknown): string {
    if (value === null || value === undefined) {
      return ''
    }
    const stringValue = typeof value === 'number' ? value.toString() : String(value)
    return stringValue.replace(/\D/g, '')
  }

  private formatPhoneNumber(raw: string): string {
    const digits = this.extractDigits(raw)
    if (!digits) {
      return ''
    }

    const part1 = digits.slice(0, 2)
    const part2 = digits.slice(2, 5)
    const part3 = digits.slice(5, 7)
    const part4 = digits.slice(7, 9)

    let formatted = `(${part1}`
    if (part1.length === 2) {
      formatted += ')'
    }

    if (part2) {
      formatted += `${part1.length === 2 ? ' ' : ''}${part2}`
    }

    if (part3) {
      formatted += ` ${part3}`
    }

    if (part4) {
      formatted += ` ${part4}`
    }

    return formatted.trimEnd()
  }

  private updatePhoneControlFromDigits(digits: string): string {
    const control = this.form.get('phone')
    if (!control) {
      return ''
    }

    const formatted = this.formatPhoneNumber(digits)
    control.setValue(formatted, { emitEvent: false })
    control.updateValueAndValidity({ emitEvent: false })
    return formatted
  }
}
