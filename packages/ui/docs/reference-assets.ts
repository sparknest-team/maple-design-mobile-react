import { globSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import { standaloneSource } from "./standalone-source.ts";
import packageInfo from "../package.json" with { type: "json" };
import navigation from "./component-navigation.json" with { type: "json" };
import { docLanguages, localizedComponentPages, practicePages } from "./doc-routes.ts";

const sourceRoot = fileURLToPath(new URL("../src/", import.meta.url));
const practicesRoot = fileURLToPath(new URL("./practices/", import.meta.url));
type Language = typeof docLanguages[number];
const labels = {
  "zh-CN": { index: "当前构建的组件索引", package: "包", version: "版本", page: "组件页面", examples: "示例", practices: "业务场景", starter: "安装与快速开始" },
  "en-US": { index: "Component index for this build", package: "Package", version: "Version", page: "Component page", examples: "Examples", practices: "Business scenarios", starter: "Installation and quickstart" },
};

function optionalMarkdown(filename: string) {
  try {
    return readFileSync(filename, "utf8").trim();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return "";
    throw error;
  }
}

function componentName(id: string, language: Language) {
  const name = navigation.components.find(component => component.id === id)?.name;
  if (name && language === "zh-CN") return name;
  return id.split("-").map(word => word[0].toUpperCase() + word.slice(1)).join("");
}

export async function buildDocumentationReference() {
  const assets = new Map<string, string>();
  const examplesToPublish = new Map<string, string>();
  const components = Array.from(new Set([...localizedComponentPages, "themes"]));
  const versionPath = "reference/" + packageInfo.version;
  for (const language of docLanguages) {
    const words = labels[language];
    const folder = versionPath + "/" + language;
    const index = ["# " + packageInfo.name, "", "## " + words.index, "", "- " + words.version + ": `" + packageInfo.version + "`", ""];
    index.push("- [" + words.starter + "](../../../" + language + "/guide/quickstart/)", "");
    for (const id of components) {
      const name = componentName(id, language);
      const componentRoot = join(sourceRoot, id);
      const guideFile = join(componentRoot, `docs/examples.${language}.md`);
      const api = optionalMarkdown(join(componentRoot, `docs/api.${language}.md`)) || optionalMarkdown(join(componentRoot, `docs/${language}.md`));
      const pageRoute = id === "themes" ? "themes" : "components/" + id;
      const header = [
        "# " + name,
        "",
        words.package + ": `" + packageInfo.name + "`",
        words.version + ": `" + packageInfo.version + "`",
        words.page + ": [" + name + "](../../../../" + language + "/" + pageRoute + "/)",
        "",
      ].join("\n");

      function publishExample(filename: string) {
        const file = relative(sourceRoot, filename);
        if (file === ".." || file.startsWith(".." + sep) || isAbsolute(file) || !file.endsWith("." + language + ".tsx")) {
          throw new Error("Invalid " + language + " example reference for " + id + ": " + filename);
        }
        const target = file.split(sep).join("/");
        const asset = folder + "/examples/" + target;
        examplesToPublish.set(asset, filename);
        return "[" + target.split("/").at(-1) + "](../examples/" + target + ")";
      }

      const guide = optionalMarkdown(guideFile);
      const examples = guide
        ? guide.replace(/^<demo src="([^"]+)"><\/demo>[ \t]*$/gm, (_, file: string) =>
          publishExample(resolve(dirname(guideFile), file)),
        )
        : "## " + words.examples + "\n\n" + globSync("example/**/*.zh-CN.tsx", { cwd: componentRoot })
          .sort()
          .map(file => "- " + publishExample(join(componentRoot, file.replace(/\.zh-CN\.tsx$/, "." + language + ".tsx"))))
          .join("\n");
      assets.set(folder + "/components/" + id + ".md", [header, api, examples].filter(Boolean).join("\n\n") + "\n");
      index.push("- [" + name + "](components/" + id + ".md)");
    }

    index.push("", "## " + words.practices, "");
    for (const practice of practicePages) {
      const directory = join(practicesRoot, practice.id);
      const guide = readFileSync(join(directory, "guide." + language + ".md"), "utf8");
      const title = /^# ([^\n]+)\n/.exec(guide)?.[1];
      if (!title) throw new Error("Missing practice title for " + practice.id + " (" + language + ")");
      const filename = practice.demo + "." + language + ".tsx";
      examplesToPublish.set(folder + "/examples/practices/" + filename, join(directory, filename));
      assets.set(folder + "/" + practice.route + ".md", [
        guide.trim(),
        "[" + words.page + "](../../../../" + language + "/" + practice.route + "/)",
        "[" + filename + "](../examples/practices/" + filename + ")",
        "",
      ].join("\n\n"));
      index.push("- [" + title + "](" + practice.route + ".md)");
    }
    assets.set(folder + "/index.md", index.join("\n") + "\n");
    const shortIndex = [
      "# " + packageInfo.name,
      "",
      "> " + words.version + ": " + packageInfo.version,
      "",
      "- [" + words.index + "](" + folder + "/index.md)",
      ...components.map(id => "- [" + componentName(id, language) + "](" + folder + "/components/" + id + ".md)"),
      ...practicePages.map(practice => {
        const guide = readFileSync(join(practicesRoot, practice.id, "guide." + language + ".md"), "utf8");
        const title = /^# ([^\n]+)\n/.exec(guide)?.[1] ?? practice.id;
        return "- [" + title + "](" + folder + "/" + practice.route + ".md)";
      }),
      "",
    ].join("\n");
    assets.set("llms." + language + ".txt", shortIndex);
    if (language === "zh-CN") assets.set("llms.txt", shortIndex);
  }
  await Promise.all([...examplesToPublish].map(async ([asset, filename]) => {
    const source = await standaloneSource(readFileSync(filename, "utf8"), filename);
    assets.set(asset, source);
  }));
  for (const language of docLanguages) {
    const folder = versionPath + "/" + language;
    const sections = ["# " + packageInfo.name + " (" + packageInfo.version + " · " + language + ")"];
    for (const id of components) {
      const page = assets.get(folder + "/components/" + id + ".md");
      if (!page) continue;
      const expanded = page.replace(/\[([^\]]+\.tsx)\]\(\.\.\/examples\/([^)]+)\)/g, (match, label: string, rel: string) => {
        const code = assets.get(folder + "/examples/" + rel);
        return code ? "### " + label + "\n\n```tsx\n" + code.trim() + "\n```" : match;
      });
      sections.push(expanded.trim());
    }
    for (const practice of practicePages) {
      const page = assets.get(folder + "/" + practice.route + ".md");
      if (!page) continue;
      const expanded = page.replace(/\[([^\]]+\.tsx)\]\(\.\.\/examples\/([^)]+)\)/g, (match, label: string, rel: string) => {
        const code = assets.get(folder + "/examples/" + rel);
        return code ? "### " + label + "\n\n```tsx\n" + code.trim() + "\n```" : match;
      });
      sections.push(expanded.trim());
    }
    const fullText = sections.join("\n\n---\n\n") + "\n";
    assets.set("llms-full." + language + ".txt", fullText);
    if (language === "zh-CN") assets.set("llms-full.txt", fullText);
  }
  return assets;
}

export function documentationReference(): Plugin {
  return {
    name: "documentation-reference",
    async generateBundle() {
      for (const [fileName, source] of await buildDocumentationReference()) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
    configureServer(server) {
      let assets: ReturnType<typeof buildDocumentationReference> | undefined;
      server.watcher.on("all", (_event, filename) => {
        if (filename.startsWith(sourceRoot) || filename.startsWith(practicesRoot)) assets = undefined;
      });
      server.middlewares.use(async (request, response, next) => {
        const file = request.url?.split("?", 1)[0]?.slice(1);
        if (!file || !(file.startsWith("reference/") || /^llms(?:-full)?(?:\.(?:zh-CN|en-US))?\.txt$/.test(file))) return next();
        try {
          assets ??= buildDocumentationReference();
          const content = (await assets).get(file);
          if (content === undefined) {
            response.statusCode = 404;
            response.end();
            return;
          }
          response.setHeader("Content-Type", "text/plain; charset=utf-8");
          response.end(request.method === "HEAD" ? undefined : content);
        } catch (error) {
          assets = undefined;
          next(error);
        }
      });
    },
  };
}
