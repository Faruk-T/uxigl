import React from 'react';
import { Image as ImageIcon, MoreHorizontal } from 'lucide-react';
import type { ContentPostItem, ThumbnailTone } from './types';

export interface ContentProPostGridProps {
  posts: ContentPostItem[];
  isDark: boolean;
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onInspectPost: (post: ContentPostItem) => void;
}

const TONE_BG_LIGHT: Record<ThumbnailTone, string> = {
  slate: '#EFF2F6',
  mint: '#DFF3E9',
  blush: '#FCE8EC',
  aqua: '#E2F5F2',
  butter: '#FEF4DC',
  sky: '#E3EFFD',
  peach: '#FCEBE0',
  mist: '#ECEFF4',
  ice: '#E7EEFC',
  rose: '#FCE7EF',
};

const TONE_BG_DARK: Record<ThumbnailTone, string> = {
  slate: '#1A2033',
  mint: '#152B25',
  blush: '#2E1924',
  aqua: '#142A2B',
  butter: '#2C2416',
  sky: '#16243B',
  peach: '#2D2018',
  mist: '#1B2030',
  ice: '#1A213B',
  rose: '#2E1A2A',
};

export const ContentProPostGrid: React.FC<ContentProPostGridProps> = ({
  posts,
  isDark,
  selectedIds,
  onToggleSelect,
  onInspectPost,
}) => (
  <section className="cpro-post-grid" aria-label="Content posts grid">
    {posts.map((post) => {
      const checked = selectedIds.has(post.id);
      const thumbBg = isDark ? TONE_BG_DARK[post.tone] : TONE_BG_LIGHT[post.tone];

      return (
        <article key={post.id} className="cpro-post-card">
          <div className="cpro-post-thumb" style={{ backgroundColor: thumbBg }}>
            <input
              type="checkbox"
              checked={checked}
              onChange={() => onToggleSelect(post.id)}
              aria-label={`Select ${post.title}`}
              style={{
                position: 'absolute',
                top: 11,
                left: 11,
                width: 15,
                height: 15,
                accentColor: 'var(--cp-primary)',
                cursor: 'pointer',
              }}
            />

            <div className="cpro-thumb-sheet" aria-hidden="true">
              {post.hasImageHero ? (
                <div
                  style={{
                    height: 52,
                    borderRadius: 7,
                    background: `color-mix(in srgb, ${post.accentBar} 18%, transparent)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: post.accentBar,
                  }}
                >
                  <ImageIcon size={18} />
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      background: post.accentBar,
                    }}
                  />
                  <span
                    style={{
                      height: 6,
                      width: '55%',
                      borderRadius: 99,
                      background: 'var(--cp-border)',
                    }}
                  />
                </div>
              )}

              <div
                style={{
                  height: 6,
                  width: '82%',
                  borderRadius: 99,
                  background: `color-mix(in srgb, ${post.accentBar} 28%, transparent)`,
                }}
              />
              <div
                style={{
                  height: 5,
                  width: '94%',
                  borderRadius: 99,
                  background: 'var(--cp-border)',
                }}
              />
              <div
                style={{
                  height: 5,
                  width: '68%',
                  borderRadius: 99,
                  background: 'var(--cp-border)',
                }}
              />

              {post.darkCta && (
                <div
                  style={{
                    marginTop: 'auto',
                    height: 11,
                    width: 44,
                    borderRadius: 99,
                    background: isDark ? '#E2E8F0' : '#1E293B',
                  }}
                />
              )}
            </div>
          </div>

          <div
            style={{
              padding: '12px 14px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div
              style={{
                fontSize: 13.5,
                fontWeight: 700,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {post.title}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--cp-muted)' }}>
              {post.updatedAgo}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 4,
              }}
            >
              <span className={`cpro-status-pill cpro-status-pill--${post.status}`}>
                {post.status}
              </span>
              <button
                type="button"
                onClick={() => onInspectPost(post)}
                aria-label={`More actions for ${post.title}`}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--cp-muted)',
                  cursor: 'pointer',
                  padding: 4,
                  display: 'inline-flex',
                }}
              >
                <MoreHorizontal size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      );
    })}
  </section>
);
