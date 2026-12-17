import { Component, Input } from '@angular/core';
import { ArticleDetails, Assegnazione } from '../../yaml/inventory-yaml';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormField } from '@angular/material/form-field';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'inv-assegnazione-table',
  imports: [MatFormField, MatInputModule,
    MatSelectModule, MatSnackBarModule, MatDividerModule,
    MatIcon, MatDialogModule, ReactiveFormsModule,
    MatFormField, MatInputModule, MatIconModule, CommonModule,
    MatDatepickerModule, MatSelectModule, MatButtonModule, MatTableModule],
  templateUrl: './inv-assegnazione-table.html',
  styleUrl: './inv-assegnazione-table.scss',
})
export class InvAssegnazioneTable {
  @Input() set articoli(value: ArticleDetails[]){
       this.uploadDataSource(value)
  } 

  assegnazione = new FormGroup({
    stanza: new FormControl(''),
    possessore: new FormControl(''),
    postazione: new FormControl('')    
  })

  dataSource = new MatTableDataSource<ArticleDetails>([])
  displayedColumns = [
    'fornitore',
    'num_inv',
    'num_seriale',
    'stanza',
    'possessore',
    'postazione'
  ];

  uploadDataSource(value: ArticleDetails[]){
    console.log("test")
      this.dataSource.data = value
  }
}
