import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ISpDocument } from './common/sp-document.model'
import { SpDocumentGridService, SpDocumentService } from './common/sp-document.service'
import { Router } from '@angular/router'

@Component({
  selector: 'app-sp-document',
  imports: [MaterialGridComponent],
  templateUrl: './sp-document.component.html',
  styleUrl: './sp-document.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    SpDocumentService,
    SpDocumentGridService,
    {
      provide: GridServiceMaterial,
      useExisting: SpDocumentGridService,
    },
  ],
})
export class SpDocumentComponent {
  private readonly router = inject(Router)

  readonly title = 'admin.spDocument.title'
  readonly columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'admin.spDocument.columns.nameUz',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'admin.spDocument.columns.nameKr',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'admin.spDocument.columns.nameRu',
      is_filter: true,
    },
  ]

  onClickAdd() {
    this.router.navigate(['/sp-document', 'add'])
    // this.dialog
    //   .open(SpDocumentFormComponent, {
    //     data: {},
    //   })
    //   .afterClosed()
    //   .subscribe((res) => {
    //     if (res) {
    //       this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
    //     }
    //   })
  }

  onRowSelect(event: ISpDocument) {
    this.router.navigate(['/sp-document', 'update', event.id])
    // this.dialog
    //   .open(SpDocumentFormComponent, {
    //     data: { district: event },
    //   })
    //   .afterClosed()
    //   .subscribe((res) => {
    //     if (res) {
    //       this.$serviceGrid.onLoadPage(this.$serviceGrid.pageEvent)
    //     }
    //   })
  }
}
