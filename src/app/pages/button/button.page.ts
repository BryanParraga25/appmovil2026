import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importamos los componentes necesarios de Ionic
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonBackButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-button',
  templateUrl: './button.page.html',
  styleUrls: ['./button.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonButton,     // <-- Añadido
    IonButtons,    // <-- Añadido para el botón regresar
    IonBackButton, // <-- Añadido para el botón regresar
    CommonModule, 
    FormsModule
  ]
})
export class ButtonPage implements OnInit {
  constructor() { }
  ngOnInit() { }
}