import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Tarefa } from '../models/tarefa';


@Injectable({
  providedIn: 'root'
})
export class TarefaService {


  //Atributos da classe
  private http = inject(HttpClient); //injeção de dependência do HttpClient
  private apiUrl = 'http://localhost:3000';  //endereço da API


  //Função para consultar as tarefas na API
  getAll() {
    //Chamada HTTP GET no endpoint de tarefas e retornar os dados
    return this.http.get<Tarefa[]>(`${this.apiUrl}/tarefas`);
  }
}
