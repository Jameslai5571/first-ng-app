import { Component, inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../services/todos.service';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';
import { TodoItem } from '../component/todo-item/todo-item';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos-pipe';

@Component({
  selector: 'app-todos',
  imports: [TodoItem, FormsModule, FilterTodosPipe],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos implements OnInit{
  todoService = inject(TodosService);
  todoItems = signal<Array<Todo>>([]);
  searchTerm = signal("");

  //run when the component is initiated
  ngOnInit(): void {
    // console.log(this.todoService.todoItems);

    this.todoService.getTodosFromApi()
    .pipe(
      catchError((err) => {
        console.log(err);
        throw err;
      })
    )
    .subscribe((todos) =>{ //todos from the api
      this.todoItems.set(todos);
    })

    // this.todoItems.set(this.todoService.todoItems);
  }

  updateTodoItem(todoItem: Todo){
    this.todoItems.update((todos) =>{
      return todos.map(todo =>{
        if(todo.id == todoItem.id){
          return{
            ...todo,
            completed: !todo.completed
          };
        };
        return todo;
      });
    });
  }
}
