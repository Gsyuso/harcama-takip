import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
  IonItem, IonInput, IonSelect, IonSelectOption, IonButton,
  IonList, IonItemSliding, IonItemOptions, IonItemOption, 
  IonLabel, IonNote, IonIcon, IonBadge, ToastController, AlertController
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
    IonItem, IonInput, IonSelect, IonSelectOption, IonButton,
    IonList, IonItemSliding, IonItemOptions, IonItemOption, 
    IonLabel, IonNote, IonIcon, IonBadge
  ],
})
export class HomePage implements OnInit {
  ad: string = '';
  tutar: number | null = null;
  kategori: string = '';
  harcamalar: any[] = [];

  constructor(private toastCtrl: ToastController, private alertCtrl: AlertController) {}

  ngOnInit() {
    this.verileriYukle();
  }

  async ekle() {
    if (this.ad && this.tutar && this.kategori) {
      const yeni = {
        id: Date.now(),
        ad: this.ad,
        tutar: Number(this.tutar),
        kategori: this.kategori,
        tarih: new Date().toLocaleDateString('tr-TR')
      };
      this.harcamalar.push(yeni);
      this.verileriKaydet();
      
      this.ad = '';
      this.tutar = null;
      this.kategori = '';
      
      const toast = await this.toastCtrl.create({
        message: 'Harcama eklendi!',
        duration: 2000,
        color: 'success'
      });
      toast.present();
    }
  }

  sil(id: number) {
    this.harcamalar = this.harcamalar.filter(h => h.id !== id);
    this.verileriKaydet();
  }

  async silOnayi(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Emin misiniz?',
      message: 'Bu harcama kaydı silinecektir.',
      buttons: [
        { text: 'Vazgeç', role: 'cancel' },
        { 
          text: 'Sil', 
          handler: () => { this.sil(id); } 
        }
      ]
    });
    await alert.present();
  }

  toplamHesapla() {
    return this.harcamalar.reduce((toplam, h) => toplam + h.tutar, 0);
  }

  verileriKaydet() {
    localStorage.setItem('harcamalar', JSON.stringify(this.harcamalar));
  }

  verileriYukle() {
    const data = localStorage.getItem('harcamalar');
    if (data) {
      this.harcamalar = JSON.parse(data);
    }
  }
  getRenk(kategori: string) {
  switch (kategori) {
    case 'Mutfak': return 'warning';
    case 'Eğlence': return 'tertiary';
    case 'Ulaşım': return 'success';
    default: return 'medium';
  }
}
}