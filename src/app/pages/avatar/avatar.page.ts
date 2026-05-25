import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// 1. Asegúrate de que estén importados desde @ionic/angular/standalone
import { IonContent, IonHeader, IonTitle, IonToolbar, IonAvatar, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.page.html',
  styleUrls: ['./avatar.page.scss'],
  standalone: true,
  // 2. Agrégalos aquí adentro del arreglo imports
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonAvatar, // <-- Agrega este
    IonButton, // <-- Agrega este
    CommonModule, 
    FormsModule
  ]
})
export class AvatarPage implements OnInit {
  constructor() { }
  ngOnInit() { }
}