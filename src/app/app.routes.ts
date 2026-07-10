import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "", //if no path specified
        pathMatch: "full", //and matched fully
        loadComponent: ()=>{ //load this
            return import("./home/home").then((m) => m.Home)
        },
    },
    {
        path: "todos",
        pathMatch: "full",
        loadComponent: () => {
            return import("./todos/todos").then((m) => m.Todos);
        }
    }
];
