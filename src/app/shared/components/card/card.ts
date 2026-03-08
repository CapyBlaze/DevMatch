import { Component } from '@angular/core';

@Component({
    selector: 'app-card',
    imports: [],
    templateUrl: './card.html',
    styleUrl: './card.css'
})

export class CardComponent {
    name: string = 'Python'
    logo: string = 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg';
    description: string = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor.';

    popularity: number = 3.5;
    difficulty: number = 3;
    age: number = 1990;
    types: string[] = ['Backend', 'Data Science', 'AI'];


    getOffsetPopularity(index: number): string {
        const fill = (this.popularity - index) * 100;
        return Math.min(100, Math.max(0, fill)) + '%';
    }
    
    getOffsetDifficulty(index: number): string {
        const fill = (this.difficulty - index) * 100;
        return Math.min(100, Math.max(0, fill)) + '%';
    }
}