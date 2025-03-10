import { enableProdMode, importProvidersFrom } from '@angular/core'
import { registerLocaleData } from '@angular/common';
import localeFa from '@angular/common/locales/fa';




import { environment } from './environments/environment'
import { AppComponent } from './app/app.component';
import { AppRoutingModule } from './app/app-routing.module';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

if (environment.production) {
    enableProdMode()

    if (window) {
        selfXSSWarning();
    }
}

registerLocaleData(localeFa);

bootstrapApplication(AppComponent, {
    providers: [importProvidersFrom(BrowserModule, AppRoutingModule), provideAnimationsAsync()]
})
    .catch((err) => console.error(err))

function selfXSSWarning() {
    setTimeout(() => {
        
    });
}
