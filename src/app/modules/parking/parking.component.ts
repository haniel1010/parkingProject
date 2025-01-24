import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-parking',
    templateUrl: './parking.component.html',
    imports: [RouterOutlet]
})
export class ParkingComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
