import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AdminEntryModule } from './remote-entry/admin-entry.module';

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    AdminEntryModule,
    RouterModule.forRoot([]),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
