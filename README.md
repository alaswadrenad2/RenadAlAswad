# Shop (Beauty Products) 
Projekt (Angular + Node/Express + MongoDB Atlas)

Dieses Projekt besteht aus einem Angular-Frontend, einem Node/Express-Backend und einer MongoDB Atlas Datenbank.
Es unterstützt die CRUD-Operationen: Create, Read, Update, Delete für Produkte im „Shop“.

# Voraussetzungen

Node.js 18+ (getestet mit v22)

npm 9+

Angular CLI (ab v17)

Ein MongoDB Atlas Account

# Installation:
Im Hauptordner
npm install

# Backend
cd backend
npm install
cd ..

# Starten Backend
cd backend
node server.js

# Starten Frontend
ng serve 


# Localhost
http://localhost:4200


# Besonderheit : Fehler die Chatgpt hat mir mit Lösung geholfen

 (Fehler beim Create) 

Während der Entwicklung gab es ein Problem beim Create-Button:
Ich hatte den Button nur als
<button>Create</button>
geschrieben, ohne (click).
Dadurch wurde die create()-Methode in Angular nicht aufgerufen.

# (Angular Version Problem)

Während der Entwicklung gab es noch ein zweites Problem:
Der ursprüngliche Code / das Skript war für Angular 15 geschrieben.
Ich arbeite jedoch mit Angular 20, und dort gibt es einige UnterKomponenten sind jetzt standalone (standalone: true)

Imports wie CommonModule, ReactiveFormsModule müssen direkt in der Komponente angegeben werden

Die Syntax für Routing und provideRouter ist leicht anders

Deshalb musste ich mit Hilfe von ChatGPT einige Änderungen durchführen:

@NgModule wurde teilweise durch standalone-Komponenten ersetzt

Neue Schreibweise für imports in den Komponenten

Angepasste Struktur, damit Angular 20 den Code korrekt versteht




hiede:<img width="1877" height="904" alt="Home png" src="https://github.com/user-attachments/assets/f8d376b1-b103-4145-b913-ca4212122b8f" />
<img width="1881" height="925" alt="Tabelle png" src="https://github.com/user-attachments/assets/8b1b5ca0-9030-44e0-b074-ee34a12a343f" />
sc<img width="1891" height="915" alt="Create png" src="https://github.com/user-attachments/assets/fc337a9f-b325-4d1a-8c6e-44364c4105a7" />
<img width="1890" height="899" alt="Update png" src="https://github.com/user-attachments/assets/f364da4b-8a68-4673-ba87-c84a044d2629" />



