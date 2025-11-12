import { Component, OnInit, signal, Signal } from '@angular/core';
import { PostsService, Post } from '../../services/posts.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html'
})
export class ChildComponent implements OnInit {
  // Declaramos con tipos específicos
  posts: Signal<Post[]>;
  loading: Signal<boolean>;
  error: Signal<string | null>;
  postsCount: Signal<number>;
  
  searchTerm = signal('');
  filteredPosts: Signal<Post[]>;

  constructor(private postsService: PostsService) {
    this.posts = this.postsService.posts;
    this.loading = this.postsService.loading;
    this.error = this.postsService.error;
    this.postsCount = this.postsService.postsCount;
    this.filteredPosts = this.postsService.getFilteredPosts(this.searchTerm);
  }

  ngOnInit() {
    this.postsService.loadPosts();
  }
  
  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }
}