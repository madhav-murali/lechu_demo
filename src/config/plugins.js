import Hero from '../components/Hero'
import About from '../components/About'
import Achievements from '../components/Achievements'
import Projects from '../components/Projects'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'

export const plugins = [
    {
        id: 'hero',
        label: 'Home',
        component: Hero,
        showInNav: true,
    },
    {
        id: 'about',
        label: 'About',
        component: About,
        showInNav: true,
    },
    {
        id: 'achievements',
        label: 'Achievements',
        component: Achievements,
        showInNav: true,
    },
    {
        id: 'projects',
        label: 'Projects',
        component: Projects,
        showInNav: true,
    },
    {
        id: 'faq',
        label: 'FAQ',
        component: FAQ,
        showInNav: true,
    },
    {
        id: 'contact',
        label: 'Contact',
        component: Contact,
        showInNav: true,
    },
]
