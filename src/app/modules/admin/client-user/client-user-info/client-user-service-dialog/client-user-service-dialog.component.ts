import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Inject,
  inject,
  signal,
} from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatSelectModule } from '@angular/material/select'
import { MatInputModule } from '@angular/material/input'
import { MatButtonModule } from '@angular/material/button'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { forkJoin, of } from 'rxjs'
import { catchError } from 'rxjs/operators'
import { SpAdviceCategoryService } from 'app/modules/admin/sp-advice-category/common/sp-advice-category.service'
import { SpAdviceServiceService } from 'app/modules/admin/sp-advice-service/common/sp-advice-service.service'
import { ISpAdviceCategory } from 'app/modules/admin/sp-advice-category/common/sp-advice-category.model'
import { ISpAdviceService } from 'app/modules/admin/sp-advice-service/common/sp-advice-service.model'
import { ClientUserService } from '../../common/client-user.service'
import { IClientAdviceService } from '../../common/client-user.model'
import { TranslocoPipe, TranslocoService } from '@ngneat/transloco'

@Component({
  selector: 'app-client-user-service-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    TranslocoPipe,
  ],
  templateUrl: './client-user-service-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientUserServiceDialogComponent {
  private fb = inject(FormBuilder)
  private dialogRef = inject(MatDialogRef<ClientUserServiceDialogComponent>)
  private snackBar = inject(MatSnackBar)
  private destroyRef = inject(DestroyRef)
  private categoryService = inject(SpAdviceCategoryService)
  private serviceService = inject(SpAdviceServiceService)
  private clientUserService = inject(ClientUserService)
  private transloco = inject(TranslocoService)

  private readonly clientUserId: string
  readonly isUpdate: boolean
  private readonly existingService?: IClientAdviceService

  constructor(
    @Inject(MAT_DIALOG_DATA)
    private data: { clientUserId: string; service?: IClientAdviceService },
  ) {
    this.clientUserId = data.clientUserId
    this.existingService = data.service
    this.isUpdate = !!data.service

    if (this.existingService) {
      this.form.patchValue({
        sp_advice_category_id: this.existingService.sp_advice_category_id,
        sp_advice_service_id: this.existingService.sp_advice_service_id,
        price_from: this.existingService.price_from,
        price_to: this.existingService.price_to,
      })
    }

    this.loadLookups()
  }

  readonly categories = signal<ISpAdviceCategory[]>([])
  readonly services = signal<ISpAdviceService[]>([])
  readonly lookupsLoading = signal<boolean>(true)
  readonly isSaving = signal<boolean>(false)

  readonly form = this.fb.group({
    sp_advice_category_id: ['', Validators.required],
    sp_advice_service_id: ['', Validators.required],
    price_from: [null as number | null, [Validators.required, Validators.min(0)]],
    price_to: [null as number | null, [Validators.required, Validators.min(0)]],
  })

  submit() {
    if (this.form.invalid || this.isSaving()) {
      this.form.markAllAsTouched()
      return
    }

    const { sp_advice_category_id, sp_advice_service_id, price_from, price_to } = this.form.value
    const priceFrom = Number(price_from)
    const priceTo = Number(price_to)

    if (Number.isNaN(priceFrom) || Number.isNaN(priceTo)) {
      this.showMessage(this.transloco.translate('admin.clientUser.messages.invalidPrices'), true)
      return
    }

    if (priceTo < priceFrom) {
      this.showMessage(
        this.transloco.translate('admin.clientUser.messages.priceRangeInvalid'),
        true,
      )
      return
    }

    this.isSaving.set(true)
    const payload = {
      sp_advice_category_id: sp_advice_category_id as string,
      sp_advice_service_id: sp_advice_service_id as string,
      price_from: priceFrom,
      price_to: priceTo,
    }

    const request$ = this.isUpdate
      ? this.clientUserService.updateClientAdviceService(this.existingService!.id, {
          ...payload,
          client_user_id: this.existingService?.client_user_id ?? this.clientUserId,
        })
      : this.clientUserService.createClientAdviceService({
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
            ? 'admin.clientUser.messages.serviceUpdateError'
            : 'admin.clientUser.messages.serviceCreateError',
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

  private loadLookups() {
    this.lookupsLoading.set(true)
    forkJoin({
      categories: this.categoryService.getAll(),
      services: this.serviceService.getAll(),
    })
      .pipe(
        catchError((error) => {
          console.error(error)
          this.showMessage(this.transloco.translate('admin.clientUser.messages.lookupError'), true)
          return of({ categories: [], services: [] })
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(({ categories, services }) => {
        this.categories.set(categories ?? [])
        this.services.set(services ?? [])
        this.lookupsLoading.set(false)
      })
  }

  private showMessage(message: string, isError = false) {
    this.snackBar.open(message, this.transloco.translate('admin.common.actions.close'), {
      duration: isError ? 3500 : 2200,
      panelClass: isError ? ['snackbar-error'] : ['snackbar-success'],
    })
  }
}
