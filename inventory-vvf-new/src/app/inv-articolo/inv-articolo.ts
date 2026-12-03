import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ServiceInventory } from '../service/service-inventory';
import { Article, ArticleDetails, Stato } from '../yaml/inventory-yaml';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormField } from '@angular/material/form-field';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-inv-articolo',
  imports: [MatFormField, MatInputModule,
    MatSelectModule, MatSnackBarModule, MatDividerModule,
    MatIcon, MatDialogModule, ReactiveFormsModule,
    MatFormField, MatInputModule, MatIconModule, CommonModule,
    MatDatepickerModule, MatSelectModule, MatButtonModule, MatTableModule],
  templateUrl: './inv-articolo.html',
  styleUrl: './inv-articolo.scss',
})
export class InvArticolo {
  dataSource = new MatTableDataSource<ArticleDetails>([])
  stato: Stato = Stato.MAGAZZINO;
  displayedColumns = [
    'nome_categoria',
    'nome_sottocategoria',
    'nome_modello',
    'fornitore',
    'num_inv',
    'num_seriale',
    'confirm'
  ];

  num_inv = new FormControl('');
  num_seriale = new FormControl('');

  constructor(private serviceInventory: ServiceInventory,
    ) {}
   

  ngOnInit(){
    this.serviceInventory.getArticleDetails().subscribe(x=>{
      this.dataSource.data = x
    })
  }

  update(index:ArticleDetails){
  
    const fieldUpdate: Article = {      
      num_inv : this.num_inv.value || '',
      num_seriale: this.num_seriale.value || '',
      stato: 'MAGAZZINO'
    }

    this.serviceInventory.updateArticle(fieldUpdate, index.id,).pipe(
       switchMap(() => this.serviceInventory.getArticleDetails())
    ).subscribe(x => {
      this.num_inv.reset()
      this.num_seriale.reset()
      this.dataSource.data = x      
    })
  }
}
