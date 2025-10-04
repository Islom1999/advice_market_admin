import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { MatDialog } from '@angular/material/dialog'
import { MaterialGridComponent, GridServiceMaterial, IColumn } from 'app/shared'
import { ISpDocument } from './common/sp-document.model'
import { SpDocumentService, SpDocumentGridService } from './common/sp-document.service'
import { SpDocumentFormComponent } from './sp-document-form/sp-document-form.component'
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
  private $service = inject(SpDocumentService)
  private $serviceGrid = inject(SpDocumentGridService)
  private router = inject(Router)

  columns: IColumn[] = [
    {
      field: 'name_uz',
      header: 'name_uz',
      is_filter: true,
    },
    {
      field: 'name_kr',
      header: 'name_kr',
      is_filter: true,
    },
    {
      field: 'name_ru',
      header: 'name_ru',
      is_filter: true,
    },
  ]

  onClickAdd(event: any) {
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
