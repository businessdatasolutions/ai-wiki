import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import BacklinksWithAliases from "./extensions/backlinks-with-aliases"
import RelationshipsPanel from "./extensions/relationships-panel"
import CatalogFooter from "./extensions/catalog-footer"

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [RelationshipsPanel()],
  footer: CatalogFooter({
    links: {
      GitHub: "https://github.com/businessdatasolutions/ai-wiki",
    },
  }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer(),
  ],
  right: [
    Component.Graph({
      localGraph: { showTags: true, removeTags: [], maxNodes: 150 },
      // Pages only, standing still. With tags this is ~7,800 nodes, 90% of them tags,
      // which freezes the browser. index and log link to nearly every page.
      globalGraph: {
        showTags: false,
        removeTags: [],
        removeSlugs: ["index", "log"],
        maxNodes: 1200,
        animate: false,
        drag: false,
      },
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    BacklinksWithAliases(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer(),
  ],
  right: [],
}
