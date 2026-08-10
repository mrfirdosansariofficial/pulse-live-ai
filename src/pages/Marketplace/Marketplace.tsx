import {
  useMemo,
  useState,
  type ReactElement,
} from "react";

import {
  IconArrowLeft,
  IconArrowRight,
  IconBolt,
  IconBrain,
  IconBriefcase,
  IconChevronRight,
  IconCode,
  IconLayoutDashboard,
  IconSearch,
  IconShoppingBag,
  IconSparkles,
  IconTemplate,
  IconTrendingUp,
  IconUsers,
} from "@tabler/icons-react";

import { useNavigate } from "react-router-dom";

import styles from "./Marketplace.module.css";

/* ============================================================================
 * TYPES
 * ========================================================================== */

type TemplateCategory =
  | "All"
  | "AI Agents"
  | "Business"
  | "Dashboards"
  | "Marketing"
  | "Commerce"
  | "Social"
  | "Design Systems";

type TemplateStatus =
  | "Featured"
  | "Trending"
  | "Recent";

interface Template {
  id: string;
  name: string;
  description: string;
  category: Exclude<TemplateCategory, "All">;
  author: string;
  authorInitials: string;
  uses: number;
  rating: number;
  tags: string[];
  status: TemplateStatus;
  featured: boolean;
  colorClass:
    | "purple"
    | "blue"
    | "orange"
    | "green"
    | "pink"
    | "indigo";
  icon:
    | "ai"
    | "dashboard"
    | "commerce"
    | "business"
    | "marketing"
    | "social";
}

/* ============================================================================
 * CATEGORY DATA
 * ========================================================================== */

const categories: Array<{
  label: TemplateCategory;
  icon: typeof IconTemplate;
}> = [
  {
    label: "All",
    icon: IconTemplate,
  },
  {
    label: "AI Agents",
    icon: IconBrain,
  },
  {
    label: "Business",
    icon: IconBriefcase,
  },
  {
    label: "Dashboards",
    icon: IconLayoutDashboard,
  },
  {
    label: "Marketing",
    icon: IconSparkles,
  },
  {
    label: "Commerce",
    icon: IconShoppingBag,
  },
  {
    label: "Social",
    icon: IconUsers,
  },
  {
    label: "Design Systems",
    icon: IconCode,
  },
];

/* ============================================================================
 * TEMPLATE DATA
 * ========================================================================== */

const templates: Template[] = [
  {
    id: "ai-agent-command-center",
    name: "AI Agent Command Center",
    description:
      "Build, monitor and manage intelligent AI agents from one operational workspace.",
    category: "AI Agents",
    author: "PulseLive AI",
    authorInitials: "PL",
    uses: 1248,
    rating: 4.9,
    tags: ["AI", "Agents", "Automation"],
    status: "Featured",
    featured: true,
    colorClass: "purple",
    icon: "ai",
  },
  {
    id: "operations-dashboard",
    name: "Operations Dashboard",
    description:
      "A production-ready operations dashboard for monitoring business activity and KPIs.",
    category: "Dashboards",
    author: "PulseLive AI",
    authorInitials: "PL",
    uses: 982,
    rating: 4.8,
    tags: ["Analytics", "KPIs", "Operations"],
    status: "Featured",
    featured: true,
    colorClass: "blue",
    icon: "dashboard",
  },
  {
    id: "commerce-control-center",
    name: "Commerce Control Center",
    description:
      "Manage products, orders, customers and commerce performance in one workspace.",
    category: "Commerce",
    author: "PulseTemplates",
    authorInitials: "PT",
    uses: 764,
    rating: 4.8,
    tags: ["Commerce", "Orders", "Products"],
    status: "Featured",
    featured: true,
    colorClass: "orange",
    icon: "commerce",
  },
  {
    id: "business-workspace",
    name: "Business Workspace",
    description:
      "A collaborative workspace for teams, projects, workflows and business operations.",
    category: "Business",
    author: "Replit Community",
    authorInitials: "RC",
    uses: 621,
    rating: 4.7,
    tags: ["Teams", "Projects", "Workflow"],
    status: "Trending",
    featured: false,
    colorClass: "green",
    icon: "business",
  },
  {
    id: "marketing-command-center",
    name: "Marketing Command Center",
    description:
      "Plan campaigns, monitor performance and organize your marketing workflow.",
    category: "Marketing",
    author: "Studio Labs",
    authorInitials: "SL",
    uses: 534,
    rating: 4.7,
    tags: ["Marketing", "Campaigns", "Growth"],
    status: "Trending",
    featured: false,
    colorClass: "pink",
    icon: "marketing",
  },
  {
    id: "social-community-hub",
    name: "Social Community Hub",
    description:
      "Launch a modern social platform with profiles, feeds, communities and engagement.",
    category: "Social",
    author: "Community Labs",
    authorInitials: "CL",
    uses: 417,
    rating: 4.6,
    tags: ["Social", "Community", "Profiles"],
    status: "Trending",
    featured: false,
    colorClass: "indigo",
    icon: "social",
  },
  {
    id: "ai-research-workspace",
    name: "AI Research Workspace",
    description:
      "Organize research, documents, AI analysis and knowledge workflows in one place.",
    category: "AI Agents",
    author: "Future Labs",
    authorInitials: "FL",
    uses: 389,
    rating: 4.8,
    tags: ["Research", "AI", "Knowledge"],
    status: "Recent",
    featured: false,
    colorClass: "purple",
    icon: "ai",
  },
  {
    id: "revenue-analytics",
    name: "Revenue Analytics",
    description:
      "Track revenue, growth, customer metrics and financial performance with clarity.",
    category: "Dashboards",
    author: "Data Studio",
    authorInitials: "DS",
    uses: 302,
    rating: 4.6,
    tags: ["Revenue", "Analytics", "Finance"],
    status: "Recent",
    featured: false,
    colorClass: "blue",
    icon: "dashboard",
  },
  {
    id: "creator-commerce",
    name: "Creator Commerce",
    description:
      "Combine creator profiles, content, products and commerce into one experience.",
    category: "Commerce",
    author: "Creator Labs",
    authorInitials: "CR",
    uses: 274,
    rating: 4.7,
    tags: ["Creators", "Shopping", "Content"],
    status: "Recent",
    featured: false,
    colorClass: "orange",
    icon: "commerce",
  },
];

/* ============================================================================
 * HELPERS
 * ========================================================================== */

function formatUses(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  }

  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}K`;
  }

  return String(value);
}

function getTemplateIcon(
  icon: Template["icon"],
): ReactElement {
  switch (icon) {
    case "ai":
      return <IconBrain size={23} stroke={1.8} />;

    case "dashboard":
      return (
        <IconLayoutDashboard
          size={23}
          stroke={1.8}
        />
      );

    case "commerce":
      return (
        <IconShoppingBag
          size={23}
          stroke={1.8}
        />
      );

    case "business":
      return (
        <IconBriefcase
          size={23}
          stroke={1.8}
        />
      );

    case "marketing":
      return (
        <IconSparkles
          size={23}
          stroke={1.8}
        />
      );

    case "social":
      return (
        <IconUsers
          size={23}
          stroke={1.8}
        />
      );

    default:
      return (
        <IconTemplate
          size={23}
          stroke={1.8}
        />
      );
  }
}

/* ============================================================================
 * PREMIUM TEMPLATE VISUAL
 *
 * Inline SVG means the cards have real visual previews immediately.
 * No external image dependency is required.
 * ========================================================================== */

function TemplatePreview({
  template,
}: {
  template: Template;
}): ReactElement {
  const palettes = {
    purple: {
      background: "#09081b",
      panel: "#161331",
      panel2: "#211b48",
      accent: "#735cff",
      accent2: "#9a7cff",
      line: "#302866",
    },
    blue: {
      background: "#071323",
      panel: "#10213b",
      panel2: "#172f52",
      accent: "#4f6fff",
      accent2: "#7d8fff",
      line: "#29446c",
    },
    orange: {
      background: "#17100b",
      panel: "#2b1b0e",
      panel2: "#382412",
      accent: "#a86bff",
      accent2: "#c58cff",
      line: "#52391e",
    },
    green: {
      background: "#071714",
      panel: "#0f2721",
      panel2: "#14362c",
      accent: "#55d6a4",
      accent2: "#8af0c6",
      line: "#255343",
    },
    pink: {
      background: "#190b17",
      panel: "#2a1225",
      panel2: "#391830",
      accent: "#e66ad5",
      accent2: "#f69be9",
      line: "#5a2850",
    },
    indigo: {
      background: "#0b0b1c",
      panel: "#17172f",
      panel2: "#202047",
      accent: "#7880ff",
      accent2: "#9ea5ff",
      line: "#33366d",
    },
  }[template.colorClass];

  const gradientId = `preview-${template.id}`;

  return (
    <svg
      className={styles.previewImage}
      viewBox="0 0 760 430"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${template.name} preview`}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor={palettes.accent}
            stopOpacity="0.34"
          />
          <stop
            offset="55%"
            stopColor={palettes.accent2}
            stopOpacity="0.08"
          />
          <stop
            offset="100%"
            stopColor="#000000"
            stopOpacity="0"
          />
        </linearGradient>

        <filter id={`${gradientId}-blur`}>
          <feGaussianBlur stdDeviation="28" />
        </filter>
      </defs>

      <rect
        width="760"
        height="430"
        fill={palettes.background}
      />

      <ellipse
        cx="230"
        cy="45"
        rx="250"
        ry="150"
        fill={palettes.accent}
        opacity="0.13"
        filter={`url(#${gradientId}-blur)`}
      />

      <rect
        x="18"
        y="18"
        width="724"
        height="394"
        rx="18"
        fill={palettes.panel}
        stroke={palettes.line}
      />

      {/* Browser toolbar */}
      <rect
        x="18"
        y="18"
        width="724"
        height="40"
        rx="18"
        fill="#0c1020"
      />

      <circle
        cx="38"
        cy="38"
        r="5"
        fill="#62687d"
      />
      <circle
        cx="55"
        cy="38"
        r="5"
        fill="#62687d"
      />
      <circle
        cx="72"
        cy="38"
        r="5"
        fill="#62687d"
      />

      <rect
        x="110"
        y="31"
        width="180"
        height="13"
        rx="6"
        fill="#20263b"
      />

      <rect
        x="665"
        y="30"
        width="48"
        height="15"
        rx="7"
        fill={palettes.accent}
        opacity="0.8"
      />

      {/* Sidebar */}
      <rect
        x="34"
        y="75"
        width="118"
        height="318"
        rx="10"
        fill="#0d1223"
        stroke={palettes.line}
      />

      <rect
        x="48"
        y="91"
        width="62"
        height="9"
        rx="4"
        fill={palettes.accent}
      />

      {[125, 151, 177, 203, 229].map(
        (y, index) => (
          <g key={y}>
            <rect
              x="48"
              y={y}
              width={index === 0 ? 82 : 65}
              height="8"
              rx="4"
              fill={
                index === 0
                  ? palettes.accent2
                  : "#3c4257"
              }
              opacity={
                index === 0 ? 0.8 : 0.75
              }
            />
            <rect
              x="48"
              y={y + 13}
              width="40"
              height="5"
              rx="2"
              fill="#272d41"
            />
          </g>
        ),
      )}

      {/* Main heading */}
      <rect
        x="175"
        y="76"
        width="230"
        height="15"
        rx="7"
        fill="#f4f5ff"
        opacity="0.9"
      />

      <rect
        x="175"
        y="100"
        width="165"
        height="7"
        rx="3"
        fill="#727a91"
      />

      {/* KPI cards */}
      {[175, 318, 461, 604].map(
        (x, index) => (
          <g key={x}>
            <rect
              x={x}
              y="130"
              width="126"
              height="74"
              rx="10"
              fill={palettes.panel2}
              stroke={palettes.line}
            />

            <rect
              x={x + 13}
              y="145"
              width="48"
              height="6"
              rx="3"
              fill="#6d748a"
            />

            <rect
              x={x + 13}
              y="163"
              width={38 + index * 8}
              height="16"
              rx="4"
              fill="#f7f8ff"
              opacity="0.9"
            />

            <circle
              cx={x + 106}
              cy="151"
              r="6"
              fill={palettes.accent}
            />
          </g>
        ),
      )}

      {/* Large analytics panel */}
      <rect
        x="175"
        y="220"
        width="360"
        height="157"
        rx="12"
        fill={palettes.panel2}
        stroke={palettes.line}
      />

      <rect
        x="192"
        y="237"
        width="100"
        height="8"
        rx="4"
        fill="#dfe2ef"
      />

      <rect
        x="192"
        y="252"
        width="70"
        height="5"
        rx="2"
        fill="#5d657b"
      />

      {/* Chart */}
      <polyline
        points="195,340 235,319 275,326 315,288 355,302 395,266 435,280 475,250 515,264"
        fill="none"
        stroke={palettes.accent2}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <polyline
        points="195,340 235,319 275,326 315,288 355,302 395,266 435,280 475,250 515,264 515,360 195,360"
        fill={`url(#${gradientId})`}
        opacity="0.7"
      />

      {/* Right activity panel */}
      <rect
        x="552"
        y="220"
        width="160"
        height="157"
        rx="12"
        fill={palettes.panel2}
        stroke={palettes.line}
      />

      <rect
        x="570"
        y="238"
        width="85"
        height="8"
        rx="4"
        fill="#dfe2ef"
      />

      {[268, 299, 330].map(
        (y, index) => (
          <g key={y}>
            <circle
              cx="580"
              cy={y}
              r="7"
              fill={palettes.accent}
              opacity="0.85"
            />
            <rect
              x="595"
              y={y - 6}
              width={75 - index * 12}
              height="7"
              rx="3"
              fill="#6e768b"
            />
            <rect
              x="595"
              y={y + 7}
              width={55 - index * 8}
              height="5"
              rx="2"
              fill="#343b50"
            />
          </g>
        ),
      )}

      {/* Premium gradient overlay */}
      <rect
        x="18"
        y="18"
        width="724"
        height="394"
        rx="18"
        fill={`url(#${gradientId})`}
        pointerEvents="none"
      />
    </svg>
  );
}

/* ============================================================================
 * TEMPLATE CARD
 * ========================================================================== */

interface TemplateCardProps {
  template: Template;
  onUseTemplate: (template: Template) => void;
}

function TemplateCard({
  template,
  onUseTemplate,
}: TemplateCardProps): ReactElement {
  return (
    <article
      className={`${styles.templateCard} ${styles[template.colorClass]}`}
    >
      <div className={styles.preview}>
        <TemplatePreview template={template} />

        <div className={styles.previewIcon}>
          {getTemplateIcon(template.icon)}
        </div>

        {template.status === "Featured" && (
          <span className={styles.featuredBadge}>
            <IconSparkles
              size={11}
              stroke={2}
            />
            Featured
          </span>
        )}
      </div>

      <div className={styles.templateBody}>
        <div className={styles.templateMeta}>
          <span className={styles.category}>
            {template.category}
          </span>

          <span className={styles.rating}>
            ★ {template.rating.toFixed(1)}
          </span>
        </div>

        <h3 className={styles.templateName}>
          {template.name}
        </h3>

        <p className={styles.templateDescription}>
          {template.description}
        </p>

        <div className={styles.tagList}>
          {template.tags.map((tag) => (
            <span
              key={`${template.id}-${tag}`}
              className={styles.tag}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.templateFooter}>
          <div className={styles.author}>
            <span className={styles.authorAvatar}>
              {template.authorInitials}
            </span>

            <div className={styles.authorDetails}>
              <span className={styles.authorLabel}>
                By
              </span>

              <span className={styles.authorName}>
                {template.author}
              </span>
            </div>
          </div>

          <span className={styles.usage}>
            <IconUsers
              size={13}
              stroke={1.8}
            />
            {formatUses(template.uses)}
          </span>
        </div>

        <button
          type="button"
          className={styles.useButton}
          onClick={() => onUseTemplate(template)}
        >
          <span>Use Template</span>

          <IconArrowRight
            size={16}
            stroke={2}
          />
        </button>
      </div>
    </article>
  );
}

/* ============================================================================
 * EMPTY STATE
 * ========================================================================== */

function EmptyState({
  searchQuery,
}: {
  searchQuery?: string;
}): ReactElement {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>
        <IconSearch
          size={22}
          stroke={1.8}
        />
      </div>

      <h3 className={styles.emptyTitle}>
        No templates found
      </h3>

      <p className={styles.emptyDescription}>
        {searchQuery
          ? `No templates match "${searchQuery}". Try a different search.`
          : "There are no templates available in this category yet."}
      </p>
    </div>
  );
}

/* ============================================================================
 * MARKETPLACE PAGE
 * ========================================================================== */

export default function Marketplace(): ReactElement {
  const navigate = useNavigate();

  const [
    activeCategory,
    setActiveCategory,
  ] = useState<TemplateCategory>("All");

  const [
    searchQuery,
    setSearchQuery,
  ] = useState("");

  const [
    selectedTemplate,
    setSelectedTemplate,
  ] = useState<Template | null>(null);

  const filteredTemplates = useMemo(() => {
    const query = searchQuery
      .trim()
      .toLowerCase();

    return templates.filter((template) => {
      const matchesCategory =
        activeCategory === "All" ||
        template.category === activeCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchableText = [
        template.name,
        template.description,
        template.category,
        template.author,
        ...template.tags,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [
    activeCategory,
    searchQuery,
  ]);

  const featuredTemplates =
    filteredTemplates.filter(
      (template) => template.featured,
    );

  const trendingTemplates =
    filteredTemplates.filter(
      (template) =>
        template.status === "Trending",
    );

  const recentTemplates =
    filteredTemplates.filter(
      (template) =>
        template.status === "Recent",
    );

  const visibleFeatured =
    featuredTemplates.length > 0
      ? featuredTemplates
      : filteredTemplates.slice(0, 3);

  /* --------------------------------------------------------------------------
   * TEMPLATE ACTION
   * ------------------------------------------------------------------------ */

  const handleUseTemplate = (
    template: Template,
  ): void => {
    setSelectedTemplate(template);
  };

  const handleCloseTemplate = (): void => {
    setSelectedTemplate(null);
  };

  /* --------------------------------------------------------------------------
   * BACK
   * ------------------------------------------------------------------------ */

  const handleBackToDashboard = (): void => {
    navigate("/");
  };

  /* --------------------------------------------------------------------------
   * CONFIRM TEMPLATE
   *
   * Keeps the existing marketplace -> Create Broadcast contract.
   * ------------------------------------------------------------------------ */

  const handleConfirmTemplate = (): void => {
    if (!selectedTemplate) {
      return;
    }

    const template = selectedTemplate;

    setSelectedTemplate(null);

    navigate("/broadcasts/create", {
      state: {
        source: "marketplace",
        template: {
          id: template.id,
          name: template.name,
          description: template.description,
          category: template.category,
          author: template.author,
          tags: template.tags,
          icon: template.icon,
        },
      },
    });
  };

  return (
    <div className={styles.marketplace}>
      {/* ==================================================================
       * BACK
       * ================================================================== */}

      <div className={styles.backBar}>
        <button
          type="button"
          className={styles.backButton}
          onClick={handleBackToDashboard}
        >
          <IconArrowLeft
            size={17}
            stroke={2}
          />

          <span>Back to Dashboard</span>
        </button>
      </div>

      {/* ==================================================================
       * HERO
       * ================================================================== */}

      <section className={styles.hero}>
        <div className={styles.heroGlow} />

        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <IconTemplate
              size={14}
              stroke={2}
            />

            <span>
              Template Marketplace
            </span>

            <span
              className={styles.heroBadgeDot}
            />
          </div>

          <h1 className={styles.heroTitle}>
            Build faster.
            <br />
            <span>
              Start from a template.
            </span>
          </h1>

          <p className={styles.heroDescription}>
            Discover production-ready app
            templates, remix them for your
            needs, and ship your next idea
            faster.
          </p>

          <div className={styles.searchBox}>
            <IconSearch
              size={20}
              stroke={1.8}
              aria-hidden="true"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(
                  event.target.value,
                )
              }
              placeholder="Search templates, apps, tools..."
              aria-label="Search templates"
            />

            {searchQuery && (
              <button
                type="button"
                className={styles.clearSearch}
                onClick={() =>
                  setSearchQuery("")
                }
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            <kbd>⌘ K</kbd>
          </div>
        </div>

        <div className={styles.heroStats}>
          <div className={styles.heroStat}>
            <strong>100+</strong>
            <span>Templates</span>
          </div>

          <div className={styles.statDivider} />

          <div className={styles.heroStat}>
            <strong>8</strong>
            <span>Categories</span>
          </div>

          <div className={styles.statDivider} />

          <div className={styles.heroStat}>
            <strong>Remix</strong>
            <span>Ready</span>
          </div>
        </div>
      </section>

      {/* ==================================================================
       * CATEGORIES
       * ================================================================== */}

      <section
        className={styles.categorySection}
        aria-label="Template categories"
      >
        <div className={styles.categoryScroll}>
          {categories.map(
            ({
              label,
              icon: CategoryIcon,
            }) => {
              const isActive =
                activeCategory === label;

              return (
                <button
                  key={label}
                  type="button"
                  className={`${styles.categoryButton} ${
                    isActive
                      ? styles.categoryButtonActive
                      : ""
                  }`}
                  onClick={() =>
                    setActiveCategory(label)
                  }
                  aria-pressed={isActive}
                >
                  <CategoryIcon
                    size={16}
                    stroke={1.8}
                  />

                  <span>{label}</span>
                </button>
              );
            },
          )}
        </div>
      </section>

      {/* ==================================================================
       * CONTENT
       * ================================================================== */}

      <main className={styles.content}>
        {/* FEATURED */}

        <section className={styles.templateSection}>
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.sectionEyebrow}>
                <IconSparkles
                  size={14}
                  stroke={2}
                />

                Featured
              </div>

              <h2 className={styles.sectionTitle}>
                Start with something great
              </h2>

              <p className={styles.sectionDescription}>
                High-quality templates ready
                to customize and remix.
              </p>
            </div>

            <button
              type="button"
              className={styles.viewAllButton}
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
            >
              View all

              <IconChevronRight
                size={16}
              />
            </button>
          </div>

          {visibleFeatured.length > 0 ? (
            <div className={styles.templateGrid}>
              {visibleFeatured
                .slice(0, 3)
                .map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onUseTemplate={
                      handleUseTemplate
                    }
                  />
                ))}
            </div>
          ) : (
            <EmptyState
              searchQuery={searchQuery}
            />
          )}
        </section>

        {/* TRENDING */}

        {trendingTemplates.length > 0 && (
          <section
            className={styles.templateSection}
          >
            <div className={styles.sectionHeader}>
              <div>
                <div
                  className={
                    styles.sectionEyebrow
                  }
                >
                  <IconTrendingUp
                    size={14}
                    stroke={2}
                  />

                  Trending
                </div>

                <h2
                  className={
                    styles.sectionTitle
                  }
                >
                  What builders are using
                </h2>
              </div>

              <span
                className={
                  styles.liveIndicator
                }
              >
                <span />
                Updated live
              </span>
            </div>

            <div
              className={
                styles.templateGrid
              }
            >
              {trendingTemplates.map(
                (template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onUseTemplate={
                      handleUseTemplate
                    }
                  />
                ),
              )}
            </div>
          </section>
        )}

        {/* RECENT */}

        {recentTemplates.length > 0 && (
          <section
            className={styles.templateSection}
          >
            <div
              className={
                styles.sectionHeader
              }
            >
              <div>
                <div
                  className={
                    styles.sectionEyebrow
                  }
                >
                  <IconBolt
                    size={14}
                    stroke={2}
                  />

                  Recent
                </div>

                <h2
                  className={
                    styles.sectionTitle
                  }
                >
                  Fresh templates
                </h2>
              </div>

              <button
                type="button"
                className={
                  styles.viewAllButton
                }
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              >
                Explore more

                <IconChevronRight
                  size={16}
                />
              </button>
            </div>

            <div
              className={
                styles.templateGrid
              }
            >
              {recentTemplates.map(
                (template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onUseTemplate={
                      handleUseTemplate
                    }
                  />
                ),
              )}
            </div>
          </section>
        )}

        {/* SEARCH EMPTY STATE */}

        {filteredTemplates.length === 0 && (
          <EmptyState
            searchQuery={searchQuery}
          />
        )}
      </main>

      {/* ==================================================================
       * TEMPLATE MODAL
       * ================================================================== */}

      {selectedTemplate && (
        <div
          className={styles.modalOverlay}
          role="presentation"
          onMouseDown={
            handleCloseTemplate
          }
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-dialog-title"
            onMouseDown={(event) =>
              event.stopPropagation()
            }
          >
            <div
              className={`${styles.modalIcon} ${styles[selectedTemplate.colorClass]}`}
            >
              {getTemplateIcon(
                selectedTemplate.icon,
              )}
            </div>

            <div className={styles.modalContent}>
              <span
                className={
                  styles.modalEyebrow
                }
              >
                Ready to remix
              </span>

              <h2
                id="template-dialog-title"
                className={styles.modalTitle}
              >
                {selectedTemplate.name}
              </h2>

              <p
                className={
                  styles.modalDescription
                }
              >
                {selectedTemplate.description}
              </p>

              <div className={styles.modalInfo}>
                <span>
                  <IconUsers
                    size={15}
                  />
                  {formatUses(
                    selectedTemplate.uses,
                  )}{" "}
                  uses
                </span>

                <span>
                  ★{" "}
                  {selectedTemplate.rating.toFixed(
                    1,
                  )}
                </span>

                <span>
                  {selectedTemplate.category}
                </span>
              </div>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={
                    styles.secondaryButton
                  }
                  onClick={
                    handleCloseTemplate
                  }
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className={
                    styles.primaryButton
                  }
                  onClick={
                    handleConfirmTemplate
                  }
                >
                  <span>Use Template</span>

                  <IconArrowRight
                    size={17}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}