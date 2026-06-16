# React Movie App — TMDB 영화 사이트 클론 코딩 프로젝트

> 학교 캡스톤 프로젝트의 일환으로, 아래 강의를 학습하며 영화 정보 서비스 **TMDB(The Movie DB)** 를 클론 코딩한 결과물입니다.
>
> **학습 강의:** [따라하며 배우는 노드, 리액트 영화사이트 만들기 (인프런)](https://www.inflearn.com/course/%EB%94%B0%EB%9D%BC%ED%95%98%EB%A9%B0-%EB%B0%B0%EC%9A%B0%EB%8A%94-%EB%85%B8%EB%93%9C-%EB%A6%AC%EC%95%A1%ED%8A%B8-%EC%98%81%ED%99%94%EC%82%AC%EC%9D%B4%ED%8A%B8-%EB%A7%8C%EB%93%A4%EA%B8%B0?cid=324906)

---

## 1. 프로젝트 개요

본 프로젝트는 캡스톤 프로젝트 진행에 앞서, 웹 서비스 개발에 필요한 기술 역량을 확보하기 위해 진행한 **학습 기반 클론 코딩**입니다.
위 인프런 강의를 학습하며 영화 정보 서비스 TMDB의 핵심 기능을 직접 구현하였고, 그 과정에서 다음 기술들을 실무 수준으로 다루는 것을 목표로 하였습니다.

- React 기반의 SPA(Single Page Application) 개발
- 외부 **REST API(TMDB API)** 연동 및 비동기 데이터 패칭
- **JWT + 쿠키** 기반 인증/인가 및 NoSQL 데이터베이스 모델링
- 프론트엔드와 백엔드의 분리 및 연동, 빌드/배포 구성

## 2. 주요 기능

| 영역 | 구현 내용 |
|------|-----------|
| **인증** | 회원가입, 로그인/로그아웃 (JWT + 쿠키 기반, 비밀번호 암호화) |
| **영화 목록** | TMDB 인기 영화 목록 표시, 메인 배너, 더 보기(페이징) |
| **영화 검색** | 검색어 기반 영화 검색 및 결과 페이징 |
| **영화 상세** | 영화 상세 정보, 출연진, 예고편(트레일러) 표시 |
| **즐겨찾기** | 영화 즐겨찾기 추가/삭제, 즐겨찾기 목록 페이지 |
| **댓글 / 좋아요** | 영화·댓글에 대한 댓글, 대댓글, 좋아요/싫어요 |

## 3. 기술 스택

### Frontend
- **React 16**
- **Redux** (redux-thunk, redux-promise)
- **Ant Design (antd)** (UI 컴포넌트)
- **axios** (HTTP 통신), **TMDB API** (영화 데이터)
- **React Router**, **Formik + Yup** (폼/유효성 검증), **react-icons**

### Backend
- **Node.js**, **Express**
- **MongoDB** + **Mongoose (ODM)**
- **JWT (jsonwebtoken)** + **cookie-parser** (인증), **bcryptjs** (비밀번호 암호화)
- **cors**, **body-parser**, **moment**

## 4. 프로젝트 구조

```
react-movie-app-ko-master/
├── client/         # 프론트엔드 (React)
│   └── src/
│       ├── components/
│       │   ├── App.js          # 라우팅 설정
│       │   ├── Config.js        # API 키 / 엔드포인트 상수
│       │   └── views/           # 페이지 컴포넌트
│       │       ├── LandingPage/   # 메인 (영화 목록 + 검색)
│       │       ├── LoginPage/      # 로그인
│       │       ├── RegisterPage/   # 회원가입
│       │       ├── MovieDetail/    # 영화 상세 (댓글/좋아요/즐겨찾기)
│       │       ├── FavoritePage/   # 즐겨찾기 목록
│       │       └── NavBar/, Footer/
│       ├── _actions/, _reducers/  # Redux (유저 상태 관리)
│       └── hoc/auth.js          # 페이지별 접근 권한 제어 HOC
│
└── server/         # 백엔드 (Express + MongoDB)
    ├── index.js      # 서버 진입점 (DB 연결 + 라우트 등록)
    ├── config/       # 환경 설정 (key/dev/prod)
    ├── models/       # 데이터베이스 모델 (User, Comment, Favorite, Like 등)
    ├── routes/       # REST API 라우터 (users, favorite, comment, like)
    └── middleware/   # 인증 미들웨어 (auth.js)
```

## 5. 실행 방법

### 사전 준비
- [Node.js](https://nodejs.org) 설치
- [MongoDB Atlas](https://www.mongodb.com/atlas) 계정 및 클러스터 (접속 URI 발급)
- [TMDB API](https://www.themoviedb.org/settings/api) 키 발급

### 백엔드 (루트 디렉터리)
```bash
npm install                          # 서버 의존성 설치
# server/config/dev.js 파일을 생성하고 MongoDB 접속 정보를 입력
#   module.exports = { mongoURI: 'mongodb+srv://...' }
npm run backend                      # 백엔드 서버 실행 (http://localhost:5000)
```

### 프론트엔드 (`client/`)
```bash
cd client
npm install                          # 프론트엔드 의존성 설치
# src/components/Config.js 의 API_KEY 에 TMDB API 키 입력
npm start                            # 개발 서버 실행 (http://localhost:3000)
```

> 루트에서 `npm run dev` 를 실행하면 `concurrently` 로 백엔드와 프론트엔드를 동시에 구동할 수 있습니다.

## 6. 학습 성과

본 클론 코딩을 통해 다음을 학습하였으며, 이후 캡스톤 본 프로젝트에 적용할 예정입니다.

- **외부 API 연동**: TMDB REST API 를 활용한 영화 데이터 패칭, 검색, 페이징 처리
- **상태 관리**: Redux(thunk/promise 미들웨어)를 통한 전역 유저 상태 관리 및 비동기 흐름 제어
- **인증/인가 설계**: JWT 와 쿠키를 결합한 로그인 유지, HOC 를 이용한 페이지별 접근 권한 제어
- **데이터 모델링**: 사용자–영화–댓글–좋아요–즐겨찾기 간 관계를 Mongoose ODM 으로 설계

---

> 본 프로젝트의 코드는 위 인프런 강의의 학습 목적으로 작성되었습니다.
