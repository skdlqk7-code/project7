# Polar Sandbox 설정

앱은 기본적으로 Polar Sandbox에 연결됩니다. 운영 환경으로 바꾸려면 프런트엔드와 Cloudflare Pages Function에 모두 `production`을 명시해야 합니다.

## Cloudflare Pages

프로젝트 설정에서 다음 값을 등록한 뒤 다시 배포하세요.

| 종류 | 이름 | 값 |
| --- | --- | --- |
| Secret | `POLAR_ACCESS_TOKEN` | Polar Sandbox 조직에서 발급한 Organization Access Token (`checkouts:write`, `checkouts:read` 권한 필요) |
| Variable | `POLAR_SERVER` | `sandbox` |
| Variable | `POLAR_ALLOWED_PRODUCT_IDS` | Sandbox 상품 UUID 목록 (여러 개면 쉼표로 구분) |
| Build variable | `VITE_POLAR_SERVER` | `sandbox` |
| Build variable | `VITE_POLAR_PRODUCT_ID_AVATAR_PACK` | Sandbox의 아바타 팩 상품 UUID |
| Build variable | `VITE_POLAR_PRODUCT_ID_ROOM_BUNDLE` | Sandbox의 룸 번들 상품 UUID |
| Build variable | `VITE_POLAR_PRODUCT_ID_TEMPLATE_KIT` | Sandbox의 템플릿 키트 상품 UUID |
| Build variable | `VITE_POLAR_PRODUCT_ID_SAAS_PRO` | Sandbox의 Pro 상품 UUID |

`POLAR_ALLOWED_PRODUCT_IDS`에는 프런트엔드에서 결제할 Sandbox 상품 UUID를 모두 넣으세요. 아바타 팩 ID를 포함한 상품 ID는 기본으로 지정되어 있지 않으므로 Sandbox 대시보드에서 만든 상품 ID를 설정해야 합니다. Sandbox와 Production의 상품 및 액세스 토큰은 서로 바꿔 쓸 수 없습니다.

## 로컬 개발

로컬에서 Functions까지 시험할 때는 프로젝트 루트의 `.dev.vars`에 서버 변수를 설정하고, Vite 빌드 변수를 `.env.local`에 설정한 뒤 Pages 개발 서버로 실행합니다. 두 파일 모두 저장소에 추가하지 마세요.

`.dev.vars`:

```dotenv
POLAR_SERVER=sandbox
POLAR_ACCESS_TOKEN=YOUR_POLAR_SANDBOX_ORGANIZATION_ACCESS_TOKEN
POLAR_ALLOWED_PRODUCT_IDS=YOUR_SANDBOX_PRODUCT_UUID
```

`.env.local`:

```dotenv
VITE_POLAR_SERVER=sandbox
VITE_POLAR_PRODUCT_ID_AVATAR_PACK=YOUR_SANDBOX_PRODUCT_UUID
```

그 다음 `npm run build` 후 `npx wrangler pages dev dist`로 실행하세요. 다른 상품도 테스트하려면 해당 `VITE_POLAR_PRODUCT_ID_*`와 `POLAR_ALLOWED_PRODUCT_IDS`에 Sandbox 상품 UUID를 추가하세요. Polar 임베드 체크아웃은 현재 사이트의 origin을 세션 생성 요청에 전달합니다.
