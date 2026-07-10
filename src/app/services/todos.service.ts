import { inject, Injectable, Service } from '@angular/core';
import { Todo } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';


@Service() //Root singleton (available everywhere)
export class TodosService {

    http = inject(HttpClient);
    // todoItems: Array<Todo> = [{
    //     title: "groceries",
    //     id: 0,
    //     userId: 1,
    //     completed: false
    // }, {
    //     title: "carwash",
    //     id: 1,
    //     userId: 1,
    //     completed: false
    // }
    // ];
    todoItems: Array<Todo> = [];

    getTodosFromApi(){
        const url = "https://jsonplaceholder.typicode.com/todos";

        //return http get value, with specific data type
        return this.http.get<Array<Todo>>(url);
    }
}
