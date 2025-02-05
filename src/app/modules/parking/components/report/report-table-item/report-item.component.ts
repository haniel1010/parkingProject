import { Component, Input, OnInit } from '@angular/core';
import {  } from '../../../models/';
import { CurrencyPipe } from '@angular/common';
import { AngularSvgIconModule } from 'angular-svg-icon';

@Component({
    selector: '[report-table-item]',
    templateUrl: './report-table-item.component.html',
    imports: [AngularSvgIconModule, CurrencyPipe]
})
export class ReportTableItemComponent implements OnInit {
  @Input() auction = <>{};

  constructor() {}

  ngOnInit(): void {}
}
