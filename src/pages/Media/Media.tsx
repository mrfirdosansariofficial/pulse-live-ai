import {
  IconCloudUpload,
  IconDots,
  IconFileMusic,
  IconFileText,
  IconFileTypeJpg,
  IconFolder,
  IconSearch,
  IconUpload,
  IconVideo,
} from "@tabler/icons-react";
import { useMemo, useState, type ReactElement } from "react";

import styles from "./Media.module.css";

type MediaType = "All" | "Video" | "Image" | "Audio" | "Document";

type MediaItem = {
  id: number;
  name: string;
  type: Exclude<MediaType, "All">;
  size: string;
  duration?: string;
  uploadedBy: string;
  updated: string;
};

const mediaItems: MediaItem[] = [
  {
    id: 1,
    name: "Global Product Launch 2026.mp4",
    type: "Video",
    size: "1.8 GB",
    duration: "48:32",
    uploadedBy: "Mr Firdos",
    updated: "12 min ago",
  },
  {
    id: 2,
    name: "Product Launch Thumbnail.jpg",
    type: "Image",
    size: "4.8 MB",
    uploadedBy: "Mr Firdos",
    updated: "18 min ago",
  },
  {
    id: 3,
    name: "Broadcast Music Bed.mp3",
    type: "Audio",
    size: "12.4 MB",
    duration: "04:18",
    uploadedBy: "Sarah Mitchell",
    updated: "1 hour ago",
  },
  {
    id: 4,
    name: "AI Infrastructure Brief.pdf",
    type: "Document",
    size: "2.1 MB",
    uploadedBy: "Daniel Carter",
    updated: "3 hours ago",
  },
  {
    id: 5,
    name: "Creator Economy Summit.mp4",
    type: "Video",
    size: "924 MB",
    duration: "32:14",
    uploadedBy: "Emily Johnson",
    updated: "Yesterday",
  },
  {
    id: 6,
    name: "Speaker Portrait.png",
    type: "Image",
    size: "3.6 MB",
    uploadedBy: "Alex Morgan",
    updated: "Yesterday",
  },
];

const mediaTabs: MediaType[] = [
  "All",
  "Video",
  "Image",
  "Audio",
  "Document",
];

export default function Media(): ReactElement {
  const [activeTab, setActiveTab] = useState<MediaType>("All");
  const [search, setSearch] = useState("");

  const filteredMedia = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return mediaItems.filter((item) => {
      const matchesTab =
        activeTab === "All" || item.type === activeTab;

      const matchesSearch =
        normalizedSearch.length === 0 ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.uploadedBy.toLowerCase().includes(normalizedSearch);

      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  const getFileIcon = (type: Exclude<MediaType, "All">) => {
    switch (type) {
     case "Video":
        return <IconVideo size={20} stroke={1.8} />;
      case "Image":
        return <IconFileTypeJpg size={20} stroke={1.8} />;
      case "Audio":
        return <IconFileMusic size={20} stroke={1.8} />;
      case "Document":
        return <IconFileText size={20} stroke={1.8} />;
    }
  };

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <span className={styles.eyebrow}>
            Content management
          </span>

          <h1 className={styles.title}>Media Library</h1>

          <p className={styles.subtitle}>
            Store, organize, and manage the media assets used
            across your live broadcasts.
          </p>
        </div>

        <button
          type="button"
          className={styles.uploadButton}
        >
          <IconUpload size={17} stroke={2} aria-hidden="true" />
          Upload Media
        </button>
      </header>

      <section
        className={styles.summaryGrid}
        aria-label="Media storage summary"
      >
        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            Storage used
          </span>
          <strong className={styles.summaryValue}>
            28.6 GB
          </strong>
          <span className={styles.summaryMeta}>
            of 100 GB available
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>
            Total assets
          </span>
          <strong className={styles.summaryValue}>
            1,284
          </strong>
          <span className={styles.summaryMeta}>
            Across your workspace
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Videos</span>
          <strong className={styles.summaryValue}>
            426
          </strong>
          <span className={styles.summaryMeta}>
            Broadcast-ready assets
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Images</span>
          <strong className={styles.summaryValue}>
            638
          </strong>
          <span className={styles.summaryMeta}>
            Thumbnails and graphics
          </span>
        </article>
      </section>

      <section
        className={styles.libraryCard}
        aria-label="Media library"
      >
        <div className={styles.libraryHeader}>
          <div>
            <h2 className={styles.sectionTitle}>
              Media assets
            </h2>

            <p className={styles.sectionDescription}>
              Browse and search your workspace media library.
            </p>
          </div>

          <button
            type="button"
            className={styles.mediaUploadButton}
          >
            <IconCloudUpload
              size={16}
              stroke={1.9}
              aria-hidden="true"
            />
            Upload
          </button>
        </div>

        <div className={styles.libraryToolbar}>
          <div
            className={styles.tabs}
            role="tablist"
            aria-label="Media type"
          >
            {mediaTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`${styles.tab} ${
                  activeTab === tab ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <label className={styles.search}>
            <IconSearch size={16} aria-hidden="true" />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search media..."
              aria-label="Search media"
            />
          </label>
        </div>

        <div className={styles.mediaList}>
          {filteredMedia.length > 0 ? (
            filteredMedia.map((item) => (
              <article
                key={item.id}
                className={styles.mediaRow}
              >
                <div className={styles.mediaIdentity}>
                  <div
                    className={styles.fileIcon}
                    aria-hidden="true"
                  >
                    {item.type === "Video" ? (
                      <IconVideo
                        size={22}
                        stroke={1.8}
                      />
                    ) : (
                      getFileIcon(item.type)
                    )}
                  </div>

                  <div className={styles.mediaInfo}>
                    <h3 className={styles.mediaName}>
                      {item.name}
                    </h3>

                    <p className={styles.mediaMeta}>
                      {item.type} · {item.size}
                      {item.duration
                        ? ` · ${item.duration}`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className={styles.uploadedBy}>
                  <span>Uploaded by</span>
                  <strong>{item.uploadedBy}</strong>
                </div>

                <span className={styles.updated}>
                  {item.updated}
                </span>

                <button
                  type="button"
                  className={styles.moreButton}
                  aria-label={`More options for ${item.name}`}
                >
                  <IconDots
                    size={18}
                    aria-hidden="true"
                  />
                </button>
              </article>
            ))
          ) : (
            <div className={styles.emptyState}>
              <div
                className={styles.emptyIcon}
                aria-hidden="true"
              >
                <IconFolder size={22} />
              </div>

              <h3>No media found</h3>

              <p>
                Try changing your search or selecting a
                different media type.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}