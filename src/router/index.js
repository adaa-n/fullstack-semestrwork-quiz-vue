import { createRouter, createWebHashHistory } from 'vue-router';
import HomePage from '../pages/HomePage.vue';
import GamePage from '../pages/GamePage.vue';
import ResultsPage from '../pages/ResultsPage.vue';
import { categories } from '../data/categories';

const routes = [
    { path: '/', name: 'home', component: HomePage },
    {
        path: '/game/:category',
        name: 'game',
        component: GamePage,
        // если такой категории нет, возвращаем на главную
        beforeEnter: (to) => (
            categories.some((item) => item.id === to.params.category) || { name: 'home' }
        ),
    },
    { path: '/results', name: 'results', component: ResultsPage },
];

export default createRouter({
    history: createWebHashHistory(),
    routes,
});