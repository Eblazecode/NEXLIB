# NEXLIB

NEXLIB is an institutional library management and knowledge infrastructure platform by NEXTAR Quantum Systems.

## Monorepo structure

- `frontend/`: Next.js App Router, TypeScript and Tailwind CSS marketing site.
- `backend/`: Django REST Framework API foundation.

## Brand system

- NEXLIB Navy: `#102C3B`
- Innovation Emerald: `#087F68`
- Knowledge Mist: `#E9F0ED`
- Academic Gold: `#D5A64B`
- Graphite: `#17232D`
- Typography: Montserrat (explicit brand requirement).

## Local development

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver
```

The frontend is configured to use `http://localhost:8000/api` by default. Set `NEXT_PUBLIC_API_URL` to override it.

## Quality requirements

The project follows the supplied UNVIBE design and finish standard, with the explicit exception that Montserrat is required by the product owner. Avoid template-like layouts, gradients, decorative labels and unsupported customer claims. Verify WCAG 2.2 AA contrast, mobile layout, visible focus, reduced motion and form states before release.

## Status

Initial scaffold. No production credentials, customer endorsements, pricing or deployment claims are included.
