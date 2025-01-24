import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-custom-dropdown',
    imports: [CommonModule, FormsModule],
    templateUrl: './custom-dropdown.component.html',
    styleUrls: ['./custom-dropdown.component.scss']
})
export class CustomDropdownComponent {
  @Input() options: { value: number; text: string|number }[] = [];
  @Input() placeholder: string = 'انتخاب کنید...';
  @Output() selectionChange = new EventEmitter<any>();

  @ViewChild('searchInput') searchInput!: ElementRef;

  selectedOptionText: string = '';
  searchTerm: string = '';
  isOpen: boolean = false;
  highlightedIndex: number = -1;

  toggleDropdown() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      setTimeout(() => this.searchInput.nativeElement.focus(), 0);
    }
  }

  onKeydown(event: KeyboardEvent) {
    const items = this.filteredOptions();

    if (event.key === 'ArrowDown') {
      this.highlightedIndex = (this.highlightedIndex + 1) % items.length;
      event.preventDefault();
    } else if (event.key === 'ArrowUp') {
      this.highlightedIndex = (this.highlightedIndex - 1 + items.length) % items.length;
      event.preventDefault();
    } else if (event.key === 'Enter') {
      if (this.highlightedIndex >= 0 && this.highlightedIndex < items.length) {
        this.selectOption(items[this.highlightedIndex]);
      }
    }
  }

  filteredOptions() {
    if (!this.searchTerm) {
      return this.options;
    }
    const term = this.searchTerm.toLowerCase();
    return this.options.filter(option => {
      // بررسی نوع و تبدیل به string
      const text = typeof option.text === 'string' ? option.text : option.text.toString();
      return text.toLowerCase().includes(term);})
  }

  selectOption(option: any) {
    this.selectedOptionText = option.text;
    this.isOpen = false;
    this.selectionChange.emit(option);
  }

  @HostListener('document:click', ['$event'])
  closeDropdown(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown-container')) {
      this.isOpen = false;
    }
  }
}