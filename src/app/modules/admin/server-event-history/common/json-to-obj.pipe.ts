import { Pipe, type PipeTransform } from '@angular/core'

@Pipe({
  name: 'appJsonToObj',
})
export class JsonToObjPipe implements PipeTransform {
  transform(value: string): Object {
    return JSON.parse(value)
  }
}
