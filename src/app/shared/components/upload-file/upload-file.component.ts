import { CommonModule, NgIf } from '@angular/common'
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core'
import { MatIconModule } from '@angular/material/icon'
import { Constants } from 'app/core/config/constant.config'
import { FileType } from 'app/shared/enums/file_type'

@Component({
  selector: 'app-upload-file',
  imports: [MatIconModule, NgIf],
  templateUrl: './upload-file.component.html',
  styleUrl: './upload-file.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UploadFileComponent {
  @Input() multiple: boolean = false
  @Input() acceptTypes: FileType[] = [FileType.image, FileType.video, FileType.pdf, FileType.word]
  @Input() maxSizeOverride?: number // parent orqali max size berish
  @Output() fileSelected = new EventEmitter<File[]>()

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>
  selectedFiles: File[] = []

  FILE_MAX_SIZE = Constants.FILE_MAX_SIZE
  FILE_ALLOWED_MIMES = Constants.FILE_ALLOWED_MIMES

  focusFileInput() {
    this.fileInput.nativeElement.click()
  }

  getFilePreview(file: File): string | null {
    if (!file) return null
    return URL.createObjectURL(file)
  }

  removeFile(file: File) {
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

    this.selectedFiles = [...this.selectedFiles, ...validFiles]
    this.fileSelected.emit(this.selectedFiles)
  }

  private detectFileType(file: File): FileType | null {
    for (const type of this.acceptTypes) {
      if (this.FILE_ALLOWED_MIMES[type].includes(file?.type)) return type
    }
    return null
  }

  getFileType(file: File): FileType | null {
    return this.detectFileType(file)
  }
}
