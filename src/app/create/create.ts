import { Location , CommonModule} from '@angular/common';
import { Component, NgZone, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators ,ReactiveFormsModule} from '@angular/forms';
import { Router } from '@angular/router';
import { BackendService } from '../shared/backend';
import { Shop } from '../shared/shop';
import { HttpClient } from '@angular/common/http';


const ERROR_MESSAGE = 'Please fill out the field "Art".';


@Component({
  selector: 'app-create',
  standalone:true,
imports:[ReactiveFormsModule , CommonModule],
  templateUrl: './create.html',
  styleUrls: ['./create.css']
})
export class Create implements OnInit {
  _id: string = '';
  Shop!: Shop ;
  form = new FormGroup({
    ArtControl : new FormControl<string>('', Validators.required),
    PreisControl: new FormControl<number>(0,Validators.required),
    MarkeControl: new FormControl<string>('' , Validators.required),
    
  });
  
  ERROR_MESSAGE = ERROR_MESSAGE;

  // EIGENSCHAFTEN HINZUFÜGEN showCategoryWarning 
  showArt: boolean = false;
  

  constructor(
    private bs: BackendService,
    private location: Location,
    private router: Router,
    private ngZone: NgZone,
    private http: HttpClient,
  ) { }

  ngOnInit(): void { }

     // HINZUFÜGEN  onBlur METHODe
  onBlurArt(): void { 
    this.showArt = this.form.get('Art')?.invalid ?? false; //überprüfen ob element titencontrol ungültig
    }
  create(): void {
    const values = this.form.value;
    if (this.form.get('Art')?.invalid) {
      this.showArt = true;
      return;
      }
    const newShop: Shop = {

     _id: '',
     Art: values.ArtControl! as string,
      Preis: values.PreisControl! as number,
      Marke: values.MarkeControl! as string,
   
    };
    try {
      this.bs.create(newShop).subscribe({ //
        next: (response) => {
          console.log(response);
          console.log(response._id);
          this.ngZone.run(() => this.router.navigateByUrl('/table'));
        },
        error: (err) => {
          console.log(err);
     
          alert(err.error.message || err.message);
        },
        complete: () =>
          console.log('Neuer Eintrag wurde in der Datenbank gespeichert')
      });
    } catch (error) {
      console.log(error);
      if (values.ArtControl === '') {
        alert(ERROR_MESSAGE);
      }
    }
  }  

  cancel(): void {
    this.location.back();
  }
  
}



