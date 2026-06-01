import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})

export class SearchPipe implements PipeTransform {

  transform(value: any[], searchText: string): any[] {

    if(!value || !searchText){

      return value;

    }

    return value.filter(emp =>

      emp.employeeName
      .toLowerCase()
      .includes(searchText.toLowerCase())

    );

  }

}