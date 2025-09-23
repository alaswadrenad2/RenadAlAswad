import { Location , CommonModule } from '@angular/common';
import { Shop } from '../shared/shop';
import { Component, OnInit  } from '@angular/core';
import { FormGroup, FormControl, Validators , ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from '../shared/backend';


const ERROR_MESSAGE = 'Bitte füllen Sie das Feld aus".';

@Component({
  selector: 'app-detail',
  standalone:true,
  imports:[ReactiveFormsModule , CommonModule],

  templateUrl: './detail.html',
  styleUrls: ['./detail.css']
})
export class Detail implements OnInit {
  id: string = '';
  Shop!: Shop;
  form = new FormGroup({  // Das Formular besteht aus FormControl-Elementen, 
  
    
  ArtControl: new FormControl( '', [Validators.required]),
    PreisControl: new FormControl(0, [Validators.required]),
    MarkeControl: new FormControl('', [Validators.required]),
  });

  ERROR_MESSAGE = ERROR_MESSAGE;
  
//EIGENSCHAFT HINZUFÜGEN showTitelWarning 
  showTitelWarning: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private bs: BackendService,
    private location: Location,
    private router: Router,

  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || ''; 
    this.readOne(this.id);
  }

  readOne(id: string): void { 
    this.bs.getOne(id).subscribe({ // durchgetOne(id) des BackendService erzeugt
      next: (response) => {
        this.Shop = response;
        console.log('shop', this.Shop);
        this.form.patchValue({  // allen oder einen Wert  zuweisen.
                                              
         ArtControl: this.Shop?.Art, //objekt?.eigenschaft
          PreisControl: this.Shop?.Preis,
          MarkeControl: this.Shop?.Marke,
        });
      },
      error: (err) => console.log(err),
      complete: () => console.log('getOne() completed'),
    });
  }

  //  HINZUFÜGEN onBlurArt METHODe
  onBlurArt(): void {
    this.showTitelWarning = this.form.get('ArtControl')?.invalid ?? false;  //überprüft ob titel control gültig
  }

  update(): void {  //alle werte auslesen , speichern , aufrufen
    console.log('UPDATE CLICKED', this.form.valid, this.form.value); // لازم تشوفيه بالكونسول

    if (this.form.valid) {
      const values = this.form.value;
      const update: Shop = {
        _id: this.id,
    
        Art: values. ArtControl ?? '', 
        Preis: values.PreisControl ?? 0, 
        Marke: values.  MarkeControl ?? '', 
      };
  
      this.bs.update(this.id, update).subscribe({
        next: (response) => {
          console.log(response._id)
          console.log('Update erfolgreich:', response);

          this.router.navigateByUrl('/table');
        },
        error: (err) => {
         
          console.error('Fehler beim Update:', err);
        },
        complete: () => console.log('update() completed')
      });
    } else {
      console.log('Formular ist nicht gültig. Bitte überprüfen Sie Ihre Eingaben.');
    }
  }

  cancel(): void {
    this.location.back();
  }
}