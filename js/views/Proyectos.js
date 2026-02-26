/**
 * Projects View Module - GitHub API Dynamic Integration
 * Tech Lead Version
 */

export const render = () => {
    // This returns the base skeleton which is already in Proyectos.html 
    // but the Router might need it if it re-injects.
    return '';
};

export const init = async () => {
    console.log('--- [GitHub API] Starting Repository Fetch for FapCod ---');
    const container = document.getElementById('github-projects-grid');
    if (!container) return;

    try {
        const response = await fetch('https://api.github.com/users/FapCod/repos?sort=updated&per_page=12');
        if (!response.ok) throw new Error('GitHub API Error');

        const data = await response.json();

        // Filter: Only original repos (no forks) and take 6
        const projects = data.filter(repo => !repo.fork).slice(0, 6);

        // Clear container
        container.innerHTML = '';

        projects.forEach((repo, index) => {
            const card = createProjectCard(repo, index);
            container.appendChild(card);
        });

    } catch (error) {
        console.error('--- [GitHub API] Failed ---', error);
        container.innerHTML = `
            <div class="col-span-full text-center py-20">
                <p class="text-red-400 font-bold mb-4">Error al conectar con GitHub API</p>
                <p class="text-slate-500 text-sm">${error.message}</p>
            </div>
        `;
    }
};

/**
 * Creates a Project Card with Dynamic Gradient Fallback
 */
function createProjectCard(repo, index) {
    const div = document.createElement('div');
    div.className = 'glass-panel group cursor-pointer rounded-3xl overflow-hidden transition-all duration-500 hover:border-primary/30 animate-fade-in';
    div.style.animationDelay = `${index * 0.1}s`;

    const name = repo.name.replace(/-/g, ' ').replace(/_/g, ' ');
    const description = repo.description || "Explora este proyecto en mi repositorio oficial de GitHub.";
    const language = repo.language || "Code";
    const url = repo.html_url;

    // Language Color Map for Gradient
    const colors = {
        'JavaScript': 'from-yellow-400 to-orange-600',
        'TypeScript': 'from-blue-400 to-indigo-600',
        'C#': 'from-purple-500 to-indigo-800',
        'Scala': 'from-red-500 to-red-800',
        'Python': 'from-blue-500 to-green-500',
        'PHP': 'from-indigo-400 to-purple-600',
        'HTML': 'from-orange-500 to-red-500',
        'CSS': 'from-blue-400 to-blue-600'
    };
    const gradient = colors[language] || 'from-slate-700 to-slate-900';

    div.innerHTML = `
        <a href="${url}" target="_blank" class="block h-full no-underline">
            <div class="aspect-video relative overflow-hidden bg-gradient-to-br ${gradient}">
                <!-- Overlay Pattern -->
                <div class="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                
                <!-- Floating Icon/Text -->
                <div class="absolute inset-0 flex items-center justify-center">
                    <span class="text-white/20 font-black text-6xl select-none group-hover:scale-110 transition-transform duration-700">
                        ${language.substring(0, 2).toUpperCase()}
                    </span>
                </div>
                
                <div class="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10"></div>
            </div>
            
            <div class="p-8">
                <div class="flex justify-between items-start mb-3">
                    <span class="text-[10px] text-primary font-bold tracking-[0.3em] uppercase">${language}</span>
                    <span class="material-symbols-outlined text-slate-600 text-sm">open_in_new</span>
                </div>
                
                <h3 class="text-xl md:text-2xl font-black mb-3 text-white tracking-tight group-hover:text-primary transition-colors">
                    ${name}
                </h3>
                
                <p class="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-2">
                    ${description}
                </p>
                
                <div class="flex items-center gap-4 opacity-40 text-[10px] font-bold">
                    <div class="flex items-center gap-1">
                        <span class="material-symbols-outlined text-xs">star</span>
                        ${repo.stargazers_count}
                    </div>
                    <div class="flex items-center gap-1">
                        <span class="material-symbols-outlined text-xs">fork_right</span>
                        ${repo.forks_count}
                    </div>
                </div>
            </div>
        </a>
    `;

    return div;
}
