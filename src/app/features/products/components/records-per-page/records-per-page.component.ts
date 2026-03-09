import { Component, EventEmitter, AfterViewInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-records-per-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './records-per-page.component.html',
  styleUrl: './records-per-page.component.scss',
})
export class RecordsPerPageComponent implements AfterViewInit {
  @Output() onRecordsPerPageChange = new EventEmitter<number>();

  pageSizes = [5, 10, 20];
  selectedSize = 5;

  ngAfterViewInit(): void {
    Promise.resolve().then(() => {
      this.onRecordsPerPageChange.emit(this.selectedSize);
    });
  }

  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedSize = parseInt(target.value, 10);
    this.onRecordsPerPageChange.emit(this.selectedSize);
  }
}
