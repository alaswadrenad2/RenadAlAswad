import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Create } from './create/create';
import { Detail } from './detail/detail';
import { Home} from './home/home';
import { Table } from './table/table';

//Routendefinitionen und das Einbinden der Komponenten
export const routes: Routes = [{
    path: "",
    component: Home,
    pathMatch: 'full'
  },
  {
    path: "table",
    component: Table
  },
  {
    path: "shop",
    component: Create
  },
  {
    path: "shop/:id",
    component: Detail
   
  }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }