import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-inv-details',
  imports: [],
  templateUrl: './inv-details.html',
  styleUrl: './inv-details.scss',
})
export class InvDetails {

parameters = new FormGroup({
  nome_modello: new FormControl('',[Validators.required]),
  categoria: new FormControl(''),
  id_categoria: new FormControl(''),
  sottocategoria: new FormControl(''),
  id_sottocategoria: new FormControl(''),
  caratteristiche: new FormControl('',[Validators.required]),
})
  ngOnInit(){
    const data = history.state
    console.log("dati nav",data);
  }

}
