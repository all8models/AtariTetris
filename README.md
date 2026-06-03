# Atari Tetris Web

A purely client-side static web application recreating the classic 1988 Atari Arcade Tetris experience. Built with Vanilla JavaScript, HTML5 Canvas, and CSS3, utilizing Vite as the build tool.

## Features
- **Authentic Retro Feel**: CRT scanlines, neon grids, pure black background, and pixel-perfect rendering.
- **Classic Gameplay**: 10x20 board, 7 classic Tetrominoes, scoring/level/speed mechanics.
- **Audio Synthesis**: Uses the Web Audio API for BGM and Sound Effects without external asset dependencies.
- **Responsive Layout**: Sidebar for score, level, and next-piece previews.

## Controls
- **Arrow Left / Right**: Move piece
- **Arrow Down**: Soft drop
- **Arrow Up / X**: Rotate Clockwise
- **Z**: Rotate Counter-Clockwise
- **Space / C**: Hard Drop

## Local Development
1. Ensure Node.js is installed.
2. Run `npm install`
3. Run `npm run dev` to start the local development server.

## Deployment (Vercel)
This project is configured to deploy directly to Vercel via the `vercel.json` and standard Vite build scripts (`npm run build`).

## Docker 연동 및 운영 환경(Production) 배포

이 프로젝트는 Docker Compose를 활용하여 쉽게 개발 환경을 구성하고, 운영 환경으로 배포할 수 있습니다.

### 1. 로컬 개발 (Development)
소스 코드 수정 시 즉시 반영(HMR)되는 개발 서버를 도커 컨테이너로 실행합니다.
```bash
# 이미지 빌드 및 컨테이너 백그라운드 실행
docker compose up -d --build

# 서비스 정지 및 컨테이너 삭제
docker compose down
```
- 실행 후 브라우저에서 `http://localhost:3000` 으로 접속할 수 있습니다.

### 2. 운영 환경 이행 (Production)
본서버(운영 환경)에서는 Vite 개발 서버 대신 **Nginx**를 사용하여 최적화 빌드된 정적 파일을 서빙하는 것이 성능과 보안상 유리합니다. 다음 순서로 운영 환경을 구성할 수 있습니다.

#### A. 운영용 Dockerfile 분리 생성 (예: `Dockerfile.prod`)
```dockerfile
# 1단계: 빌드 (Node.js)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# 2단계: 서빙 (Nginx)
FROM nginx:alpine
# 빌드된 결과물(dist)을 Nginx 기본 서빙 폴더로 복사
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### B. 운영용 docker-compose 분리 생성 (예: `docker-compose.prod.yml`)
```yaml
services:
  app-prod:
    build:
      context: .
      dockerfile: Dockerfile.prod
    ports:
      - "80:80"  # 실제 운영 포트
    restart: always
```

#### C. 본서버에서 배포 실행
본서버에 소스코드를 클론한 후, 운영용 설정 파일을 지정하여 컨테이너를 실행합니다.
```bash
docker compose -f docker-compose.prod.yml up -d --build
```
- 실행이 완료되면 운영 서버의 주소(80 포트)로 즉시 서비스가 오픈됩니다.
