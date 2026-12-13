import { DatePipe, DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { TemperaturePipe } from './temparature.pipe';
import { SortPipe } from './sort-pipe';

@Component({
  imports: [DatePipe, TemperaturePipe, SortPipe],
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
})  
export class AppComponent {
  currentDate = new Date();
  currentTemperaturs = {
    berlin: 4.2749812,
    newYork: 18.1214,
    paris: 72.1209001,
    chicago: 65.0775238,
  };

  historicTemperatures = [
    25, 37, 19, -4, 28, 21, 19, 28, 33, 31, 9, 11, 5, -12, -5,
  ];

  onReset(index: number) {
    this.historicTemperatures[index] = 18;

    // Using slice to create a new array with the updated value at the specified index
    // This approach ensures that the original array is not mutated, which is important for change detection in Angular
    // The spread operator is used to create a new array that includes all elements from the original array, except for the element at the specified index, which is replaced with the new value (18 in this case)
    // this.historicTemperatures = [
    //   ...this.historicTemperatures.slice(0, index),
    //   18,
    //   ...this.historicTemperatures.slice(index + 1),
    // ];

  }
}
