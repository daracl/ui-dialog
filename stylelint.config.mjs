// Stylelint 설정: 공통 규칙은 @daracl/lint-config 에서 관리한다(SCSS).
export default {
  extends: ["@daracl/lint-config/stylelint"],
  overrides: [
    {
      files: ["**/*.scss"],
      rules: {
        // word-wrap 을 overflow-wrap 으로 바꾸면 배포 CSS 가 달라지므로 그대로 둔다
        "property-no-deprecated": null,
        // 테마 색은 6자리(#000000)로 적고 그대로 CSS 변수 값으로 출력한다(@daracl/ui-style 과 같은 표기)
        "color-hex-length": null,
      },
    },
  ],
};
