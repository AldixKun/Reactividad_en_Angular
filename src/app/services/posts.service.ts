import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  
  // Signal que almacena los posts
  private postsSignal = signal<Post[]>([]);
  
  // Signal para el estado de carga
  private loadingSignal = signal<boolean>(false);
  
  // Signal para errores
  private errorSignal = signal<string | null>(null);
  
  // Señales públicas de solo lectura
  posts = this.postsSignal.asReadonly();
  loading = this.loadingSignal.asReadonly();
  error = this.errorSignal.asReadonly();
  
  // Computed signal (ejemplo de reactividad)
  postsCount = computed(() => this.postsSignal().length);

  constructor(private http: HttpClient) {}

  loadPosts() {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    this.http.get<Post[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.postsSignal.set(data);
        this.loadingSignal.set(false);
      },
      error: (err) => {
        this.errorSignal.set('Error al cargar los posts');
        this.loadingSignal.set(false);
        console.error(err);
      }
    });
  }
  
  // Ejemplo: envolver signal en otra signal
  getFilteredPosts(searchSignal: () => string) {
    return computed(() => {
      const search = searchSignal().toLowerCase();
      return this.postsSignal().filter(post => 
        post.title.toLowerCase().includes(search)
      );
    });
  }
}