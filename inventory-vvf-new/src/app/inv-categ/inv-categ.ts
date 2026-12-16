import { FocusMonitor } from '@angular/cdk/a11y';
import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatFormField, MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { InvAddCateg } from './inv-add-categ/inv-add-categ';
import { ServiceInventory } from '../service/service-inventory';
import { filter, of, switchMap, tap } from 'rxjs';
import { disabled } from '@angular/forms/signals';
import { Categoria, Sottocategoria } from '../yaml/inventory-yaml';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inv-categ',
  imports: [MatIcon, MatDialogModule, ReactiveFormsModule,
    MatFormField, MatInputModule, MatIconModule, CommonModule,
    MatSelectModule, MatButtonModule, InvAddCateg],
  templateUrl: './inv-categ.html',
  styleUrl: './inv-categ.scss',
})
export class InvCateg {
  showaddcategory: boolean = false;
  listCatName = new Map<string, string>
  listsottoCatName = new Map<string, string>
  categoryCtrl = new FormGroup({
    categoria: new FormControl('',Validators.required),
    sottocategoria: new FormControl({ value: '', disabled: true }, Validators.required)
  })

  constructor(private dialogRef: MatDialogRef<InvCateg>, private serviceInventory: ServiceInventory, private router: Router) { }
  @ViewChild(InvAddCateg) invAddCateg!: InvAddCateg;

  ngOnInit() {
    this.serviceInventory.getCategoryList().subscribe(x => {
      x.forEach(cat => {
        if (cat.id)
          this.listCatName.set(cat.id, cat.nome_categoria)
      })
    })

    this.categoryCtrl.get('categoria')?.valueChanges.pipe(
      tap(() => {
        this.categoryCtrl.markAllAsTouched();
        this.categoryCtrl.controls.sottocategoria.disable();
        this.categoryCtrl.controls.sottocategoria.reset()
        this.listsottoCatName.clear()
      }),
      switchMap(id =>
        id ? this.serviceInventory.getSottoCategoryList(id) : of([]))).subscribe(x => {
          if (x.length) {
            this.categoryCtrl.get('sottocategoria')?.enable();
            x.forEach(cat => {
              if (cat.id)
                this.listsottoCatName.set(cat.id, cat.nome_sottocategoria)
            })
          }
        })
  }

  createModel() {
    this.categoryCtrl.markAllAsTouched();
    if (this.categoryCtrl.valid) {
      this.dialogRef.close(this.categoryCtrl.value);

      const cat = this.categoryCtrl.get('categoria')?.value || ''
      const sottocat = this.categoryCtrl.get('sottocategoria')?.value || ''
      
      const data = {
      id_categoria: this.categoryCtrl.get('categoria')?.value || '',
      nome_categoria: this.listCatName.get(cat),
      id_sottocategoria: this.categoryCtrl.get('sottocategoria')?.value || '',
      nome_sottocategoria: this.listsottoCatName.get(sottocat)
    }
      this.router.navigate(['/model'], { state: data });
    }

  }

  add() {
    this.showaddcategory = !this.showaddcategory
  }

  addDetails(){
    const cat = this.categoryCtrl.get('categoria')?.value || ''
    const sottocat = this.categoryCtrl.get('sottocategoria')?.value || ''
    
    const data = {
      id_categoria: this.categoryCtrl.get('categoria')?.value || '',
      nome_categoria: this.listCatName.get(cat),
      id_sottocategoria: this.categoryCtrl.get('sottocategoria')?.value || '',
      nome_sottocategoria: this.listsottoCatName.get(sottocat)
    }
    this.dialogRef.close()
    this.router.navigate(['/dettagli'],{state:data})
  }

  getNewCategory() {
    this.invAddCateg.prepareCategory()
    console.log("test")
  }

  saveNewCategory(categoria: Categoria) {
    console.log(categoria)
    this.serviceInventory.createCategoryList(categoria).subscribe(_ => {
      this.dialogRef.close()
    });
  }
}
