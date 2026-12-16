// ESLint 설정: 공통 규칙은 @daracl/lint-config 에서 관리한다.
// 코드 포맷도 ESLint(@stylistic) 가 맡는다(Prettier 미사용). 값은 기존 코드에 맞췄다.
import daracl from "@daracl/lint-config/eslint";
import globals from "@daracl/lint-config/globals";

export default daracl(
  {
    vue: false,
    html: false,
    autoImport: false,
    ignores: ["docs/**", "example/**", "uitest/**", "style/**", ".claude/**"],
    browser: ["src/**", "test/**"],
    node: ["*.{js,mjs,cjs}", "scripts/**", "test/**"],
    // 2칸, 큰따옴표, 세미콜론(기본값) + 여러 줄 끝 쉼표, 화살표 함수 인자 괄호
    format: {
      commaDangle: "always-multiline",
      arrowParens: true,
      quoteProps: "as-needed",
    },
  },
  // 큰따옴표가 들어 있는 문자열(HTML 조각 등)은 작은따옴표로 쓴다
  {
    rules: { "@stylistic/quotes": ["error", "double", { avoidEscape: true }] },
  },
  // 빌드할 때 vite 가 package.json 의 version 으로 바꿔 넣는 값
  {
    files: ["src/**"],
    languageOptions: { globals: { APP_VERSION: "readonly" } },
  },
  {
    files: ["test/**"],
    languageOptions: { globals: globals.jest },
    // `get() { return this.clientX; }` 같은 한 줄 접근자를 쓴다
    rules: { "@stylistic/max-statements-per-line": "off" },
  },
  // CommonJS 로 작성한 설정 파일과 테스트 도우미
  {
    files: ["babel.config.js", "jest.config.js", "test/helpers/compileStyle.js", "test/style.test.js", "test/__mocks__/**"],
    languageOptions: { sourceType: "commonjs" },
  },
);
