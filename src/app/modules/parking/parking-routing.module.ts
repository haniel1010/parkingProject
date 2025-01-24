import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ParkingComponent } from './parking.component';
import { RegistrationCarComponent } from './pages/registrationCar/registrationCar.component';
import { AllowedListCarComponent } from './pages/allowedListCar/allowedListCar.component';
import { ReportComponent } from './pages/report/report.component';
import { EntryExitCarComponent } from './pages/entryExitCar/entryExitCar.component';
import { HistoryComponent } from './pages/history/history..component';
import { EditCarComponent } from './pages/editCar/editCar.component';

const routes: Routes = [
  {
    path: '',
    component: ParkingComponent,
    children: [
      { path: '', redirectTo: 'nfts', pathMatch: 'full' },
      { path: 'allowedListCar', component: AllowedListCarComponent },
      { path: 'registrationCar', component: RegistrationCarComponent },
      { path: 'editCar', component: EditCarComponent },
      { path: 'entryexit', component: EntryExitCarComponent },
      { path: 'report', component: ReportComponent },
      { path: 'history', component: HistoryComponent },
      { path: '**', redirectTo: 'error/404' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ParkingRoutingModule { }
