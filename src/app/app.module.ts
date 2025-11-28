import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {
  LucideAngularModule,
  Heart,
  Gift,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  Download
} from 'lucide-angular';
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LucideAngularModule.pick({
      Heart,
      Gift,
      Volume2,
      VolumeX,
      ChevronDown,
      ChevronUp,
      Download,
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
