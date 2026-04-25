// src/mockApi.ts
export interface User {
  id: string;
  name: string;
  role: 'CANDIDATE' | 'EMPLOYER';
  phone?: string;
  skills?: string[];
  city?: string;
  district?: string;
  address?: string;
  password?: string;
  telegramId?: string;
  companyName?: string;
  experienceLevel?: string;
}

export interface Vacancy {
  id: string;
  employerId: string;
  title: string;
  description: string;
  sphere: string;
  city: string;
  district: string;
  address: string;
  employmentType: string;
  salary: string;
  requiredSkills: string[];
  experienceLevel: string;
  createdAt: string;
  matchScore?: number;
  matchReasons?: string[];
}

export interface Application {
  id: string;
  vacancyId: string;
  candidateId: string;
  employerId: string;
  message: string;
  status: 'PENDING' | 'CONTACTED' | 'REJECTED' | 'ACCEPTED';
  createdAt: string;
  matchScore: number;
  matchReasons: string[];
  vacancyTitle?: string;
  candidateName?: string;
  candidatePhone?: string;
  candidateTelegram?: string;
  candidateDistrict?: string;
  candidateSkills?: string[];
}

const defaultUsers: User[] = [
  { id: 'u1', name: 'Алибек (Студент)', role: 'CANDIDATE', phone: '+7 777 111 22 33', password: 'password', city: 'Актау', district: '12 мкр', address: 'д. 45, кв. 12', skills: ['coffee', 'cashier', 'communication'] },
  { id: 'u2', name: 'Айгерим (Без опыта)', role: 'CANDIDATE', phone: '+7 777 222 33 44', password: 'password', city: 'Актау', district: '27 мкр', address: 'д. 10, кв. 5', skills: ['fast learner', 'teamwork'] },
  { id: 'u3', name: 'Кофейня "Mangystau Coffee"', role: 'EMPLOYER', phone: '+7 777 333 44 55', password: 'password' },
  { id: 'u4', name: 'Магазин "Арай"', role: 'EMPLOYER', phone: '+7 777 444 55 66', password: 'password' },
];

let users = [...defaultUsers];
let vacancies: Vacancy[] = [];
let applications: Application[] = [];

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const calculateMatch = (candidate: User, vacancy: Vacancy) => {
  let score = 50;
  let reasons: string[] = [];
  
  if (candidate.district === vacancy.district && candidate.city === vacancy.city) {
    score += 20;
    reasons.push('Удобная локация (тот же район)');
  } else if (candidate.city === vacancy.city) {
    score += 10;
    reasons.push('Находится в том же городе');
  }
  
  const commonSkills = candidate.skills?.filter(s => vacancy.requiredSkills.includes(s)) || [];
  if (commonSkills.length > 0) {
    score += Math.min(30, commonSkills.length * 10);
    reasons.push(`Совпадение навыков: ${commonSkills.join(', ')}`);
  }
  
  if (reasons.length === 0) reasons.push('Хороший старт для начала карьеры');
  
  return { score: Math.min(score, 100), reasons };
};

export const setupMockApi = () => {
  const originalFetch = window.fetch;
  
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
    
    if (url.startsWith('/api/')) {
      await delay(200);
      const method = init?.method || 'GET';
      const parsedUrl = new URL(url, window.location.origin);
      const path = parsedUrl.pathname;
      const query = parsedUrl.searchParams;

      console.log(`[Mock API] ${method} ${path}`);

      if (path === '/api/users' && method === 'GET') {
        return new Response(JSON.stringify(users), { status: 200 });
      }

      if (path.match(/^\/api\/users\/(.+)$/) && method === 'GET') {
        const id = path.split('/')[3];
        const user = users.find(u => u.id === id);
        if (user) return new Response(JSON.stringify(user), { status: 200 });
        return new Response('Not found', { status: 404 });
      }

      if (path.match(/^\/api\/users\/(.+)$/) && method === 'PUT') {
        const id = path.split('/')[3];
        const body = JSON.parse(init?.body as string);
        users = users.map(u => u.id === id ? { ...u, ...body } : u);
        return new Response(JSON.stringify(users.find(u => u.id === id)), { status: 200 });
      }

      if (path === '/api/auth/login' && method === 'POST') {
        const body = JSON.parse(init?.body as string);
        const user = users.find(u => u.phone === body.phone && u.password === body.password);
        if (user) return new Response(JSON.stringify(user), { status: 200 });
        return new Response(JSON.stringify({ error: 'Неверный телефон или пароль' }), { status: 401 });
      }

      if (path === '/api/auth/register' && method === 'POST') {
        const body = JSON.parse(init?.body as string);
        if (users.find(u => u.phone === body.phone)) {
          return new Response(JSON.stringify({ error: 'Пользователь с таким телефоном уже существует' }), { status: 400 });
        }
        const newUser: User = {
          ...body,
          id: `u_${Date.now()}`
        };
        users.push(newUser);
        return new Response(JSON.stringify(newUser), { status: 201 });
      }

      if (path === '/api/vacancies' && method === 'GET') {
        const empId = query.get('employerId');
        if (empId) {
          return new Response(JSON.stringify(vacancies.filter(v => v.employerId === empId)), { status: 200 });
        }
        return new Response(JSON.stringify(vacancies), { status: 200 });
      }

      if (path === '/api/vacancies' && method === 'POST') {
        const body = JSON.parse(init?.body as string);
        const newVacancy: Vacancy = {
          ...body,
          id: `vac_${Date.now()}`,
          createdAt: new Date().toISOString()
        };
        vacancies.push(newVacancy);
        return new Response(JSON.stringify(newVacancy), { status: 201 });
      }

      if (path.match(/^\/api\/vacancies\/(.+)$/) && method === 'GET') {
        const id = path.split('/')[3];
        const vacancy = vacancies.find(v => v.id === id);
        if (vacancy) return new Response(JSON.stringify(vacancy), { status: 200 });
        return new Response('Not found', { status: 404 });
      }

      if (path.match(/^\/api\/vacancies\/(.+)$/) && method === 'PUT') {
        const id = path.split('/')[3];
        const body = JSON.parse(init?.body as string);
        vacancies = vacancies.map(v => v.id === id ? { ...v, ...body, id } : v);
        return new Response(JSON.stringify(vacancies.find(v => v.id === id)), { status: 200 });
      }

      if (path.match(/^\/api\/vacancies\/(.+)$/) && method === 'DELETE') {
        const id = path.split('/')[3];
        vacancies = vacancies.filter(v => v.id !== id);
        return new Response(null, { status: 204 });
      }

      if (path === '/api/recommendations' && method === 'GET') {
        const candId = query.get('candidateId');
        const candidate = users.find(u => u.id === candId);
        if (!candidate) return new Response('Not found', { status: 404 });
        
        const recommendations = vacancies.map(v => {
          const match = calculateMatch(candidate, v);
          return { ...v, matchScore: match.score, matchReasons: match.reasons };
        }).sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
        
        return new Response(JSON.stringify(recommendations), { status: 200 });
      }

      if (path === '/api/ai/employer-matches' && method === 'GET') {
        const empId = query.get('employerId');
        const empVacancies = vacancies.filter(v => v.employerId === empId);
        const candidates = users.filter(u => u.role === 'CANDIDATE');
        
        const matches = empVacancies.map(vac => {
          const scored = candidates.map(cand => {
            const match = calculateMatch(cand, vac);
            return { candidate: cand, score: match.score, reasons: match.reasons };
          }).filter(m => m.score > 30).sort((a, b) => b.score - a.score).slice(0, 3);
          
          return { vacancy: vac, topCandidates: scored };
        });
        
        return new Response(JSON.stringify(matches), { status: 200 });
      }

      if (path === '/api/applications' && method === 'GET') {
        const candId = query.get('candidateId');
        const empId = query.get('employerId');
        
        let result = applications;
        if (candId) result = result.filter(a => a.candidateId === candId);
        if (empId) result = result.filter(a => a.employerId === empId);
        
        const enriched = result.map(app => {
          const v = vacancies.find(v => v.id === app.vacancyId);
          const c = users.find(u => u.id === app.candidateId);
          return {
            ...app,
            vacancyTitle: v?.title || 'Неизвестная вакансия',
            candidateName: c?.name || 'Неизвестно',
            candidatePhone: c?.phone,
            candidateTelegram: c?.telegramId,
            candidateDistrict: c?.district,
            candidateSkills: c?.skills
          };
        });
        
        return new Response(JSON.stringify(enriched), { status: 200 });
      }

      if (path === '/api/applications' && method === 'POST') {
        const body = JSON.parse(init?.body as string);
        const vacancy = vacancies.find(v => v.id === body.vacancyId);
        const candidate = users.find(u => u.id === body.candidateId);
        
        if (!vacancy || !candidate) return new Response('Not found', { status: 404 });
        
        const match = calculateMatch(candidate, vacancy);
        
        const newApp: Application = {
          id: `app_${Date.now()}`,
          vacancyId: body.vacancyId,
          candidateId: body.candidateId,
          employerId: vacancy.employerId,
          message: body.message,
          status: 'PENDING',
          matchScore: match.score,
          matchReasons: match.reasons,
          createdAt: new Date().toISOString()
        };
        applications.push(newApp);
        return new Response(JSON.stringify(newApp), { status: 201 });
      }

      if (path.match(/^\/api\/applications\/(.+)$/) && method === 'PATCH') {
        const id = path.split('/')[3];
        const body = JSON.parse(init?.body as string);
        applications = applications.map(a => a.id === id ? { ...a, status: body.status } : a);
        return new Response(JSON.stringify(applications.find(a => a.id === id)), { status: 200 });
      }

      return new Response('Not found', { status: 404 });
    }
    
    return originalFetch(input, init);
  };
};
