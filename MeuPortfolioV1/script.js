document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Dados Realistas de Projetos (Desenvolvimento de Software)
       ========================================================================== */
    const projectsData = [
        {
            id: 1,
            title: "API de Gestão Acadêmica",
            desc: "API REST em Java/Spring Boot para alunos, disciplinas e matrículas, com autenticação JWT e documentação Swagger.",
            tags: ["backend"],
            stack: ["Java", "Spring Boot", "PostgreSQL", "JWT"],
            img: "Arquitetura da API"
        },
        {
            id: 2,
            title: "Dashboard de Produtividade",
            desc: "App em React para tarefas e metas semanais, com gráficos de progresso e integração com API Node.js.",
            tags: ["frontend"],
            stack: ["React", "TypeScript", "Chart.js", "Node.js"],
            img: "Interface em React"
        },
        {
            id: 3,
            title: "Classificador de Tickets com IA",
            desc: "Pipeline em Python para classificar chamados com NLP, treinado com scikit-learn e servido via Flask.",
            tags: ["dados"],
            stack: ["Python", "scikit-learn", "Pandas", "Flask"],
            img: "Modelo de NLP"
        },
        {
            id: 4,
            title: "Plataforma de E-commerce Full Stack",
            desc: "E-commerce full stack com React e Java, cobrindo catálogo, carrinho, checkout, testes e deploy em nuvem.",
            tags: ["frontend", "backend"],
            stack: ["React", "Java", "Spring Security", "Docker"],
            img: "Fluxo de Compra"
        }
    ];

    /* ==========================================================================
       2. Renderização, Filtro e Busca de Projetos
       ========================================================================== */
    const projectsGrid = document.getElementById('projects-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('search-projects');

    function renderProjects(projects) {
        projectsGrid.innerHTML = '';
        if (projects.length === 0) {
            projectsGrid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center;">Nenhum projeto encontrado.</p>';
            return;
        }

        projects.forEach(proj => {
            const card = document.createElement('div');
            card.className = 'project-card glass-panel';
            card.dataset.id = proj.id;
            
            card.innerHTML = `
                <div class="project-img-placeholder">${proj.img}</div>
                <div class="project-tags">
                    ${proj.stack.slice(0, 3).map(t => `<span class="project-tag">${t}</span>`).join('')}
                </div>
                <h3>${proj.title}</h3>
                <p>${proj.desc}</p>
            `;
            
            card.addEventListener('click', () => openModal(proj));
            projectsGrid.appendChild(card);
        });
    }

    renderProjects(projectsData); // Render inicial

    // Lógica de Filtro por Categoria
    let currentFilter = 'all';
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            filterAndSearch();
        });
    });

    // Lógica de Busca por Texto
    searchInput.addEventListener('input', filterAndSearch);

    function filterAndSearch() {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = projectsData.filter(proj => {
            const matchFilter = currentFilter === 'all' || proj.tags.includes(currentFilter);
            const matchSearch = proj.title.toLowerCase().includes(searchTerm) || proj.desc.toLowerCase().includes(searchTerm);
            return matchFilter && matchSearch;
        });
        renderProjects(filtered);
    }

    /* ==========================================================================
       3. Modal de Projeto (Liquid Glass)
       ========================================================================== */
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.querySelector('.close-modal');

    function openModal(proj) {
        modalBody.innerHTML = `
            <h2>${proj.title}</h2>
            <div class="modal-tags">${proj.stack.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
            <p style="color: var(--text-muted); margin-top: 1rem;">${proj.desc}</p>
            <div class="modal-actions">
                <a href="#" class="btn btn-primary glass-btn">Ver Demo</a>
                <a href="#" class="btn btn-secondary glass-btn">GitHub</a>
            </div>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Evita scroll atrás do modal
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });

    /* ==========================================================================
       4. Toggle de Tema (Dark/Light) com LocalStorage
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');
    const htmlEl = document.documentElement;

    // Checa preferência salva ou do sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        setTheme('light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    function setTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        if (theme === 'light') {
            moonIcon.classList.add('hidden');
            sunIcon.classList.remove('hidden');
        } else {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }
    }

    /* ==========================================================================
       5. Scrollspy (Navegação) e Scroll Reveal
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Scroll Reveal
                entry.target.classList.add('active');
                
                // Scrollspy
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(sec => sectionObserver.observe(sec));

    /* ==========================================================================
       6. Accordion (Experiência)
       ========================================================================== */
    const accordions = document.querySelectorAll('.accordion');
    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            const isActive = acc.classList.contains('active');
            // Fecha todos (opcional, para manter só um aberto)
            accordions.forEach(a => a.classList.remove('active'));
            if (!isActive) acc.classList.add('active');
        });
    });


    /* ==========================================================================
       7. Formulário de Contato, Copiar Email e Toast Notification
       ========================================================================== */
    const toast = document.getElementById('toast');
    
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

    const copyBtn = document.getElementById('copy-email');
    const emailText = document.getElementById('user-email').textContent;

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(emailText).then(() => {
            showToast('E-mail copiado para a área de transferência!');
        });
    });

    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulação de envio
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Enviando...';
        btn.disabled = true;

        setTimeout(() => {
            showToast('Mensagem enviada com sucesso! Retornarei em breve.');
            contactForm.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    });

    /* ==========================================================================
       8. Voltar ao Topo
       ========================================================================== */
    const backToTopBtn = document.getElementById('back-to-top');
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});



