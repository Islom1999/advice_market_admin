import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ITranslations, TranslationType } from './common/translations.model'
import { TranslationsGridService, TranslationsService } from './common/translations.service'
import { TranslationsFormComponent } from './translations-form/translations-form.component'
import { HasPermissionPipe } from 'app/core/auth/pipes/has_permission.pipe'

@Component({
  selector: 'app-translations',
  imports: [MaterialGridComponent, HasPermissionPipe],
  templateUrl: './translations.component.html',
  styleUrl: './translations.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: GridServiceMaterial,
      useExisting: TranslationsGridService,
    },
  ],
})
export class TranslationsComponent {
  private $service = inject(TranslationsService)
  private $serviceGrid = inject(TranslationsGridService)
  private dialog = inject(MatDialog)

  readonly title = 'admin.translations.title'
  readonly addButtonLabel = 'admin.translations.actions.add'
  readonly translationTypeOptions = Object.values(TranslationType).map((value) => ({
    value,
    label: `admin.translations.types.${value}`,
  }))
  readonly statusOptions = [
    { value: true, label: 'admin.translations.status.used' },
    { value: false, label: 'admin.translations.status.unused' },
  ]

  readonly columns: IColumn[] = [
    {
      field: 'key',
      header: 'admin.translations.columns.key',
      is_filter: true,
    },
    {
      field: 'name_uz',
      header: 'admin.translations.columns.nameUz',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'admin.translations.columns.nameRu',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'admin.translations.columns.nameKr',
      is_filter: true,
    },
    {
      field: 'translation_type',
      header: 'admin.translations.columns.type',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.translationTypeOptions,
    },
    {
      field: 'is_use',
      header: 'admin.translations.columns.status',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.statusOptions,
    },
  ]

  onClickAdd(event: any) {
    this.dialog
      .open(TranslationsFormComponent, {
        data: {},
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }

  onRowSelect(event: ITranslations) {
    this.dialog
      .open(TranslationsFormComponent, {
        data: { Translations: event },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
        }
      })
  }
}
