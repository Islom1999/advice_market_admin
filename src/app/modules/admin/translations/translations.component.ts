import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ITranslations, TranslationType, TranslationTypeText } from './common/translations.model'
import { TranslationsGridService, TranslationsService } from './common/translations.service'
import { TranslationsFormComponent } from './translations-form/translations-form.component'
import { HasPermissionDirective } from 'app/core/auth/directives/has-role.directive'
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

  translationType: { value: string; label: string }[] = Object.entries(TranslationType).map(
    ([key, value]) => ({ value: key, label: TranslationTypeText[value] }),
  )

  columns: IColumn[] = [
    {
      field: 'key',
      header: 'key',
      is_filter: true,
    },
    {
      field: 'name_uz',
      header: 'name_uz',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'name_ru',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'name_kr',
      is_filter: true,
    },
    {
      field: 'translation_type',
      header: 'translation_type',
      is_filter: true,
      filterType: 'select',
      filterOptions: this.translationType,
    },
    {
      field: 'is_use',
      header: 'is_use',
      is_filter: true,
      filterType: 'select',
      filterOptions: [
        { value: true, label: 'Ishlatilgan' },
        { value: false, label: 'Ishlatilmagan' },
      ],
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
