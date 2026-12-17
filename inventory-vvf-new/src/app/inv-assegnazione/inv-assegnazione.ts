import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormField } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ServiceInventory } from '../service/service-inventory';
import { tap, switchMap, of } from 'rxjs';
import { InvAssegnazioneTable } from './inv-assegnazione-table/inv-assegnazione-table';
import { ArticleDetails } from '../yaml/inventory-yaml';

@Component({
  selector: 'app-inv-assegnazione',
  imports: [MatCardModule, ReactiveFormsModule, MatIcon,ReactiveFormsModule,
     MatFormField, MatInputModule, CommonModule,
     MatSelectModule, MatButtonModule,MatTableModule, MatCheckboxModule, InvAssegnazioneTable],
  templateUrl: './inv-assegnazione.html',
  styleUrl: './inv-assegnazione.scss',
})
export class InvAssegnazione {
  listCatName = new Map<string, string>
  listsottoCatName = new Map<string, string>
  listModelli = new Map<string, string>
  articoli: ArticleDetails[] = [];

  assignForm = new FormGroup({
    stanza: new FormControl(),
    postazione: new FormControl(),
    possessore: new FormControl(),
    categoria: new FormControl(),
    sottocategoria: new FormControl({value:'',disabled:true}),
    modello: new FormControl({value:'',disabled:true}),
    showAv: new FormControl('true')
  })

  constructor(private serviceInventory: ServiceInventory){
  }

ngOnInit(){
  this.serviceInventory.getCategoryList().subscribe(x => {
      x.forEach(cat => {
        if (cat.id)
          this.listCatName.set(cat.id, cat.nome_categoria)
      })
    })
this.assignForm.get('categoria')?.valueChanges.pipe(
      tap(() => {
        this.assignForm.markAllAsTouched();
        this.assignForm.controls.sottocategoria.disable();
        this.assignForm.controls.sottocategoria.reset()
        this.listsottoCatName.clear()
      }),
      switchMap(id =>
        id ? this.serviceInventory.getSottoCategoryList(id) : of([]))).subscribe(x => {
          if (x.length) {
            this.assignForm.controls.sottocategoria.enable();
            x.forEach(cat => {
              if (cat.id)
                this.listsottoCatName.set(cat.id, cat.nome_sottocategoria)
            })
          }

        })
        
      this.assignForm.get('sottocategoria')?.valueChanges.pipe(
        tap(() => {
        this.assignForm.markAllAsTouched();
        this.assignForm.controls.modello.disable();
        this.assignForm.controls.modello.reset()
        this.listModelli.clear()
      }),
      switchMap(id =>
        id? this.serviceInventory.getModelByCategory(this.assignForm.controls.categoria.value,id || ''): of([]))).subscribe(x => 
          {
            if(x.length){
              this.assignForm.controls.modello.enable();
            x.forEach(mod => {
              if(mod.id_modello && mod.nome_modello)
                this.listModelli.set(mod.id_modello,mod.nome_modello)
            })}
        })
      }


search(){
  const id_modello = this.assignForm.controls.modello.value!;
  const check = this.assignForm.controls.showAv.value!
  this.serviceInventory.getListaArticoli(id_modello,check).subscribe(x=>
    this.articoli = x
  )
  
}

removeRow(index: number) {
  /* this.dataSource = this.dataSource.filter(x => x.num_inventario = )  */
  }
}
