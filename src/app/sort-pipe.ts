import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sort',
  // Set to false to make the pipe impure, allowing it to be re-evaluated on each change detection cycle
  pure: false, 
})
export class SortPipe implements PipeTransform {
  transform(value: string[] | number[], order: 'asc' | 'desc' = 'asc') {
    if (!value) {
      return null;
    }

    const sorted = [...value].sort((a, b) => {
      if (order === 'asc') {
        return a < b ? -1 : a > b ? 1 : 0;
      } else {
        return a > b ? -1 : a < b ? 1 : 0;
      }
    });

    return sorted;
  }
}
