import { Component, OnInit } from '@angular/core';
 import { reportTableComponent } from '../../components/report/report-table/report-table.component';
import { ReportHeaderComponent } from '../../components/report/report-header/report-header.component';

@Component({
    selector: 'app-registrationCar',
    templateUrl: './report.component.html',
    imports: [
        ReportHeaderComponent,
        reportTableComponent,
    ]
})
export class ReportComponent implements OnInit {
 

  ngOnInit(): void {}
}
