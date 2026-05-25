import { Component } from '@angular/core';
import { IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [IonContent, IonButton]
})
export class HomePage {

  guardar() {
    alert('Guardar');
  }

  aceptar() {
    alert('Aceptar');
  }

  cancelar() {
    alert('Cancelar');
  }

}