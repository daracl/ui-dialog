// jest(babel-jest) 전용 설정이다. 빌드는 vite 가 하고 babel 을 쓰지 않는다.
// 테스트는 현재 Node 에서만 실행되므로 ESM → CommonJS 변환만 필요하다. (브라우저 대상 polyfill · 문법 변환 plugin 은 두지 않는다)
module.exports = {
  presets: [["@babel/preset-env", { targets: { node: "current" } }]],
};
