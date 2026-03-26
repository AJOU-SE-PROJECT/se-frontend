# se-frontend

React + TypeScript 기반 프론트엔드 프로젝트입니다.

## 기술 스택

| 역할 | 라이브러리 |
|------|-----------|
| Framework | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| HTTP Client | Axios |
| Form | React Hook Form |
| Validation | Zod |

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example`을 복사해 `.env` 파일을 만들고 값을 설정합니다.

```bash
cp .env.example .env
```

| 변수명 | 설명 | 예시 |
|--------|------|------|
| `VITE_API_BASE_URL` | 백엔드 API 서버 주소 | `http://localhost:8080` |

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 으로 접속합니다.

### 4. 빌드

```bash
npm run build
```

빌드 결과물은 `dist/` 폴더에 생성됩니다.

### 5. 빌드 결과물 미리보기

```bash
npm run preview
```

## 폴더 구조

```
src/
├── features/          # 기능별 모듈 (도메인 단위 분리)
│   └── {feature}/
│       ├── components/   # 해당 기능 전용 컴포넌트
│       ├── hooks/        # 해당 기능 전용 훅
│       ├── api/          # API 호출 함수
│       └── types.ts      # 타입 정의
├── pages/             # 라우트 단위 페이지 컴포넌트
├── shared/            # 공통 재사용 요소
│   ├── api/           # axios 인스턴스 등 공통 API 설정
│   ├── components/    # 공통 UI 컴포넌트
│   ├── hooks/         # 공통 훅
│   └── types/         # 공통 타입
└── App.tsx            # 라우팅 설정
```

## Path Alias

`@/`는 `src/`를 가리킵니다.

```ts
import axiosInstance from '@/shared/api/axiosInstance'
```
