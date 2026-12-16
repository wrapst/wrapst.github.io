const componentTemplateCache = new Map();

function getComponentTemplate(comp) {
  if (componentTemplateCache.has(comp)) {
    return componentTemplateCache.get(comp);
  }

  const promise = fetch(`${comp}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Component not found: ${comp}`);
      }
      return res.text();
    })
    .then((text) => new Function("obj", "return `" + text + "`;"))
    .catch((error) => {
      componentTemplateCache.delete(comp);
      throw error;
    });

  componentTemplateCache.set(comp, promise);
  return promise;
}

async function load(comp, where, obj) {
  const target = document.getElementById(where);
  if (!target) {
    return;
  }

  try {
    const template = await getComponentTemplate(comp);
    target.innerHTML += template(obj);
  } catch (e) {
    console.error(e);
  }
}

const articleCache = {};

async function getArticleData(slug) {
  if (articleCache[slug]) {
    return articleCache[slug];
  }

  try {
    const response = await fetch(`/articles/${slug}/article.js`);
    if (!response.ok) {
      throw new Error(`Failed to fetch article script: ${slug}`);
    }

    const code = await response.text();
    let articleData = null;

    const fakeDoc = {
      addEventListener: (event, cb) => cb(),
    };
    const fakeLoadArticle = (art) => {
      articleData = art;
    };

    new Function("document", "loadArticle", code)(fakeDoc, fakeLoadArticle);

    if (!articleData) {
      throw new Error(`Could not parse article data for: ${slug}`);
    }

    const hero =
      articleData.sections?.find((section) => section.type === "hero")?.data ||
      {};

    const result = {
      ...articleData,
      slug,
      title: articleData.title || hero.title || "",
      subtitle:
        articleData.subtitle || hero.subtitle || articleData.title || "",
      category: articleData.category || "",
      image: (hero.image || "").replace(/^\.?\//, ""),
      alt: hero.alt || articleData.title || "",
      url: `/articles/${slug}/`,
    };

    articleCache[slug] = result;
    return result;
  } catch (error) {
    console.error(`Error loading article details for "${slug}":`, error);
    return null;
  }
}

async function loadArticle(article) {
  const container = document.getElementById("article-content");

  if (!container) {
    console.error("Article container not found.");
    return;
  }

  const sections = Array.isArray(article?.sections) ? article.sections : [];
  const uniqueTypes = [...new Set(sections.map((section) => section.type))];

  const [templateEntries] = await Promise.all([
    Promise.all(
      uniqueTypes.map(async (type) => {
        try {
          const template = await getComponentTemplate(
            `/component/article/${type}.html`,
          );
          return [type, template];
        } catch (error) {
          console.error(`Error loading component "${type}"`, error);
          return [type, null];
        }
      }),
    ),
    Promise.all(
      sections.map(async (section) => {
        if (
          section.type === "suggested" &&
          Array.isArray(section.data?.articles)
        ) {
          section.data.articles = (
            await Promise.all(
              section.data.articles.map(async (item) => {
                if (typeof item === "string") {
                  return await getArticleData(item);
                }
                return item;
              }),
            )
          ).filter(Boolean);
        }
      }),
    ),
  ]);

  const templates = Object.fromEntries(templateEntries);
  const htmlParts = [];

  for (const section of sections) {
    const template = templates[section.type];
    if (!template) {
      continue;
    }

    try {
      htmlParts.push(template(section.data || {}));
    } catch (error) {
      console.error(`Error rendering component "${section.type}"`, error);
    }
  }

  container.innerHTML = htmlParts.join("");
}
