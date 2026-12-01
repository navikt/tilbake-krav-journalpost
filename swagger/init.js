window.ui = SwaggerUIBundle({
  url: "openapi.yaml",
  dom_id: "#swagger-ui",
  // Ingen backend finnes: skru av "Try it out".
  supportedSubmitMethods: [],
  // Lyst tema gir bedre kontrast enn standardtemaet (agate).
  syntaxHighlight: { theme: "idea" },
});
