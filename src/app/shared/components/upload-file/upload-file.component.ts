import { CommonModule, NgIf } from '@angular/common'
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  ViewChild,
} from '@angular/core'
import { MatIconModule } from '@angular/material/icon'
import { Constants } from 'app/core/config/constant.config'
import { FileType } from 'app/shared/enums/file_type'
import { UploadFileService } from './common/upload-file.service'
import { IUploadFile, UploadFileData } from './common/upload-file.model'

@Component({
  selector: 'app-upload-file',
  imports: [MatIconModule, NgIf],
  templateUrl: './upload-file.component.html',
  styleUrl: './upload-file.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UploadFileComponent implements OnChanges {
  @Input() multiple: boolean = false
  @Input() acceptType: FileType = FileType.image
  @Input() maxSizeOverride?: number // parent orqali max size berish
  @Input() uploadUrl?: string = '' // parent orqali upload URL berish
  @Input() files?: { id: string }[] = [] // parent orqali upload URL berish
  @Output() fileSelected = new EventEmitter<UploadFileData[]>()

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>
  // selectedFiles: File[] = []
  selectedFiles: UploadFileData[] = []

  FILE_MAX_SIZE = Constants.FILE_MAX_SIZE
  FILE_ALLOWED_MIMES = Constants.FILE_ALLOWED_MIMES

  public _fileService = inject(UploadFileService)

  ngOnChanges() {
    if (this.files) {
      this.selectedFiles = this.files.map((file) => ({
        file: null,
        uploadData: { id: file.id } as IUploadFile,
      }))
    }
  }

  focusFileInput() {
    this.fileInput.nativeElement.click()
  }

  getFilePreview(file: UploadFileData): string | null {
    return `${this._fileService.baseFileUrl}/${file.uploadData?.id}/stream`
  }

  removeFile(file: UploadFileData) {
    this.selectedFiles = this.selectedFiles.filter((f) => f !== file)
    this.fileSelected.emit(this.selectedFiles)
  }

  clearFiles() {
    this.selectedFiles = []
    this.fileInput.nativeElement.value = ''
    this.fileSelected.emit([])
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement
    if (!input.files) return

    const files = Array.from(input.files)
    const validFiles: File[] = []

    for (const file of files) {
      const type = this.detectFileType(file)
      if (!type) continue

      const maxSize = this.maxSizeOverride ?? this.FILE_MAX_SIZE[FileType.image]
      if (file?.size > maxSize) continue

      validFiles.push(file)
    }

    const uploadFile: UploadFileData[] = []
    if (this.multiple) {
      this._fileService.uploadFiles(this.uploadUrl, validFiles).subscribe((event) => {
        event.forEach((file, index) => {
          uploadFile.push({ file: validFiles[index], uploadData: file })
        })

        this.selectedFiles = [...this.selectedFiles, ...uploadFile]
        this.fileSelected.emit(this.selectedFiles)
      })
    } else {
      this._fileService.uploadFile(this.uploadUrl, validFiles[0]).subscribe((event) => {
        uploadFile.push({ file: validFiles[0], uploadData: event })

        this.selectedFiles = [...this.selectedFiles, ...uploadFile]
        this.fileSelected.emit(this.selectedFiles)
      })
    }
  }

  private detectFileType(file: File): FileType | null {
    if (this.FILE_ALLOWED_MIMES[this.acceptType].includes(file?.type)) return this.acceptType
    return null
  }

  // getFileType(file: File): FileType | null {
  //   return this.detectFileType(file)
  // }
}
