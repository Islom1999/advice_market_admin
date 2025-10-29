import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core'
import { CommonModule } from '@angular/common'
import { ActivatedRoute, Router } from '@angular/router'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { MatCardModule } from '@angular/material/card'
import { MatTabsModule } from '@angular/material/tabs'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatSelectModule } from '@angular/material/select'
import { MatTableModule } from '@angular/material/table'
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'
import { MatDialog } from '@angular/material/dialog'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { WrapperBasicComponent } from 'app/shared'
import {
  IAddBalanceRequest,
  IClientAdviceFile,
  IClientAdviceService,
  IClientGenerateDocument,
  IClientOrder,
  IClientUser,
  IClientUserUpdateDto,
} from '../common/client-user.model'
import { ClientUserService } from '../common/client-user.service'
import { ModerationType } from 'app/shared/enums/moderation-type.enum'
import { UserRole } from 'app/shared/enums/user-role.enum'
import { OrderType } from 'app/shared/enums/order-type.enum'
import { ServerEventHistoryService } from 'app/modules/admin/server-event-history/common/server-event-history.service'
import { IServerEventHistory } from 'app/modules/admin/server-event-history/common/server-event-history.model'
import { TransactionsService } from 'app/modules/admin/transactions/common/transactions.service'
import { ITransaction } from 'app/modules/admin/transactions/common/transactions.model'
import { ClientUserServiceDialogComponent } from './client-user-service-dialog/client-user-service-dialog.component'
import { ClientUserDocumentDialogComponent } from './client-user-document-dialog/client-user-document-dialog.component'
import { JsonToObjPipe } from '../../server-event-history/common/json-to-obj.pipe'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'

@Component({
  selector: 'app-client-user-info',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    WrapperBasicComponent,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTabsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    JsonToObjPipe,
    TranslocoPipe,
  ],
  templateUrl: './client-user-info.component.html',
  styleUrl: './client-user-info.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientUserInfoComponent {
  private route = inject(ActivatedRoute)
  private router = inject(Router)
  private fb = inject(FormBuilder)
  private snackBar = inject(MatSnackBar)
  private destroyRef = inject(DestroyRef)
  private clientUserService = inject(ClientUserService)
  private serverEventHistoryService = inject(ServerEventHistoryService)
  private transactionsService = inject(TransactionsService)
  private transloco = inject(TranslocoService)
  private dialog = inject(MatDialog)

  private userId = signal<string | null>(null)

  readonly user = signal<IClientUser | null>(null)
  readonly isLoading = signal<boolean>(true)
  readonly isSaving = signal<boolean>(false)
  readonly isAddingBalance = signal<boolean>(false)
  readonly deletingServiceId = signal<string | null>(null)
  readonly deletingDocumentId = signal<string | null>(null)

  readonly orders = signal<IClientOrder[]>([])
  readonly ordersLoading = signal<boolean>(false)
  readonly ordersTotal = signal<number>(0)
  readonly ordersPageIndex = signal<number>(0)
  readonly ordersPageSize = signal<number>(10)
  readonly ordersInitialized = signal<boolean>(false)

  readonly histories = signal<IServerEventHistory[]>([])
  readonly historiesLoading = signal<boolean>(false)
  readonly historiesTotal = signal<number>(0)
  readonly historiesPageIndex = signal<number>(0)
  readonly historiesPageSize = signal<number>(10)
  readonly historiesInitialized = signal<boolean>(false)

  readonly transactions = signal<ITransaction[]>([])
  readonly transactionsLoading = signal<boolean>(false)
  readonly transactionsTotal = signal<number>(0)
  readonly transactionsPageIndex = signal<number>(0)
  readonly transactionsPageSize = signal<number>(10)
  readonly transactionsInitialized = signal<boolean>(false)

  readonly moderationOptions = Object.values(ModerationType).map((value) => ({
    value,
    label: this.translateModeration(String(value)),
  }))
  readonly roleOptions = Object.values(UserRole).map((value) => ({
    value,
    label: this.translateRole(String(value)),
  }))

  readonly getModerationLabel = (value: ModerationType | string | null | undefined) =>
    value ? this.translateModeration(String(value)) : '-'

  readonly getRoleLabel = (value: UserRole | string | null | undefined) =>
    value ? this.translateRole(String(value)) : '-'

  readonly getOrderTypeLabel = (value: OrderType | string | null | undefined) =>
    value ? this.translateOrderType(String(value)) : '-'

  readonly services = computed<IClientAdviceService[]>(
    () => this.user()?.client_advice_service ?? [],
  )
  readonly uploadedDocuments = computed<IClientAdviceFile[]>(
    () => this.user()?.client_advice_files ?? [],
  )
  readonly generatedDocuments = computed<IClientGenerateDocument[]>(
    () => this.user()?.client_generate_documents ?? [],
  )

  readonly serviceDisplayedColumns = ['service', 'category', 'price', 'actions']
  readonly documentDisplayedColumns = ['title', 'description', 'file', 'actions']
  readonly generatedDocumentDisplayedColumns = ['title', 'type', 'file', 'updated_at', 'actions']
  readonly ordersDisplayedColumns = ['order_type', 'price', 'document', 'premium', 'created_at']
  readonly historyDisplayedColumns = ['history_type_label', 'key', 'value', 'created_at']
  readonly transactionDisplayedColumns = [
    'trans_id',
    'provider_label',
    'amount',
    'status_label',
    'created_at',
  ]

  readonly profileForm = this.fb.group({
    fullname: [''],
    phone: [''],
    email: ['', [Validators.email]],
    pinfl: [''],
    moderation_type: [null as ModerationType | null],
    role: [null as UserRole | null],
    experience: [''],
    description: [''],
  })

  readonly balanceForm = this.fb.group({
    balance: [null as number | null, [Validators.required, Validators.min(1)]],
  })

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const id = params.get('id')
      if (!id) {
        this.navigateBack()
        return
      }
      this.userId.set(id)
      this.ordersPageIndex.set(0)
      this.historiesPageIndex.set(0)
      this.transactionsPageIndex.set(0)
      this.loadUser(id, {
        refreshOrders: true,
        refreshHistories: true,
        refreshTransactions: true,
      })
    })
  }

  navigateBack() {
    this.router.navigate(['../'], { relativeTo: this.route })
  }

  submitProfile() {
    if (this.profileForm.invalid || !this.userId()) {
      return
    }

    const { phone, email, pinfl, moderation_type, role, fullname, description, experience } =
      this.profileForm.value

    const payload: IClientUserUpdateDto = {
      fullname: fullname?.trim(),
      phone: this.toNumericOrUndefined(phone),
      email: email?.trim() || undefined,
      pinfl: pinfl?.trim() || undefined,
      moderation_type: moderation_type ?? null,
      role: role ?? null,
      description,
      experience,
    }

    this.isSaving.set(true)
    this.clientUserService
      .updateClientUser(this.userId()!, payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.showMessage(this.translate('admin.clientUser.messages.profileUpdated'))
          this.profileForm.markAsPristine()
          this.loadUser(this.userId()!, {
            keepLoader: true,
            refreshOrders: false,
            refreshHistories: false,
            refreshTransactions: false,
          })
        },
        error: (error) => {
          console.error(error)
          this.showMessage(this.translate('admin.clientUser.messages.profileUpdateError'), true)
          this.isSaving.set(false)
        },
      })
  }

  submitBalance() {
    if (this.balanceForm.invalid || !this.userId()) {
      return
    }

    const rawValue = this.balanceForm.value.balance
    const amount = typeof rawValue === 'number' ? rawValue : Number(rawValue ?? 0)

    if (!amount || Number.isNaN(amount) || amount <= 0) {
      this.showMessage(this.translate('admin.clientUser.messages.invalidBalanceAmount'), true)
      return
    }

    const dto: IAddBalanceRequest = {
      balance: amount,
      client_user_id: this.userId()!,
    }

    this.isAddingBalance.set(true)
    this.clientUserService
      .addBalance(dto)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const successMessage =
            response.message || this.translate('admin.clientUser.messages.balanceUpdated')
          this.showMessage(successMessage)
          this.balanceForm.reset()
          this.loadUser(this.userId()!, {
            keepLoader: true,
            refreshOrders: false,
            refreshHistories: true,
            refreshTransactions: true,
          })
        },
        error: (error) => {
          console.error(error)
          this.showMessage(this.translate('admin.clientUser.messages.balanceUpdateError'), true)
          this.isAddingBalance.set(false)
        },
      })
  }

  openAddServiceDialog() {
    if (!this.userId()) {
      return
    }

    this.dialog
      .open(ClientUserServiceDialogComponent, {
        width: '480px',
        disableClose: true,
        data: { clientUserId: this.userId()! },
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (result === 'created' && this.userId()) {
          this.showMessage(this.translate('admin.clientUser.messages.serviceCreated'))
          this.loadUser(this.userId()!, {
            keepLoader: true,
            refreshOrders: false,
            refreshHistories: false,
            refreshTransactions: false,
          })
        }
      })
  }

  openEditServiceDialog(service: IClientAdviceService) {
    if (!this.userId()) {
      return
    }

    this.dialog
      .open(ClientUserServiceDialogComponent, {
        width: '480px',
        disableClose: true,
        data: { clientUserId: this.userId()!, service },
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (result === 'updated' && this.userId()) {
          this.showMessage(this.translate('admin.clientUser.messages.serviceUpdated'))
          this.loadUser(this.userId()!, {
            keepLoader: true,
            refreshOrders: false,
            refreshHistories: false,
            refreshTransactions: false,
          })
        }
      })
  }

  removeService(serviceId: string) {
    if (!serviceId || this.deletingServiceId() === serviceId) {
      return
    }

    this.deletingServiceId.set(serviceId)
    this.clientUserService
      .deleteClientAdviceService(serviceId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.showMessage(this.translate('admin.clientUser.messages.serviceDeleted'))
          if (this.userId()) {
            this.loadUser(this.userId()!, {
              keepLoader: true,
              refreshOrders: false,
              refreshHistories: false,
              refreshTransactions: false,
            })
          } else {
            this.deletingServiceId.set(null)
          }
        },
        error: (error) => {
          console.error(error)
          this.deletingServiceId.set(null)
          this.showMessage(this.translate('admin.clientUser.messages.serviceDeleteError'), true)
        },
      })
  }

  openAddDocumentDialog() {
    if (!this.userId()) {
      return
    }

    this.dialog
      .open(ClientUserDocumentDialogComponent, {
        width: '520px',
        disableClose: true,
        data: { clientUserId: this.userId()! },
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (result === 'created' && this.userId()) {
          this.showMessage(this.translate('admin.clientUser.messages.documentCreated'))
          this.loadUser(this.userId()!, {
            keepLoader: true,
            refreshOrders: false,
            refreshHistories: false,
            refreshTransactions: false,
          })
        }
      })
  }

  openEditDocumentDialog(document: IClientAdviceFile) {
    if (!this.userId()) {
      return
    }

    this.dialog
      .open(ClientUserDocumentDialogComponent, {
        width: '520px',
        disableClose: true,
        data: { clientUserId: this.userId()!, document },
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (result === 'updated' && this.userId()) {
          this.showMessage(this.translate('admin.clientUser.messages.documentUpdated'))
          this.loadUser(this.userId()!, {
            keepLoader: true,
            refreshOrders: false,
            refreshHistories: false,
            refreshTransactions: false,
          })
        }
      })
  }

  removeDocument(documentId: string) {
    if (!documentId || this.deletingDocumentId() === documentId) {
      return
    }

    this.deletingDocumentId.set(documentId)
    this.clientUserService
      .deleteClientAdviceFile(documentId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.showMessage(this.translate('admin.clientUser.messages.documentDeleted'))
          if (this.userId()) {
            this.loadUser(this.userId()!, {
              keepLoader: true,
              refreshOrders: false,
              refreshHistories: false,
              refreshTransactions: false,
            })
          } else {
            this.deletingDocumentId.set(null)
          }
        },
        error: (error) => {
          console.error(error)
          this.deletingDocumentId.set(null)
          this.showMessage(this.translate('admin.clientUser.messages.documentDeleteError'), true)
        },
      })
  }

  openGeneratedDocument(document: IClientGenerateDocument) {
    if (!document?.file_id) {
      this.showMessage(this.translate('admin.clientUser.messages.documentFileMissing'), true)
      return
    }

    const baseUrl = this.clientUserService.baseApi.apiBaseUrl.replace(/\/$/, '')
    const fileUrl = `${baseUrl}/files/${document.file_id}/stream`

    try {
      window.open(fileUrl, '_blank', 'noopener')
    } catch (error) {
      console.error(error)
      this.showMessage(this.translate('admin.clientUser.messages.documentOpenError'), true)
    }
  }

  canPreviewGeneratedDocument(document: IClientGenerateDocument | null | undefined) {
    if (!document?.file_id) {
      return false
    }

    const fileType = (document.file_type || '').toString().toLowerCase()
    return fileType === 'pdf'
  }

  onOrdersPageChange(event: PageEvent) {
    this.loadOrders({ pageIndex: event.pageIndex, pageSize: event.pageSize })
  }

  onHistoriesPageChange(event: PageEvent) {
    this.loadHistories({ pageIndex: event.pageIndex, pageSize: event.pageSize })
  }

  onTransactionsPageChange(event: PageEvent) {
    this.loadTransactions({ pageIndex: event.pageIndex, pageSize: event.pageSize })
  }

  trackById = (_: number, item: { id: string }) => item.id

  private loadUser(
    id: string,
    options?: {
      keepLoader?: boolean
      refreshOrders?: boolean
      refreshHistories?: boolean
      refreshTransactions?: boolean
    },
  ) {
    if (!options?.keepLoader) {
      this.isLoading.set(true)
    }

    this.clientUserService
      .getById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (user) => {
          this.user.set(user)
          this.patchForms(user)
          this.isLoading.set(false)
          this.isSaving.set(false)
          this.isAddingBalance.set(false)
          this.deletingServiceId.set(null)
          this.deletingDocumentId.set(null)

          const shouldRefreshOrders = options?.refreshOrders ?? !this.ordersInitialized()
          if (shouldRefreshOrders && this.userId()) {
            const targetPageIndex = options?.refreshOrders ? 0 : this.ordersPageIndex()
            this.loadOrders({
              pageIndex: targetPageIndex,
              pageSize: this.ordersPageSize(),
            })
          }

          const shouldRefreshHistories = options?.refreshHistories ?? !this.historiesInitialized()
          if (shouldRefreshHistories && this.userId()) {
            const targetPageIndex = options?.refreshHistories ? 0 : this.historiesPageIndex()
            this.loadHistories({
              pageIndex: targetPageIndex,
              pageSize: this.historiesPageSize(),
            })
          }

          const shouldRefreshTransactions =
            options?.refreshTransactions ?? !this.transactionsInitialized()
          if (shouldRefreshTransactions && this.userId()) {
            const targetPageIndex = options?.refreshTransactions ? 0 : this.transactionsPageIndex()
            this.loadTransactions({
              pageIndex: targetPageIndex,
              pageSize: this.transactionsPageSize(),
            })
          }
        },
        error: (error) => {
          console.error(error)
          this.showMessage(this.translate('admin.clientUser.messages.userLoadError'), true)
          this.isLoading.set(false)
          this.isSaving.set(false)
          this.isAddingBalance.set(false)
          this.deletingServiceId.set(null)
          this.deletingDocumentId.set(null)
        },
      })
  }

  private loadOrders(options?: { pageIndex?: number; pageSize?: number }) {
    if (!this.userId()) {
      return
    }

    const pageIndex = options?.pageIndex ?? this.ordersPageIndex()
    const pageSize = options?.pageSize ?? this.ordersPageSize()

    this.ordersLoading.set(true)
    this.clientUserService
      .getClientOrders(this.userId()!, pageIndex + 1, pageSize)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.ordersPageIndex.set(pageIndex)
          this.ordersPageSize.set(pageSize)
          this.orders.set(response.data ?? [])
          this.ordersTotal.set(response.count ?? 0)
          this.ordersLoading.set(false)
          this.ordersInitialized.set(true)
        },
        error: (error) => {
          console.error(error)
          this.orders.set([])
          this.ordersTotal.set(0)
          this.ordersLoading.set(false)
          this.showMessage(this.translate('admin.clientUser.messages.ordersLoadError'), true)
        },
      })
  }

  private loadHistories(options?: { pageIndex?: number; pageSize?: number }) {
    if (!this.userId()) {
      return
    }

    const pageIndex = options?.pageIndex ?? this.historiesPageIndex()
    const pageSize = options?.pageSize ?? this.historiesPageSize()

    this.historiesLoading.set(true)
    this.serverEventHistoryService
      .getAllPagination({
        first: (pageIndex + 1) * pageSize,
        rows: pageSize,
        filters: { user_id: { value: this.userId()! } },
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.historiesPageIndex.set(pageIndex)
          this.historiesPageSize.set(pageSize)
          this.histories.set(
            (response.data ?? []).map((item) => ({
              ...item,
              value:
                item?.value && typeof item.value === 'object'
                  ? JSON.stringify(item.value)
                  : item.value,
            })),
          )
          this.historiesTotal.set(response.count ?? 0)
          this.historiesLoading.set(false)
          this.historiesInitialized.set(true)
        },
        error: (error) => {
          console.error(error)
          this.histories.set([])
          this.historiesTotal.set(0)
          this.historiesLoading.set(false)
          this.showMessage(this.translate('admin.clientUser.messages.historyLoadError'), true)
        },
      })
  }

  private loadTransactions(options?: { pageIndex?: number; pageSize?: number }) {
    if (!this.userId()) {
      return
    }

    const pageIndex = options?.pageIndex ?? this.transactionsPageIndex()
    const pageSize = options?.pageSize ?? this.transactionsPageSize()

    this.transactionsLoading.set(true)
    this.transactionsService
      .getAllPagination({
        first: (pageIndex + 1) * pageSize,
        rows: pageSize,
        filters: { user_id: { value: this.userId()! } },
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.transactionsPageIndex.set(pageIndex)
          this.transactionsPageSize.set(pageSize)
          this.transactions.set(
            (response.data ?? []).map((item) => ({
              ...item,
            })),
          )
          this.transactionsTotal.set(response.count ?? 0)
          this.transactionsLoading.set(false)
          this.transactionsInitialized.set(true)
        },
        error: (error) => {
          console.error(error)
          this.transactions.set([])
          this.transactionsTotal.set(0)
          this.transactionsLoading.set(false)
          this.showMessage(this.translate('admin.clientUser.messages.transactionsLoadError'), true)
        },
      })
  }

  private patchForms(user: IClientUser) {
    this.profileForm.patchValue({
      phone: user.phone ? String(user.phone) : '',
      email: user.email ?? '',
      pinfl: user.pinfl ?? '',
      moderation_type: user.moderation_type ?? null,
      role: user.role ?? null,
    })
    this.profileForm.markAsPristine()
    this.balanceForm.reset()
  }

  private toNumericOrUndefined(value?: string | null) {
    if (!value) {
      return undefined
    }

    const digits = value.replace(/[^\d]/g, '')
    if (!digits) {
      return undefined
    }

    const parsed = Number(digits)
    return Number.isNaN(parsed) ? undefined : parsed
  }

  private translate(key: string, params?: Record<string, unknown>) {
    return this.transloco.translate(key, params)
  }

  private translateEnum(prefix: string, value: string) {
    if (!value) return ''
    const key = `${prefix}.${value}`
    const translated = this.translate(key)
    return translated === key ? value : translated
  }

  private translateModeration(value: string) {
    return this.translateEnum('admin.clientUser.moderation', value)
  }

  private translateRole(value: string) {
    return this.translateEnum('admin.clientUser.roles', value)
  }

  private translateOrderType(value: string) {
    return this.translateEnum('admin.clientUser.orders.types', value)
  }

  private translateHistoryType(value: string) {
    return this.translateEnum('admin.clientUser.history.types', value)
  }

  private translateProvider(value: string) {
    return this.translateEnum('admin.clientUser.transactions.providers', value)
  }

  private translateTransactionStatus(value: string) {
    return this.translateEnum('admin.clientUser.transactions.statuses', value)
  }

  private showMessage(message: string, isError = false) {
    this.snackBar.open(message, this.translate('admin.common.actions.close'), {
      duration: isError ? 4000 : 2500,
      panelClass: isError ? ['snackbar-error'] : ['snackbar-success'],
    })
  }
}
