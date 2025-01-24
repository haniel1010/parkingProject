import { Component, OnInit } from '@angular/core';
import { HistoryHeaderComponent } from '../../components/history/history-header/history-header.component';
import { HistoryTableComponent } from '../../components/history/history-table/history-table.component';

@Component({
    selector: 'app-history',
    templateUrl: './history.component.html',
    imports: [
        HistoryHeaderComponent,
        HistoryTableComponent,
    ]
})
export class HistoryComponent implements OnInit {
 

  ngOnInit(): void {}
}
