module.exports = function (eleventyConfig) {
  // 1. 정적 파일 복사 (JS, Images 등)
  // src의 구조를 dist로 그대로 복사합니다.
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });

  // 2. Watch 설정 (파일 변경 감지)
  eleventyConfig.addWatchTarget("./src/scss/");

  // dateFilter 등록
  eleventyConfig.addFilter("dateFilter", (dateObj) => {
    // 날짜 객체를 YYYY-MM-DD 형식으로 변환
    const d = new Date(dateObj);
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  });

  // 'allPages'라는 이름으로 src/pages 폴더 내의 모든 html 파일을 수집
  eleventyConfig.addCollection("allPages", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/pages/**/*.html");
  });

  // 파일 확장자를 그대로 유지하도록 설정
  eleventyConfig.addGlobalData("permalink", () => {
    return (data) =>
      `${data.page.filePathStem}.${data.page.outputFileExtension}`;
  });

  // 전체 화면중, 상태값 filter
  eleventyConfig.addFilter("countStatus", (collection, statusValue) => {
    return collection.filter((post) => post.data.status === statusValue).length;
  });

  return {
    dir: {
      input: "src", // 개발 소스 폴더
      output: "dist", // 빌드 결과 폴더
      includes: "include", // @@include 대신 사용할 폴더 (src/include)
      layouts: "include/layout", // 레이아웃 폴더를 명시적으로 지정
    },
    // HTML 파일에서 사용할 템플릿 엔진 설정 (Nunjucks 권장)
    templateFormats: ["html", "md"],
    htmlTemplateEngine: "njk",
  };
};
